import React, { useContext, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { EventContext } from "../context/EventContext";
import { CheckCircle2, XCircle, Clock } from "lucide-react";
import { useLocation, Link } from "react-router-dom";
import { Pencil, Trash2 } from "lucide-react";

const getStatusIcon = (status) => {
    switch (status) {
        case 'approved':
            return <CheckCircle2 size={40} className="text-green-400" />;
        case "rejected":
            return <XCircle size={40} className="text-red-400" />;
        default:
            return <Clock size={40} className="text-yellow-400" />;
    }
};

const EventCard = ({ event, onStatusChange, user, updateEvent, fetchEvents: propFetchEvents }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [title, setTitle] = useState(event.title);
    const [description, setDescription] = useState(event.description);
    const [date, setDate] = useState(event.date);
    const [venue, setVenue] = useState(event.venue);
    const [startTime, setStartTime] = useState(event.startTime);
    const [endTime, setEndTime] = useState(event.endTime);
    const [coverPhoto, setCoverPhoto] = useState(event.coverPhoto);
    const { deleteEvent, registerForEvent } = useContext(EventContext);
    const { user: authUser } = useAuth();

    const overlayColors = {
        approved: "rgba(0, 0, 0, 0.9)",
        rejected: "rgba(255, 0, 0, 0.9", // Red overlay
        pending: "rgba(0, 0, 0, 0.9)", // Yellow overlay
    };

    const handleEditClick = () => {
        setIsEditing(true);
        setTitle(event.title);
        setDescription(event.description);
        setDate(event.date);
        setVenue(event.venue);
        setStartTime(event.startTime);
        setEndTime(event.endTime);
    };

    const handleCancelEdit = () => {
        setIsEditing(false);
    };

    const handleUpdateEvent = async () => {
        try {
            await updateEvent(event.id, {
                title,
                description,
                date,
                venue,
                startTime,
                endTime,
                coverPhoto,
            });
            setIsEditing(false);
        } catch (error) {
            console.error("Error updating event:", error);
        }
    };

    const handleDelete = async (eventId) => {
        try {
            await deleteEvent(eventId);
        } catch (error) {
            console.error("Error deleting event:", error);
            alert("Failed to delete event");
        }
    };

    const handleRegister = async (eventId) => {
        try {
            await registerForEvent(eventId, authUser.uid);
            alert("Successfully registered for the event!");
        } catch (error) {
            console.error("Error registering for event:", error);
            alert("Failed to register for event");
        }
    };

    return (
        <div
            className={`relative group overflow-scroll rounded-2xl transition-all duration-500 cursor-pointer transform hover:scale-105 hover:shadow-xl border border-slate-700`}
            style={{
                height: "380px",
                backgroundImage: `url(${event.coverPhoto})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            {/* Overlay Layer */}
            <div
                className="absolute inset-0 opacity-50"
                style={{ backgroundColor: overlayColors[event.status] }}
            ></div>

            {/* Content */}
            <div className="absolute inset-0 z-10 flex flex-col justify-between p-6 text-white">
                {!isEditing ? (
                    <>
                        <div className="space-y-3">
                            <div className="text-4xl">
                                {getStatusIcon(event.status)}
                            </div>
                            <h3 className="text-2xl font-bold">{event.title}</h3>
                        </div>

                        {/* Hidden by default, shown on hover */}
                        <div className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 mt-6 text-sm space-y-2">
                            <p>Venue: {event.venue}</p>
                            <p>Date and Time: {new Date(event.date).toLocaleDateString()} at {event.startTime}</p>
                            {/* <p>Created by: {event.createdBy?.username || "N/A"}</p>
                            {event.approvedBy && (
                                <p>Approved by: {event.approvedBy?.username}</p>
                            )}
                            <p className="font-semibold">Status: {event.status}</p> */}
                            {user && (
                                <Link to={`/events/${event.id}`} className="mt-6 px-4 py-2 bg-white text-slate-900 rounded-md font-semibold hover:bg-orange-400 transition-colors">
                                    Learn More
                                </Link>
                            )}

                            {/* Register Button for Members */}
                            {authUser && authUser.role === "member" && event.status === "approved" && !event.registeredMembers?.includes(authUser.uid) && (
                                <button
                                    className="mt-2 px-4 py-2 bg-blue-500 text-white rounded-md font-semibold hover:bg-blue-600 transition-colors"
                                    onClick={() => handleRegister(event.id)}
                                >
                                    Register
                                </button>
                            )}

                            {user?.role === "admin" && event.status === "pending" && (
                                <div className="flex gap-2 pt-2">
                                    <button
                                        className="bg-green-500 hover:bg-green-600 text-white font-bold py-1 px-3 rounded-md"
                                        onClick={() =>
                                            onStatusChange(event.id, "approved")
                                        }
                                    >
                                        Approve
                                    </button>
                                    <button
                                        className="bg-red-500 hover:bg-red-600 text-white font-bold py-1 px-3 rounded-md"
                                        onClick={() =>
                                            onStatusChange(event.id, "rejected")
                                        }
                                    >
                                        Reject
                                    </button>
                                </div>
                            )}
                            {user?.uid === event.creatorId && (
                                <button className="mt-2 px-4 py-2 bg-blue-500 text-white rounded-md font-semibold hover:bg-blue-600 transition-colors" onClick={handleEditClick}>
                                    Edit
                                </button>
                            )}
                            {(authUser?.role === "admin" || (authUser?.role === "coordinator" && authUser?.uid === event.creatorId && event.status !== "approved")) && (
                                <button className="mt-2 px-4 py-2 bg-red-500 text-white rounded-md font-semibold hover:bg-red-600 transition-colors" onClick={() => handleDelete(event.id)}>
                                    Delete
                                </button>
                            )}
                        </div>
                    </>
                ) : (
                    <>
                        <input
                            type="text"
                            className="w-full p-2 mb-2 text-black"
                            placeholder="Title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                        <textarea
                            className="w-full p-2 mb-2 text-black"
                            placeholder="Description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                        <input
                            type="date"
                            className="w-full p-2 mb-2 text-black"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                        />
                        <input
                            type="text"
                            className="w-full p-2 mb-2 text-black"
                            placeholder="Venue"
                            value={venue}
                            onChange={(e) => setVenue(e.target.value)}
                        />
                        <input
                            type="time"
                            className="w-full p-2 mb-2 text-black"
                            placeholder="Start Time"
                            value={startTime}
                            onChange={(e) => setStartTime(e.target.value)}
                        />
                        <input
                            type="time"
                            className="w-full p-2 mb-2 text-black"
                            placeholder="End Time"
                            value={endTime}
                            onChange={(e) => setEndTime(e.target.value)}
                        />
                        <div className="flex gap-2">
                            <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-1 px-3 rounded-md" onClick={handleUpdateEvent}>
                                Update
                            </button>
                            <button className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-1 px-3 rounded-md" onClick={handleCancelEdit}>
                                Cancel
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

const EventList = ({ events, onStatusChange, updateEvent, fetchEvents: propFetchEvents }) => {
    const { user } = useAuth();
    const { loading } = useContext(EventContext);
    const [showAll, setShowAll] = useState(user ? true : false); // if logged in, show all
    const location = useLocation();

    const visibleEvents = showAll ? events : events.slice(0, 3);

    return (
        <section
            className="py-20"
            id="events"
        >
            <div className="container mx-auto px-6">
                {location.pathname === "/posts" && (
                    <h2 className="text-5xl font-bold text-center mb-16 text-white">
                        Manage <span className="text-orange-500">Events</span>
                    </h2>
                )}
                {location.pathname ==="/member-dashboard" || location.pathname ==="/admin-dashboard" && (         
                <h2 className="text-5xl font-bold text-center mb-16 text-white">
                    Upcoming <span className="text-orange-500">Events</span>
                </h2>
                )}

                {loading ? (
                    <p className="text-center text-gray-400">Loading events...</p>
                ) : events.length === 0 ? (
                    <p className="text-center text-gray-400">
                        No events to display.
                    </p>
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {visibleEvents.map((event) => (
                                 <EventCard
                                    key={event.id}
                                    event={event}
                                    user={user}
                                    onStatusChange={onStatusChange}
                                    updateEvent={updateEvent}
                                />
                            ))}
                        </div>

                        {!user && events.length > 3 && (
                            <div className="text-center mt-12">
                                <button
                                    onClick={() => setShowAll(!showAll)}
                                    className="px-8 py-4 bg-orange-500 text-white font-bold rounded-md hover:bg-orange-600 transition-colors shadow-xl hover:shadow-orange-500/30"
                                >
                                    {showAll
                                        ? "COLLAPSE EVENTS"
                                        : "SHOW ALL EVENTS"}
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </section>
    );
};

export default EventList;
