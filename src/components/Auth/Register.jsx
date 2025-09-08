import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import BG from "../../pages/Homepage/Resources/BG.png";
import axios from "axios";

function Register() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [department, setDepartment] = useState("Blood Donation");
    const [photoURL, setPhotoURL] = useState("");
    const [uploadProgress, setUploadProgress] = useState(0);
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const { register } = useAuth();

    const CLOUDINARY_CLOUD_NAME = "duqxswd6k";
    const CLOUDINARY_UPLOAD_PRESET = "nss_user_uploads";

    const handleImageChange = async (e) => {
        const file = e.target.files[0];
        if (file) {
            const formData = new FormData();
            formData.append("file", file);
            formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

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
                setPhotoURL(response.data.secure_url);
                setUploadProgress(100);
            } catch (error) {
                console.error("Error uploading image to Cloudinary:", error);
                setError("Failed to upload image to Cloudinary");
                setUploadProgress(0);
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        const emailRegex = /^[a-zA-Z0-9._%+-]+@lnmiit\.ac\.in$/;
        if (!emailRegex.test(email)) {
            setError("Register with LNMIIT ID only.");
            return;
        }

        if (!photoURL) {
            setError("Please upload a profile photo.");
            return;
        }

        try {
            await register(email, password, department, firstName, lastName, username, photoURL);
            navigate("/login");
        } catch (err) {
            console.error("Registration error:", err.message);
            setError("Registration failed. Please try again.");
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-600 px-4">
            <img
                src={BG}
                className="absolute top-0 left-0 w-full h-full object-cover z-0"
            />
            <div className="absolute top-0 left-0 w-full h-full z-1 bg-slate-900 opacity-70"></div>
            <div className="bg-white shadow-lg rounded-2xl px-8 pt-8 pb-10 w-full max-w-lg z-100 h-[95vh] overflow-y-auto">
                <h2 className="text-center text-3xl font-extrabold text-orange-500 mb-6">
                    Join NSS
                </h2>
                {error && (
                    <div className="text-red-600 text-sm text-center mb-4 font-medium">
                        {error}
                    </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-gray-700 text-sm font-semibold mb-1">
                            Roll No.
                        </label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Your Roll Number"
                            className="w-full border rounded-lg px-3 py-2 text-gray-800 focus:ring focus:ring-blue-200 focus:outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 text-sm font-semibold mb-1">
                            First Name
                        </label>
                        <input
                            type="text"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            placeholder="First Name"
                            className="w-full border rounded-lg px-3 py-2 text-gray-800 focus:ring focus:ring-blue-200 focus:outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 text-sm font-semibold mb-1">
                            Last Name
                        </label>
                        <input
                            type="text"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            placeholder="Last Name"
                            className="w-full border rounded-lg px-3 py-2 text-gray-800 focus:ring focus:ring-blue-200 focus:outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 text-sm font-semibold mb-1">
                            Email
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="yourid@lnmiit.ac.in"
                            className="w-full border rounded-lg px-3 py-2 text-gray-800 focus:ring focus:ring-blue-200 focus:outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 text-sm font-semibold mb-1">
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Create a password"
                            className="w-full border rounded-lg px-3 py-2 text-gray-800 focus:ring focus:ring-blue-200 focus:outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 text-sm font-semibold mb-1">
                            Department
                        </label>
                        <select
                            value={department}
                            onChange={(e) => setDepartment(e.target.value)}
                            className="w-full border rounded-lg px-3 py-2 text-gray-800 focus:ring focus:ring-blue-200 focus:outline-none"
                        >
                            <option value="Blood Donation">
                                Blood Donation
                            </option>
                            <option value="Tree Plantation">
                                Tree Plantation
                            </option>
                            <option value="Education">Education</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-gray-700 text-sm font-semibold mb-1">
                            Profile Photo
                        </label>
                        <input
                            type="file"
                            onChange={handleImageChange}
                            accept="image/*"
                            className="w-full border rounded-lg px-3 py-2 text-gray-800 focus:ring focus:ring-blue-200 focus:outline-none"
                        />
                        {uploadProgress > 0 && (
                            <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2 relative">
                                <div
                                    className="bg-orange-500 h-2.5 rounded-full transition-all duration-500 ease-out"
                                    style={{ width: `${uploadProgress}%` }}
                                ></div>
                            </div>
                        )}
                    </div>
                    <button
                        type="submit"
                        className="w-full  bg-orange-500 hover:bg-orange-60 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300"
                    >
                        Register
                    </button>
                </form>
                <p className="mt-6 text-center text-sm text-gray-600">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="text-orange-500 hover:underline font-medium"
                    >
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Register;
