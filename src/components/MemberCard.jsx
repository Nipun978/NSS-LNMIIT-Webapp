import React from "react";
import { Mail } from "lucide-react";

function MemberCard({ member }) {
    return (
        <div className="relative group">
            <div className="bg-slate-800 rounded-xl overflow-hidden shadow-lg transform transition-all duration-500 group-hover:scale-105">
                {/* Front of card */}
                <div className="relative h-full transition-opacity duration-500 group-hover:opacity-0">
                    <div className="aspect-square overflow-hidden">
                        <img
                            src={member.photoURL || `https://ui-avatars.com/api/?name=${member.firstName}+${member.lastName}&background=random`}
                            alt={`${member.firstName} ${member.lastName}`}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="p-6 text-center bg-slate-800 text-white">
                        <h3 className="text-xl font-bold">
                            {`${member.firstName} ${member.lastName}`}
                        </h3>
                        <p className="text-sm text-slate-400 mt-1 capitalize">
                            {member.role}
                        </p>
                        {member.department && (
                            <p className="text-sm text-orange-500 mt-1">
                                {member.department}
                            </p>
                        )}
                    </div>
                </div>

                {/* Back of card */}
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-slate-800 p-6 flex flex-col justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="text-center text-white space-y-4">
                        <h3 className="text-xl font-bold">{`${member.firstName} ${member.lastName}`}</h3>
                        <p className="text-sm text-gray-300 capitalize">{member.role}</p>
                        <div className="space-y-2">
                            {member.email && (
                                <a
                                    href={`mailto:${member.email}`}
                                    className="flex items-center justify-center space-x-2 hover:text-orange-400 transition-colors"
                                >
                                    <Mail size={16} />
                                    <span>{member.email}</span>
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MemberCard;
