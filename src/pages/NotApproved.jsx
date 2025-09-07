import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


const NotApproved = () => {
    const navigate = useNavigate();
    const { logout } = useAuth();

    const handleLogout = async () => {
        await logout();
        navigate("/");
    };

    return (
        <div className="flex justify-center items-center h-screen bg-slate-900">
            <div className="bg-slate-800 p-10 rounded-3xl flex flex-col justify-center items-center">
                <h1 className="text-2xl font-semibold text-center text-white">
                    Please wait for approval!
                </h1>
                <button
                    className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 mt-10 rounded-xl focus:outline-none focus:shadow-outline"
                    onClick={handleLogout}
                >
                    Ok
                </button>
            </div>
        </div>
    );
};

export default NotApproved;
