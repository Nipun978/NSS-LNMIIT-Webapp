import React, { useContext } from "react";
import { useAuth } from "../../context/AuthContext";
import { EventContext } from "../../context/EventContext";
import EventList from "../../components/EventList";

function CoordinatorDashboard() {
    const { user } = useAuth();
    const { events, updateEvent } = useContext(EventContext);
    // console.log(events);
    // console.log(user);

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800">
            <h1 className="text-6xl font-bold  text-center pb-6 pt-30">
                Welcome,{" "}
                <span className="text-orange-500">
                    {user.firstName + " " + user.lastName}
                </span>
            </h1>
            {/* Display coordinator-specific content here */}
            <EventList
                events={events.filter((event) => event.status === "approved")}
                user={user}
                updateEvent={updateEvent}
            />
        </div>
    );
}

export default CoordinatorDashboard;
