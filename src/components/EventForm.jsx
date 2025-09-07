import React, { useState, useContext } from "react";
import { EventContext } from "../context/EventContext";
import { useAuth } from "../context/AuthContext";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import axios from "axios"; // Import axios for Cloudinary uploads
import { useNavigate } from "react-router-dom"; // Import useNavigate for redirection

function EventForm({ event: initialEvent }) {
    const fileInputRef = React.useRef(null); // Create a ref for the file input
    const CLOUDINARY_CLOUD_NAME = "duqxswd6k"; // Your Cloudinary Cloud Name
    const CLOUDINARY_UPLOAD_PRESET = "nss_event_uploads"; // Your Cloudinary Upload Preset

    const [title, setTitle] = useState(initialEvent?.title || "");
    const [description, setDescription] = useState(
        initialEvent?.description || ""
    );
    const [date, setDate] = useState(
        initialEvent?.date ? new Date(initialEvent.date) : new Date()
    );
    const [venue, setVenue] = useState(initialEvent?.venue || "");
    const [startTime, setStartTime] = useState(initialEvent?.startTime || "");
    const [endTime, setEndTime] = useState(initialEvent?.endTime || "");
    const [coverPhoto, setCoverPhoto] = useState(
        initialEvent?.coverPhoto || ""
    );
    const [error, setError] = useState("");
    const [uploadProgress, setUploadProgress] = useState(0); // New state for upload progress
    const { createEvent, updateEvent } = useContext(EventContext);
    const { user } = useAuth();
    const navigate = useNavigate(); // Initialize useNavigate
    const isUpdate = !!initialEvent;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!isUpdate && !coverPhoto) {
            setError("Please upload a cover photo for the event.");
            return;
        }

        const eventData = {
            title,
            description,
            date,
            venue,
            startTime,
            endTime,
            coverPhoto,
        };

        try {
            if (isUpdate) {
                await updateEvent(initialEvent.id, eventData);
            } else {
                await createEvent(eventData);
                setTitle("");
                setDescription("");
                setDate(new Date());
                setVenue("");
                setStartTime("");
                setEndTime("");
                setCoverPhoto("");
                if (fileInputRef.current) {
                    fileInputRef.current.value = ""; // Clear the file input field
                }
            }
            setUploadProgress(0); // Reset upload progress to hide the bar
            navigate("/posts"); // Redirect to /posts after successful submission
        } catch (err) {
            console.error(
                "Error creating event:",
                err.response?.data?.message || err.message
            );
            setError(err.response?.data?.message || "Failed to create event");
        }
    };

    const handleImageChange = async (e) => {
        const file = e.target.files[0];
        if (file) {
            const formData = new FormData();
            formData.append("file", file);
            formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

            try {
                setUploadProgress(0); // Reset progress
                const response = await axios.post(
                    `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
                    formData,
                    {
                        onUploadProgress: (progressEvent) => {
                            const percentCompleted = Math.round(
                                (progressEvent.loaded * 100) /
                                    progressEvent.total
                            );
                            setUploadProgress(percentCompleted);
                        },
                    }
                );
                setCoverPhoto(response.data.secure_url);
                setUploadProgress(100); // Ensure it shows 100% on completion
            } catch (error) {
                console.error("Error uploading image to Cloudinary:", error);
                setError("Failed to upload image to Cloudinary");
                setUploadProgress(0); // Reset progress on error
            }
        }
    };

    return (
        <div className="max-w-xl mx-auto bg-slate-950 text-white shadow-lg rounded-2xl px-8 py-10 mb-6">
            <h2 className="text-center text-3xl font-bold text-white mb-6">
                {isUpdate ? "Update" : "Create"}{" "}
                <span className="text-orange-500">Event</span>
            </h2>

            {error && (
                <div className="text-red-400 bg-slate-700 p-3 rounded text-sm mb-4">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label
                        htmlFor="title"
                        className="block text-sm mb-1 font-semibold"
                    >
                        Title
                    </label>
                    <input
                        id="title"
                        type="text"
                        className="w-full px-4 py-2 rounded-lg bg-slate-800 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
                        placeholder="Enter event title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label
                        htmlFor="description"
                        className="block text-sm mb-1 font-semibold"
                    >
                        Description
                    </label>
                    <textarea
                        id="description"
                        rows={4}
                        className="w-full px-4 py-2 rounded-lg bg-slate-800 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
                        placeholder="Write event description..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                    ></textarea>
                </div>

                <div>
                    <label
                        htmlFor="date"
                        className="block text-sm mb-1 font-semibold"
                    >
                        Date
                    </label>
                    <DatePicker
                        selected={date}
                        onChange={(date) => setDate(date)}
                        className="w-full px-4 py-2 rounded-lg bg-slate-800 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
                        placeholderText="Select event date"
                        required
                    />
                </div>

                <div>
                    <label
                        htmlFor="venue"
                        className="block text-sm mb-1 font-semibold"
                    >
                        Venue
                    </label>
                    <input
                        id="venue"
                        type="text"
                        className="w-full px-4 py-2 rounded-lg bg-slate-800 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
                        placeholder="Enter event venue"
                        value={venue}
                        onChange={(e) => setVenue(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label
                        htmlFor="startTime"
                        className="block text-sm mb-1 font-semibold"
                    >
                        Start Time
                    </label>
                    <input
                        id="startTime"
                        type="time"
                        className="w-full px-4 py-2 rounded-lg bg-slate-800 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
                        placeholder="Enter start time"
                        value={startTime}
                        onChange={(e) => setStartTime(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label
                        htmlFor="endTime"
                        className="block text-sm mb-1 font-semibold"
                    >
                        End Time
                    </label>
                    <input
                        id="endTime"
                        type="time"
                        className="w-full px-4 py-2 rounded-lg bg-slate-800 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
                        placeholder="Enter end time"
                        value={endTime}
                        onChange={(e) => setEndTime(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label
                        htmlFor="coverPhoto"
                        className="block text-sm mb-1 font-semibold"
                    >
                        Cover Photo
                    </label>
                    <input
                        id="coverPhoto"
                        name="image"
                        type="file"
                        className="w-full px-4 py-2 rounded-lg bg-slate-800 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
                        onChange={handleImageChange}
                        accept="image/*"
                        required
                        ref={fileInputRef} // Assign the ref to the file input
                    />
                    {uploadProgress > 0 && ( // Simplified condition to show progress bar
                        <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2 relative">
                            <div
                                className="bg-orange-500 h-2.5 rounded-full transition-all duration-500 ease-out"
                                style={{ width: `${uploadProgress}%` }}
                            ></div>
                        </div>
                    )}
                </div>

                <div className="flex justify-center">
                    <button
                        type="submit"
                        className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-6 rounded-lg transition duration-200"
                    >
                        {isUpdate ? "Update" : "Create"} Event
                    </button>
                </div>
            </form>
        </div>
    );
}

export default EventForm;
