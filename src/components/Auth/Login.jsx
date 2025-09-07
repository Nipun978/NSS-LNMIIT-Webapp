import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import BG from "../../pages/Homepage/Resources/BG.png";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        const emailRegex = /^[a-zA-Z0-9._%+-]+@lnmiit\.ac\.in$/;
        if (!emailRegex.test(email)) {
            setError("Register with LNMIIT ID only.");
            return;
        }

        try {
            const user = await login(email, password);
            if (user) {
                navigate(
                    user.role === "admin"
                        ? "/admin-dashboard"
                        : "/member-dashboard"
                );
            }
        } catch (err) {
            console.error("Login error:", err.message);
            setError("Login failed. Please check your credentials.");
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
            <img
                src={BG}
                className="absolute top-0 left-0 w-full h-full object-cover z-0"
            />
            <div className="absolute top-0 left-0 w-full h-full z-1 bg-slate-900 opacity-70"></div>
            <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md z-100">
                <h2 className="text-3xl font-bold text-center text-orange-500 mb-6">
                    NSS Login
                </h2>

                {error && (
                    <div className="text-red-500 text-sm mb-4 text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-gray-700 text-sm font-semibold mb-1">
                            Email
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="yourid@lnmiit.ac.in"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 transition text-black"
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
                            placeholder="••••••••"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 transition text-black"
                        />
                    </div>


                    <button
                        type="submit"
                        className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300"
                    >
                        Sign In
                    </button>

                    <div className="text-right text-sm mt-1">
                        <a href="#" className="text-blue-500 hover:underline">
                            Forgot Password?
                        </a>
                    </div>
                </form>

                <p className="text-center text-sm text-gray-600 mt-6">
                    New to NSS?{" "}
                    <Link
                        to="/register"
                        className="text-orange-500 hover:underline font-medium"
                    >
                        Register
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Login;
