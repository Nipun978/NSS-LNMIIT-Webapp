import React, { useState, useEffect } from "react";
import { Search, Menu, X } from "lucide-react";

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 10) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed w-full z-50 transition-all duration-300 ${
                isScrolled ? "bg-slate-900/95 shadow-lg" : "bg-transparent"
            }`}
        >
            <div className="container mx-auto px-4 py-4">
                <div className="flex justify-between items-center">
                    <div className="flex items-center">
                        <div className="flex items-center mr-4">
                            <div className="h-12 w-12 rounded-full overflow-hidden mr-3">
                                <img
                                    src="https://images.pexels.com/photos/3951790/pexels-photo-3951790.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                                    alt="NSS Logo"
                                    className="h-full w-full object-cover"
                                />
                            </div>
                            <div>
                                <h1 className="text-xl font-bold tracking-wider">
                                    <span className="text-orange-500">NSS</span>
                                    ,{" "}
                                    <span className="text-purple-400">
                                        LNMIIT
                                    </span>
                                </h1>
                            </div>
                        </div>

                        <div className="hidden md:flex space-x-6">
                            {[
                                "HOME",
                                "ABOUT",
                                "REACH",
                                "INITIATIVES",
                                "DEPARTMENTS",
                                "COLLABORATIONS",
                            ].map((item) => (
                                <a
                                    key={item}
                                    href={`#${item.toLowerCase()}`}
                                    className="font-medium tracking-wide hover:text-orange-400 transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-orange-400 after:transition-all after:duration-300"
                                >
                                    {item}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center">
                        <button
                            className="p-2 rounded-full hover:bg-slate-800 transition-colors mr-2"
                            aria-label="Search"
                        >
                            <Search size={20} />
                        </button>
                        <button
                            className="md:hidden p-2 rounded-full hover:bg-slate-800 transition-colors"
                            onClick={() =>
                                setIsMobileMenuOpen(!isMobileMenuOpen)
                            }
                            aria-label="Menu"
                        >
                            {isMobileMenuOpen ? (
                                <X size={24} />
                            ) : (
                                <Menu size={24} />
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden pt-4 pb-2 space-y-3">
                        {[
                            "HOME",
                            "ABOUT",
                            "REACH",
                            "INITIATIVES",
                            "DEPARTMENTS",
                            "COLLABORATIONS",
                        ].map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                className="block py-2 px-4 hover:bg-slate-800 rounded transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {item}
                            </a>
                        ))}
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
