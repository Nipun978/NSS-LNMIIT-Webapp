import React, { useState, useRef, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import { toast } from "react-toastify";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

function Profile() {
    const { user, updateUser } = useAuth();
    const [uploadProgress, setUploadProgress] = useState(0);
    const [registeredEvents, setRegisteredEvents] = useState(0);
    const [attendedEvents, setAttendedEvents] = useState(0);
    const fileInputRef = useRef(null);

    const CLOUDINARY_CLOUD_NAME = "duqxswd6k";
    const CLOUDINARY_UPLOAD_PRESET = "nss_event_uploads";

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
        formData.append("folder", "profile_pictures");

        try {
            setUploadProgress(0);
            const response = await axios.post(
                `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
                formData,
                {
                    onUploadProgress: (progressEvent) => {
                        const percentCompleted = Math.round(
                            (progressEvent.loaded * 100) / progressEvent.total
                        );
                        setUploadProgress(percentCompleted);
                    },
                }
            );

            await updateUser(user.uid, { photoURL: response.data.secure_url });
            toast.success("Profile picture updated successfully!");
        } catch (error) {
            console.error("Error uploading image:", error);
            toast.error("Failed to upload image. Please try again.");
        } finally {
            setUploadProgress(0);
        }
    };

    const handleImageClick = () => {
        fileInputRef.current.click();
    };

    useEffect(() => {
        const fetchEventStats = async () => {
            if (user) {
                const eventsCollection = collection(db, "events");
                const eventSnapshot = await getDocs(eventsCollection);
                const eventList = eventSnapshot.docs.map((doc) => ({
                    id: doc.id,
                    ...doc.data(),
                }));

                const registered = eventList.filter((event) =>
                    event.registeredMembers?.includes(user.uid)
                ).length;

                const attended = eventList.filter(
                    (event) => event.attendanceRecords?.[user.uid]
                ).length;

                setRegisteredEvents(registered);
                setAttendedEvents(attended);
            }
        };

        fetchEventStats();
    }, [user]);

    if (!user) {
        return (
            <div className="flex justify-center items-center h-screen bg-slate-900">
                <p className="text-lg text-slate-400">Loading profile...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="bg-slate-800 shadow-lg rounded-2xl overflow-hidden">
                    <div className="p-8">
                        <div className="flex flex-col items-center text-center">
                            <div className="relative group cursor-pointer" onClick={handleImageClick}>
                                <img
                                    src={user.photoURL || `https://ui-avatars.com/api/?name=${user.firstName}+${user.lastName}&background=random`}
                                    alt="Profile"
                                    className="w-32 h-32 rounded-full object-cover border-4 border-slate-700 shadow-md transition-transform duration-300 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <p className="text-white text-sm font-semibold">Change Photo</p>
                                </div>
                            </div>
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileChange}
                                className="hidden"
                                accept="image/*"
                            />
                            {uploadProgress > 0 && (
                                <div className="w-full max-w-xs bg-slate-700 rounded-full h-2.5 mt-4">
                                    <div
                                        className="bg-orange-500 h-2.5 rounded-full transition-all duration-300"
                                        style={{ width: `${uploadProgress}%` }}
                                    ></div>
                                </div>
                            )}
                            <h1 className="mt-4 text-3xl font-bold text-white">
                                {user.firstName} {user.lastName}
                            </h1>
                            <p className="text-md text-slate-400">{user.email}</p>
                        </div>

                        <div className="mt-8 border-t border-slate-700 pt-6">
                            <dl className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2">
                                <div className="sm:col-span-1">
                                    <dt className="text-sm font-medium text-slate-400">Roll No.</dt>
                                    <dd className="mt-1 text-lg font-semibold text-white">{user.username}</dd>
                                </div>
                                <div className="sm:col-span-1">
                                    <dt className="text-sm font-medium text-slate-400">Department</dt>
                                    <dd className="mt-1 text-lg font-semibold text-white">{user.department}</dd>
                                </div>
                                <div className="sm:col-span-1">
                                    <dt className="text-sm font-medium text-slate-400">Role</dt>
                                    <dd className="mt-1 text-lg font-semibold text-white capitalize">{user.role}</dd>
                                </div>
                                <div className="sm:col-span-1">
                                    <dt className="text-sm font-medium text-slate-400">Approval Status</dt>
                                    <dd className={`mt-1 text-lg font-semibold ${user.isApproved ? 'text-green-500' : 'text-red-500'}`}>
                                        {user.isApproved ? "Approved" : "Not Approved"}
                                    </dd>
                                </div>
                                <div className="sm:col-span-1">
                                    <dt className="text-sm font-medium text-slate-400">Events Registered</dt>
                                    <dd className="mt-1 text-lg font-semibold text-white">{registeredEvents}</dd>
                                </div>
                                <div className="sm:col-span-1">
                                    <dt className="text-sm font-medium text-slate-400">Events Attended</dt>
                                    <dd className="mt-1 text-lg font-semibold text-white">{attendedEvents}</dd>
                                </div>
                            </dl>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Profile;
