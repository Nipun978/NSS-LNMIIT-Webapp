import React, { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { EventContext } from "../context/EventContext";
import { generateCertificate } from "../utils/certificateGenerator";

const EventDetails = () => {
    const { eventId } = useParams();
    const [event, setEvent] = useState(null);
    const { user } = useAuth();
    const { updateEventStatus } = useContext(EventContext);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [registeredMembers, setRegisteredMembers] = useState([]);
    const [attendanceLocked, setAttendanceLocked] = useState(false);

    const isCoordinator =
        user && user.role === "coordinator" && event?.creatorId === user.uid;
    const isAdmin = user && user.role === "admin";

    useEffect(() => {
        const fetchEventDetails = async () => {
            try {
                const eventDoc = await getDoc(doc(db, "events", eventId));
                if (eventDoc.exists()) {
                    setEvent({ id: eventDoc.id, ...eventDoc.data() });
                    setAttendanceLocked(eventDoc.data().attendanceLocked);
                } else {
                    setError(new Error("Event not found"));
                }
                setLoading(false);
            } catch (error) {
                console.error("Error fetching event details:", error);
                setError(error);
                setLoading(false);
            }
        };

        fetchEventDetails();
    }, [eventId]);

    useEffect(() => {
        const fetchAttendance = async () => {
            if (event && event.registeredMembers) {
                const memberPromises = event.registeredMembers.map((uid) =>
                    getDoc(doc(db, "users", uid))
                );
                const memberDocs = await Promise.all(memberPromises);
                const members = memberDocs.map((doc) => ({
                    id: doc.id,
                    ...doc.data(),
                }));
                setRegisteredMembers(
                    members.map((member) => ({
                        member,
                        attendance:
                            event.attendanceRecords?.[member.id]?.attended || false,
                    }))
                );
            }
        };

        if (isCoordinator || (isAdmin && event?.attendanceLocked)) {
            fetchAttendance();
        }
    }, [event, isCoordinator, isAdmin]);

    const handleAttendanceChange = (memberId, isPresent) => {
        setRegisteredMembers(
            registeredMembers.map((reg) =>
                reg.member.id === memberId
                    ? { ...reg, attendance: isPresent }
                    : reg
            )
        );
    };

    const handleSubmitAttendance = async () => {
        try {
            const attendanceRecords = registeredMembers.reduce((acc, reg) => {
                acc[reg.member.id] = { attended: reg.attendance };
                return acc;
            }, {});
            await updateDoc(doc(db, "events", eventId), { attendanceRecords });
            alert("Attendance updated successfully!");
        } catch (error) {
            console.error("Error submitting attendance:", error);
            alert("Failed to submit attendance");
        }
    };

    const handleLockAttendance = async () => {
        try {
            await updateDoc(doc(db, "events", eventId), {
                attendanceLocked: true,
            });
            setAttendanceLocked(true);
            alert("Attendance locked successfully!");
        } catch (error) {
            console.error("Error locking attendance:", error);
            alert("Failed to lock attendance");
        }
    };

    const handleUnlockAttendance = async () => {
        try {
            await updateDoc(doc(db, "events", eventId), {
                attendanceLocked: false,
            });
            setAttendanceLocked(false);
            alert("Attendance unlocked successfully!");
        } catch (error) {
            console.error("Error unlocking attendance:", error);
            alert("Failed to unlock attendance");
        }
    };

    const handleDownloadAttendance = () => {
        const csvContent =
            "data:text/csv;charset=utf-8," +
            "Name,Username,Attendance\n" +
            registeredMembers
                .map(
                    (reg) =>
                        `${reg.member.firstName} ${reg.member.lastName},${reg.member.username},${reg.attendance ? "Present" : "Absent"}`
                )
                .join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `attendance_${event.id}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    if (loading)
        return (
            <p className="text-center text-gray-300">
                Loading event details...
            </p>
        );
    if (error)
        return (
            <p className="text-center text-red-500">Error: {error.message}</p>
        );
    if (!event)
        return <p className="text-center text-gray-400">Event not found.</p>;

    return (
        <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-800 text-white min-h-screen">
            <div className="container mx-auto px-6">
                <div className="bg-slate-900 border-b-orange-600 border-2 border-orange-500 shadow-xl rounded-xl px-8 pt-10 pb-12 min-h-[80vh] mt-5">
                    <div className="flex flex-col md:flex-row">
                        {event.coverPhoto && (
                            <div className="m-10 h-[60vh] w-full md:w-[40vw] flex justify-center items-center">
                                <img
                                    src={event.coverPhoto}
                                    alt="Event Cover"
                                    className="rounded-lg shadow-lg object-contain h-full"
                                />
                            </div>
                        )}
                        <div className="space-y-6 text-lg w-full">
                            <h1 className="text-center text-4xl font-bold mb-10 underline decoration-orange-500 decoration-wavy">
                                <span className="text-orange-500">
                                    {event.title[0].toUpperCase()}
                                </span>
                                <span className="text-white">
                                    {event.title.slice(1)}
                                </span>
                            </h1>
                            <div>
                                <span className="font-semibold">
                                    Description:
                                </span>
                                <span className="text-gray-200">
                                    {" "}
                                    {event.description}
                                </span>
                            </div>
                            <div>
                                <span className="font-semibold ">Date:</span>
                                <span className="text-gray-200">
                                    {" "}
                                    {event.date?.toDate().toLocaleDateString()}
                                </span>
                            </div>
                            <div>
                                <span className="font-semibold ">Venue:</span>
                                <span className="text-gray-200">
                                    {" "}
                                    {event.venue}
                                </span>
                            </div>
                            <div className="flex gap-2">
                                <span className="font-semibold ">Timings:</span>
                                <span className="text-gray-200">
                                    {event.startTime} - {event.endTime}
                                </span>
                            </div>
                        </div>
                    </div>

                    {(isCoordinator || (isAdmin && attendanceLocked)) && (
                        <div className="mt-10">
                            <h2 className="text-3xl font-bold mb-6 underline decoration-orange-500">
                                <span className="text-orange-500">
                                    Attendance
                                </span>
                            </h2>
                            {registeredMembers.length === 0 ? (
                                <p className="text-gray-400">
                                    No members registered yet.
                                </p>
                            ) : (
                                <table className="min-w-full bg-slate-800 rounded-md overflow-hidden">
                                    <thead>
                                        <tr>
                                            <th className="py-3 px-4 text-left text-gray-300">
                                                Member
                                            </th>
                                            <th className="py-3 px-4 text-left text-gray-300">
                                                Attendance
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {registeredMembers.map((reg) => (
                                            <tr
                                                key={reg.member.id}
                                                className="border-t border-slate-700"
                                            >
                                                <td className="py-3 px-4 text-gray-200">
                                                    {reg.member.firstName} {reg.member.lastName} ({reg.member.email})
                                                </td>
                                                <td className="py-3 px-4 text-gray-200">
                                                    {attendanceLocked ? (
                                                        reg.attendance ? (
                                                            "Present"
                                                        ) : (
                                                            "Absent"
                                                        )
                                                    ) : (
                                                        <label className="inline-flex items-center gap-2 cursor-pointer">
                                                            <input
                                                                type="checkbox"
                                                                checked={
                                                                    reg.attendance
                                                                }
                                                                onChange={(e) =>
                                                                    handleAttendanceChange(
                                                                        reg.member.id,
                                                                        e.target.checked
                                                                    )
                                                                }
                                                                className="form-checkbox h-5 w-5 text-green-500 bg-slate-700 border-slate-600 rounded focus:ring-green-400"
                                                            />
                                                            <span>
                                                                {reg.attendance
                                                                    ? "Present"
                                                                    : "Absent"}
                                                            </span>
                                                        </label>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}

                            {isCoordinator && !attendanceLocked && (
                                <div className="mt-6 flex gap-4">
                                    <button
                                        className="px-6 py-3 bg-green-500 text-white font-bold rounded-md hover:bg-green-600"
                                        onClick={handleSubmitAttendance}
                                    >
                                        Submit Attendance
                                    </button>
                                    <button
                                        className="px-6 py-3 bg-red-500 text-white font-bold rounded-md hover:bg-red-600"
                                        onClick={handleLockAttendance}
                                    >
                                        Lock Attendance
                                    </button>
                                </div>
                            )}

                            {attendanceLocked && (
                                <div className="mt-10 flex gap-4 flex-wrap">
                                    {(isCoordinator || isAdmin) && (
                                        <button
                                            className="px-6 py-3 bg-purple-500 text-white font-bold rounded-md hover:bg-purple-600"
                                            onClick={handleDownloadAttendance}
                                        >
                                            Download Attendance
                                        </button>
                                    )}
                                    {isAdmin && (
                                        <button
                                            className="px-6 py-3 bg-yellow-500 text-white font-bold rounded-md hover:bg-yellow-600"
                                            onClick={handleUnlockAttendance}
                                        >
                                            Unlock Attendance (Admin)
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>
                    )}

                    {isAdmin && !attendanceLocked && (
                        <p className="mt-10 text-center text-gray-400 font-semibold">
                            Attendance not taken yet.
                        </p>
                    )}

                    {user &&
                        event.attendanceLocked &&
                        event.registeredMembers?.includes(user.uid) &&
                        event.attendanceRecords?.[user.uid]?.attended && (
                            <div className="mt-10 text-center">
                                <button
                                    className="px-6 py-3 bg-blue-500 text-white font-bold rounded-md hover:bg-blue-600"
                                    onClick={() =>
                                        generateCertificate(
                                            `${user.firstName} ${user.lastName}`,
                                            event.title,
                                            event.date?.toDate().toLocaleDateString()
                                        )
                                    }
                                >
                                    Download Certificate
                                </button>
                            </div>
                        )}
                </div>
            </div>
        </section>
    );
};

export default EventDetails;
