import React, { useState, useEffect } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
import MemberCard from "../components/MemberCard";

function AllMembers() {
    const [admins, setAdmins] = useState([]);
    const [coordinators, setCoordinators] = useState([]);
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMembers = async () => {
            setLoading(true);
            const usersCollection = collection(db, "users");
            const userSnapshot = await getDocs(usersCollection);
            const userList = userSnapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));

            setAdmins(userList.filter((user) => user.role === "admin"));
            setCoordinators(userList.filter((user) => user.role === "coordinator"));
            setMembers(userList.filter((user) => user.role === "member"));
            setLoading(false);
        };

        fetchMembers();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen bg-slate-900">
                <p className="text-lg text-slate-400">Loading members...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-4xl font-extrabold text-center text-white mb-12">
                    Our <span className="text-orange-500">Team</span>
                </h1>

                {admins.length > 0 && (
                    <section className="mb-16">
                        <h2 className="text-3xl font-bold text-center text-white mb-8">
                            Admins
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                            {admins.map((member) => (
                                <MemberCard key={member.id} member={member} />
                            ))}
                        </div>
                    </section>
                )}

                {coordinators.length > 0 && (
                    <section className="mb-16">
                        <h2 className="text-3xl font-bold text-center text-white mb-8">
                            Coordinators
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                            {coordinators.map((member) => (
                                <MemberCard key={member.id} member={member} />
                            ))}
                        </div>
                    </section>
                )}

                {members.length > 0 && (
                    <section>
                        <h2 className="text-3xl font-bold text-center text-white mb-8">
                            Members
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                            {members.map((member) => (
                                <MemberCard key={member.id} member={member} />
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
}

export default AllMembers;
