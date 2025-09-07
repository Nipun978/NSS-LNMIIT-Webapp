import React, { useContext } from "react";
import { EventContext } from "../../context/EventContext";
import EventList from "../../components/EventList";
import { useAuth } from "../../context/AuthContext";

function AdminDashboard() {
    const { events, updateEventStatus } = useContext(EventContext);
    const { user } = useAuth();

    const handleStatusChange = async (eventId, newStatus) => {
        try {
            await updateEventStatus(eventId, newStatus);
            // No need to update state here, EventContext handles it
        } catch (err) {
            // Handle error if needed
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800">
            <h1 className="text-6xl font-bold  text-center pb-6 pt-30 ">
                Welcome, <span className="text-orange-500">{user.firstName + " " + user.lastName}</span>
            </h1>
            <EventList
                events={events.filter((event) => event.status === "approved")}
                onStatusChange={handleStatusChange}
            />
        </div>
    );
}

export default AdminDashboard;
