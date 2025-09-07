import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "./Resources/logo.png";
import bg from "./Resources/bg.jpg"


const Hero = () => {
    const [offset, setOffset] = useState(0);

    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => setOffset(window.pageYOffset);
        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const parallaxStyle = {
        transform: `translateY(${offset * 0.4}px)`,
    };

    return (
        <div className="relative h-screen overflow-hidden" id="home">
            {/* Background image with parallax effect */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
                style={{
                    backgroundImage: `url(${bg})`,
                    ...parallaxStyle,
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/70"></div>
            </div>

            {/* Vertical "Think We, Not Me" text */}
            <div className="absolute left-8 top-[55%] -translate-y-1/2 transform z-10 text-6xl font-bold writing-mode-vertical opacity-50 hidden lg:block">
                <div className="transform -rotate-180 whitespace-nowrap tracking-widest">
                    Not Me, But You.
                </div>
            </div>

            {/* Hero content */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center justify-center max-w-6xl gap-8">
                    <div className="w-40 h-40 md:w-60 md:h-60 rounded-full overflow-hidden mb-6 md:mb-0 mt-16 md:mt-0 bg-white">
                        <img
                            src= {logo}
                            alt="NSS Logo"
                            className="h-full w-full object-cover p-1"
                        />
                    </div>

                    <div className="text-center md:text-left">
                        <h1 className="text-5xl md:text-7xl font-bold mb-4">
                            <span className="text-white">NSS</span> <br />
                            <span className="text-orange-500">LNMIIT</span>
                        </h1>
                        <p className="text-lg md:text-xl max-w-2xl text-gray-200 mb-8">
                            National Service Scheme at LNMIIT - serving the
                            community, empowering lives, and creating a better
                            tomorrow through volunteerism and social
                            responsibility.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                            <button
                                className="px-8 py-3 bg-white text-slate-900 font-bold rounded-md hover:bg-orange-500 hover:text-white transition-all transform hover:scale-105 shadow-lg"
                                onClick={() => {
                                    navigate("/login");
                                }}
                            >
                                LOGIN
                            </button>
                            <button
                                className="px-8 py-3 bg-transparent border-2 border-white text-white font-bold rounded-md hover:bg-white hover:text-slate-900 transition-all transform hover:scale-105 shadow-lg"
                                onClick={() => {
                                    navigate("/contact");
                                }}
                            >
                                CONTACT US
                            </button>
                            
                        </div>
                        <button className="px-24 py-3 bg-orange-500 text-white font-bold rounded-md hover:bg-orange-400 hover:text-orange-100 transition-all transform hover:scale-105 shadow-lg mt-4" onClick={() => navigate("/gallery")}>Event Gallery</button>
                    </div>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                <div className="w-8 h-12 rounded-full border-2 border-white flex items-start justify-center">
                    <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
