import React from "react";
import { Droplet, Trees as Tree, GraduationCap } from "lucide-react";
import tree from "./Resources/tree.jpg";
import edu from "./Resources/edu.jpg";
import blood from "./Resources/blood.jpg";

const InitiativeCard = ({ title, icon, color, bgImage, description }) => {
    return (
        <div
            className={`relative group overflow-hidden rounded-2xl transition-all duration-500 cursor-pointer transform hover:scale-102 hover:shadow-2xl border border-slate-700`}
            style={{ height: "400px" }}
        >
            {/* Background image with overlay */}
            <div className="absolute inset-0 z-0 transition-all duration-700 group-hover:scale-110">
                {bgImage ? (
                    <>
                        <img
                            src={bgImage}
                            alt={title}
                            className="w-full h-full object-cover"
                        />
                        <div
                            className={`absolute inset-0 ${color} opacity-60 group-hover:opacity-85 transition-all duration-300`}
                        ></div>
                    </>
                ) : (
                    <div className={`absolute inset-0 ${color}`}></div>
                )}
            </div>

            {/* Content */}
            <div className="absolute inset-0 z-10 flex flex-col justify-between p-8 text-white">
                <div className="space-y-4">
                    <div className="text-5xl">{icon}</div>
                    <h3 className="text-3xl font-bold">{title}</h3>
                </div>

                <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                    <p className="text-lg">{description}</p>
                    {/* <button className="mt-6 px-4 py-2 bg-white text-slate-900 rounded-md font-semibold hover:bg-orange-400 transition-colors">
                        Learn More
                    </button> */}
                </div>
            </div>
        </div>
    );
};

const InitiativesSection = () => {
    return (
        <section
            id="initiatives"
            className="py-20"
        >
            <div className="container mx-auto px-6">
                <h2 className="text-5xl font-bold text-center mb-16">
                    <span className="text-white">Our </span>
                    <span className="text-orange-500">Initiatives</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <InitiativeCard
                        title="Blood Donation Camps"
                        icon={<Droplet size={48} />}
                        color="bg-gradient-to-br from-orange-600 to-red-600"
                        bgImage={blood}
                        description="Reimagining society, redefining lives. Flare aims to bring social change through innovative approaches and sustainable solutions."
                    />
                    <InitiativeCard
                        title="Tree Plantation"
                        icon={<Tree size={48} />}
                        color="bg-gradient-to-br from-green-600 to-teal-600"
                        bgImage={tree}
                        description="Join our efforts to preserve the coastal ecosystem by participating in mangrove cleanup drives and promoting environmental awareness."
                    />
                    <InitiativeCard
                        title="Education Awareness"
                        icon={<GraduationCap size={48} />}
                        color="bg-gradient-to-br from-blue-600 to-indigo-600"
                        bgImage={edu}
                        description="Empowering underprivileged communities through education. We conduct regular teaching sessions and provide educational resources."
                    />
                </div>

                <div className="text-center mt-12">
                    <button className="px-8 py-4 bg-orange-500 text-white font-bold rounded-md hover:bg-orange-600 transition-colors shadow-xl hover:shadow-orange-500/30">
                        VIEW ALL INITIATIVES
                    </button>
                </div>
            </div>
        </section>
    );
};

export default InitiativesSection;
