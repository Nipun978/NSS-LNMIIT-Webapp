import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../api/axios";
import { AuthContext } from "../context/AuthContext";

function Welcome() {
    const { user, updateUser } = useContext(AuthContext);
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [profilePic, setProfilePic] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const response = await axios.put("/users/profile", {
                firstName,
                lastName,
                profilePic,
            });

            // console.log("Profile update response:", response);``

            updateUser(response.data); // Update AuthContext with new user data
            navigate(
                user.role === "admin" ? "/admin-dashboard" : "/member-dashboard"
            );
        } catch (err) {
            console.error(
                "Profile update error:",
                err.response?.data?.message || err.message
            );
            setError(
                err.response?.data?.message || "Failed to update profile."
            );
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4 w-full max-w-md">
                <h2 className="text-center text-2xl font-bold mb-6 text-gray-700">
                    Welcome!
                </h2>
                <p className="text-center text-gray-600 mb-4">
                    Please complete your profile information.
                </p>
                {error && (
                    <div className="text-red-500 text-sm mb-4">{error}</div>
                )}
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label
                            className="block text-gray-700 text-sm font-bold mb-2"
                            htmlFor="firstName"
                        >
                            First Name
                        </label>
                        <input
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                            id="firstName"
                            type="text"
                            placeholder="First Name"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                        />
                    </div>
                    <div className="mb-4">
                        <label
                            className="block text-gray-700 text-sm font-bold mb-2"
                            htmlFor="lastName"
                        >
                            Last Name
                        </label>
                        <input
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                            id="lastName"
                            type="text"
                            placeholder="Last Name"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                        />
                    </div>
                    <div className="mb-6">
                        <label
                            className="block text-gray-700 text-sm font-bold mb-2"
                            htmlFor="profilePic"
                        >
                            Profile Picture URL (Optional)
                        </label>
                        <input
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                            id="profilePic"
                            type="text"
                            placeholder="Profile Picture URL"
                            value={profilePic}
                            onChange={(e) => setProfilePic(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center justify-center">
                        <button
                            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                            type="submit"
                        >
                            Complete Profile
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Welcome;
