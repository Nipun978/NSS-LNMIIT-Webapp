import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import logo from "../Resources/logo.png";
import Quicklinks from "./Quicklinks";

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 10);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleLogout = async () => {
        await logout();
        navigate("/");
    };

    const guestLinks = ["HOME", "ABOUT", "REACH", "EVENTS"];
    const userLinks = []; // Reserved for future use if needed

    return (
        <>
            {/* Pending approval banner */}
            {user && !user.isApproved && (
                <div className="bg-yellow-200 text-yellow-900 text-center py-2 text-sm font-medium">
                    Your account is pending approval. Please wait for admin
                    confirmation.
                </div>
            )}

            <nav
                className={`fixed w-full z-50 transition-all duration-300 ${
                    isScrolled ? "bg-slate-900/95 shadow-lg" : "bg-transparent"
                }`}
            >
                <div className="container mx-auto px-4 py-4">
                    <div className="flex justify-between items-center">
                        {/* Logo */}
                        <a href="/home" className="flex items-center">
                            <div className="h-12 w-12 rounded-full overflow-hidden mr-3 bg-white p-[1.5px]">
                                <img
                                    src={logo}
                                    alt="Logo"
                                    className="h-full w-full object-cover"
                                />
                            </div>
                            <h1 className="text-xl font-bold tracking-wider">
                                <span className="text-orange-500">NSS</span>,{" "}
                                <span className="text-purple-400">LNMIIT</span>
                            </h1>
                        </a>

                        {/* Desktop Navigation */}
                        {location.pathname !== "/login" &&
                        location.pathname !== "/register" &&
                        location.pathname !== "/contact" ? (
                            <div className="hidden md:flex items-center space-x-6">
                                {!user ? (
                                    <>
                                        {guestLinks.map((link) => (
                                            <a
                                                key={link}
                                                href={`#${link.toLowerCase()}`}
                                                className="hover:text-orange-400 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-orange-400 after:transition-all after:duration-300"
                                            >
                                                {link}
                                            </a>
                                        ))}
                                        <Quicklinks user={user} />
                                        <Link
                                            to="/login"
                                            className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-md text-sm font-bold"
                                        >
                                            Login
                                        </Link>
                                    </>
                                ) : user.isApproved ? (
                                    <>
                                        <Link
                                            to={
                                                user.role === "admin"
                                                    ? "/admin-dashboard"
                                                    : user.role === "coordinator" ? "/coordinator-dashboard" 
                                                    : "/member-dashboard"
                                            }
                                            className="hover:text-orange-400 transition-colors"
                                        >
                                            HOME
                                        </Link>
                                        <Link
                                            to="/posts"
                                            className="hover:text-orange-400 transition-colors"
                                        >
                                            POST
                                        </Link>
                                        <Link
                                            to="/profile"
                                            className="hover:text-orange-400 transition-colors"
                                        >
                                            PROFILE
                                        </Link>
                                        {user.role === "admin" && (
                                            <Link
                                                to="/members"
                                                className="hover:text-orange-400 transition-colors"
                                            >
                                                MANAGE MEMBERS
                                            </Link>
                                        )}
                                        <Quicklinks user={user} />
                                        <button
                                            onClick={handleLogout}
                                            className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-md text-sm font-bold"
                                        >
                                            Logout
                                        </button>
                                    </>
                                ) : (
                                    // Not approved user
                                    <button
                                        onClick={handleLogout}
                                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm font-bold"
                                    >
                                        Logout
                                    </button>
                                )}
                            </div>
                        ) : null}

                        {/* Mobile Toggle */}
                        <div className="md:hidden">
                            <button
                                className="p-2 rounded-full hover:bg-slate-800 transition-colors"
                                onClick={() =>
                                    setIsMobileMenuOpen(!isMobileMenuOpen)
                                }
                            >
                                {isMobileMenuOpen ? (
                                    <X size={24} />
                                ) : (
                                    <Menu size={24} />
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Mobile Menu */}
                    {isMobileMenuOpen && (
                        <div className="md:hidden mt-3 space-y-2">
                            {!user ? (
                                <>
                                    {guestLinks.map((link) => (
                                        <a
                                            key={link}
                                            href={`#${link.toLowerCase()}`}
                                            onClick={() =>
                                                setIsMobileMenuOpen(false)
                                            }
                                            className="block py-2 px-4 hover:bg-slate-800 rounded"
                                        >
                                            {link}
                                        </a>
                                    ))}
                                    <Link
                                        to="/login"
                                        className="block py-2 px-4 bg-orange-500 text-white rounded font-bold"
                                        onClick={() =>
                                            setIsMobileMenuOpen(false)
                                        }
                                    >
                                        Login
                                    </Link>
                                </>
                            ) : (
                                <button
                                    onClick={() => {
                                        handleLogout();
                                        setIsMobileMenuOpen(false);
                                    }}
                                    className="block py-2 px-4 bg-red-500 text-white rounded font-bold text-left w-full"
                                >
                                    Logout
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </nav>
        </>
    );
};

export default Navbar;
