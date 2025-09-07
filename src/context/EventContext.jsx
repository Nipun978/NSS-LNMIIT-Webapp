import React, { createContext, useState, useEffect, useContext, useCallback } from "react";
import { db } from "../firebase";
import {
    collection,
    getDocs,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    query,
    where,
    arrayUnion,
} from "firebase/firestore";
import { useAuth } from "./AuthContext";
import { useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const EventContext = createContext();

function EventProvider({ children }) {
    const [events, setEvents] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();
    const location = useLocation();

    const fetchAuthenticatedEvents = useCallback(async () => {
        setLoading(true);
        try {
            const eventsCollection = collection(db, "events");
            const eventSnapshot = await getDocs(eventsCollection);
            const eventList = eventSnapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));
            setEvents(eventList);
            setError("");
        } catch (err) {
            console.error("Error getting events:", err.message);
            setError("Failed to get events");
        } finally {
            setLoading(false);
        }
    }, []);

    const fetchMyEvents = useCallback(async () => {
        setLoading(true);
        try {
            if (user) {
                const eventsCollection = collection(db, "events");
                const q = query(eventsCollection, where("creatorId", "==", user.uid));
                const eventSnapshot = await getDocs(q);
                const eventList = eventSnapshot.docs.map((doc) => ({
                    id: doc.id,
                    ...doc.data(),
                }));
                setEvents(eventList);
                setError("");
            }
        } catch (err) {
            console.error("Error getting user's events:", err.message);
            setError("Failed to get user's events");
        } finally {
            setLoading(false);
        }
    }, [user]);

    const createEvent = useCallback(async (eventData) => {
        try {
            const docRef = await addDoc(collection(db, "events"), {
                ...eventData,
                creatorId: user.uid,
                createdAt: new Date(),
                status: "pending",
            });
            setEvents([...events, { id: docRef.id, ...eventData }]);
            setError("");
            toast.success("Event created successfully!");
            return { id: docRef.id, ...eventData };
        } catch (err) {
            console.error("Error creating event:", err.message);
            setError("Failed to create event");
            toast.error("Failed to create event: " + err.message);
            throw err;
        }
    }, [events, user]);

    const updateEventStatus = useCallback(
        async (eventId, newStatus) => {
            try {
                const eventDoc = doc(db, "events", eventId);
                await updateDoc(eventDoc, { status: newStatus });
                setEvents(
                    events.map((event) =>
                        event.id === eventId ? { ...event, status: newStatus } : event
                    )
                );
                setError("");
            } catch (err) {
                console.error("Error updating event status:", err.message);
                setError("Failed to update event status");
                toast.error("Failed to update event status: " + err.message);
            }
        },
        [events]
    );

    const updateEvent = useCallback(
        async (eventId, eventData) => {
            try {
                const eventDoc = doc(db, "events", eventId);
                await updateDoc(eventDoc, eventData);
                setEvents(
                    events.map((event) =>
                        event.id === eventId ? { ...event, ...eventData } : event
                    )
                );
                setError("");
                toast.success("Event updated successfully!");
            } catch (err) {
                console.error("Error updating event:", err.message);
                setError("Failed to update event");
                toast.error("Failed to update event: " + err.message);
                throw err;
            }
        },
        [events]
    );

    const deleteEvent = useCallback(
        async (eventId) => {
            try {
                await deleteDoc(doc(db, "events", eventId));
                setEvents(events.filter((event) => event.id !== eventId));
                setError("");
                toast.success("Event deleted successfully!");
            } catch (err) {
                console.error("Error deleting event:", err.message);
                setError("Failed to delete event");
                toast.error("Failed to delete event: " + err.message);
            }
        },
        [events]
    );

    const registerForEvent = useCallback(
        async (eventId, userId) => {
            try {
                const eventDoc = doc(db, "events", eventId);
                await updateDoc(eventDoc, {
                    registeredMembers: arrayUnion(userId),
                });
                toast.success("Registered for event successfully!");
            } catch (err) {
                console.error("Error registering for event:", err.message);
                setError("Failed to register for event");
                toast.error("Failed to register for event: " + err.message);
                throw err;
            }
        },
        []
    );

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                if (user && user.role === "admin") {
                    await fetchAuthenticatedEvents();
                } else if (
                    user &&
                    user.role === "coordinator" &&
                    location.pathname === "/posts"
                ) {
                    await fetchMyEvents();
                } else {
                    fetchAuthenticatedEvents();
                }
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [user, location.pathname, fetchAuthenticatedEvents, fetchMyEvents]);

    const value = {
        events,
        error,
        loading,
        fetchMyEvents,
        createEvent,
        updateEventStatus,
        updateEvent,
        deleteEvent,
        fetchAuthenticatedEvents,
        registerForEvent,
    };

    return (
        <EventContext.Provider value={value}>{children}</EventContext.Provider>
    );
}

export { EventContext, EventProvider };
