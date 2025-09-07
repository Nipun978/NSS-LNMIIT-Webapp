import React from "react";
import {
    Facebook,
    Twitter,
    Instagram,
    Mail,
    Phone,
    MapPin,
} from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-slate-900 pt-16 pb-8">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    <div>
                        <div className="flex items-center mb-6">
                            <div className="h-12 w-12 rounded-full overflow-hidden mr-3">
                                <img
                                    src="https://images.pexels.com/photos/3951790/pexels-photo-3951790.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                                    alt="NSS Logo"
                                    className="h-full w-full object-cover"
                                />
                            </div>
                            <h3 className="text-xl font-bold">
                                <span className="text-orange-500">NSS</span>,{" "}
                                <span className="text-purple-400">LNMIIT</span>
                            </h3>
                        </div>
                        <p className="text-gray-400 mb-6">
                            The National Service Scheme at LNMIIT works towards
                            creating a positive impact on society through
                            volunteer service and community engagement.
                        </p>
                        <div className="flex space-x-4">
                            <a
                                href="#"
                                className="text-gray-400 hover:text-white transition-colors"
                            >
                                <Facebook />
                            </a>
                            <a
                                href="#"
                                className="text-gray-400 hover:text-white transition-colors"
                            >
                                <Twitter />
                            </a>
                            <a
                                href="#"
                                className="text-gray-400 hover:text-white transition-colors"
                            >
                                <Instagram />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-xl font-bold mb-6">Quick Links</h3>
                        <ul className="space-y-3">
                            {[
                                "Home",
                                "About",
                                "Initiatives",
                                "Departments",
                                "Events",
                                "Gallery",
                                "Team",
                            ].map((item) => (
                                <li key={item}>
                                    <a
                                        href={`#${item.toLowerCase()}`}
                                        className="text-gray-400 hover:text-orange-500 transition-colors"
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-xl font-bold mb-6">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start">
                                <Mail
                                    className="mr-3 text-orange-500 shrink-0 mt-1"
                                    size={18}
                                />
                                <span className="text-gray-400">
                                    nss@lnmiit.ac.in
                                </span>
                            </li>
                            <li className="flex items-start">
                                <Phone
                                    className="mr-3 text-orange-500 shrink-0 mt-1"
                                    size={18}
                                />
                                <span className="text-gray-400">
                                    +91 123 456 7890
                                </span>
                            </li>
                            <li className="flex items-start">
                                <MapPin
                                    className="mr-3 text-orange-500 shrink-0 mt-1"
                                    size={18}
                                />
                                <span className="text-gray-400">
                                    LNMIIT Campus, Rupa ki Nangal, Post-Sumel,
                                    Via-Jamdoli, Jaipur, Rajasthan 302031
                                </span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-xl font-bold mb-6">Subscribe</h3>
                        <p className="text-gray-400 mb-4">
                            Stay updated with our latest news and events.
                        </p>
                        <form className="space-y-3">
                            <input
                                type="email"
                                placeholder="Your Email"
                                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 text-white"
                            />
                            <button
                                type="submit"
                                className="w-full px-4 py-2 bg-orange-500 text-white font-semibold rounded-md hover:bg-orange-600 transition-colors"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-800 text-center text-gray-500">
                    <p>
                        © {new Date().getFullYear()} NSS LNMIIT. All rights
                        reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
