import React from "react";

const Quicklinks = () => {
    return (
        <div className="relative inline-block text-white group z-50">
            {/* Main Trigger */}
            <a className="cursor-pointer hover:text-orange-400 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-orange-400 after:transition-all after:duration-300">
                QUICK LINKS
            </a>

            {/* Main Dropdown */}
            <div className="absolute left-0 mt-0 hidden group-hover:block bg-slate-900 rounded-md shadow-lg p-2 min-w-[220px]">
                <ul className="space-y-1">
                    {/* Calendar */}
                    <li>
                        <a
                            href="/calendar.pdf"
                            target="_blank"
                            className="block px-4 py-2 rounded hover:bg-orange-500"
                        >
                            📅 View Calendar
                        </a>
                    </li>

                    {/* Annual Reports with submenu to LEFT */}
                    <li className="relative group/sub">
                        <a
                            href="#"
                            className="block px-4 py-2 rounded hover:bg-orange-500"
                        >
                            📄 View Annual Reports
                        </a>
                        <div className="absolute top-0 right-full mr-1 hidden group-hover/sub:block bg-slate-800 p-2 rounded shadow-lg min-w-[180px] z-20">
                            <ul className="space-y-1">
                                <li>
                                    <a
                                        href="/annual-2024.pdf"
                                        className="block px-3 py-1 hover:bg-orange-400 rounded"
                                    >
                                        2024-25
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="/annual-2023.pdf"
                                        className="block px-3 py-1 hover:bg-orange-400 rounded"
                                    >
                                        2023-24
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="/annual-2022.pdf"
                                        className="block px-3 py-1 hover:bg-orange-400 rounded"
                                    >
                                        2022-23
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="/annual-2021.pdf"
                                        className="block px-3 py-1 hover:bg-orange-400 rounded"
                                    >
                                        2021-22
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </li>

                    {/* Budget Reports with submenu to LEFT */}
                    {/* <li className="relative group/sub">
                        <a
                            href="#"
                            className="block px-4 py-2 rounded hover:bg-orange-500"
                        >
                            💰 View Budget Reports
                        </a>
                        <div className="absolute top-0 right-full mr-1 hidden group-hover/sub:block bg-slate-800 p-2 rounded shadow-lg min-w-[180px] z-20">
                            <ul className="space-y-1">
                                <li>
                                    <a
                                        href="/budget-2024.pdf"
                                        className="block px-3 py-1 hover:bg-orange-400 rounded"
                                    >
                                        2024-25
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="/budget-2023.pdf"
                                        className="block px-3 py-1 hover:bg-orange-400 rounded"
                                    >
                                        2023-24
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="/budget-2022.pdf"
                                        className="block px-3 py-1 hover:bg-orange-400 rounded"
                                    >
                                        2022-23
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="/budget-2021.pdf"
                                        className="block px-3 py-1 hover:bg-orange-400 rounded"
                                    >
                                        2021-22
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </li> */}
                </ul>
            </div>
        </div>
    );
};

export default Quicklinks;
