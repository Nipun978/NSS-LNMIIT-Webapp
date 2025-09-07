import React, { useState, useContext, useEffect } from "react";
import EventForm from "../components/EventForm";
import EventList from "../components/EventList";
import TestimonialForm from '../components/TestimonialForm';
import TestimonialCard from '../components/TestimonialCard';
import { useAuth } from "../context/AuthContext";
import { EventContext } from "../context/EventContext";
import { collection, getDocs, doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";

function Posts() {
    const { user } = useAuth();
    const { events, createEvent, updateEventStatus, updateEvent } = useContext(EventContext);
    const [testimonials, setTestimonials] = useState([]);

    // console.log("Events:", events);
    // console.log("User:", user);

    const fetchTestimonials = async () => {
        try {
            const testimonialsCollection = collection(db, "testimonials");
            const testimonialSnapshot = await getDocs(testimonialsCollection);
            const testimonialList = testimonialSnapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));
            setTestimonials(testimonialList);
        } catch (error) {
            console.error('Error fetching testimonials:', error);
        }
    };

    const handleStatusChange = async (testimonialId, newStatus) => {
        try {
            await updateDoc(doc(db, "testimonials", testimonialId), { status: newStatus });
            fetchTestimonials(); // Refresh testimonials after status change
        } catch (error) {
            console.error('Error updating testimonial status:', error);
        }
    };

    useEffect(() => {
        if (user && user.role === 'admin') {
            fetchTestimonials();
        }
    }, [user]);


    const handleEventCreate = async (eventData) => {
        try {
            await createEvent(eventData);
            // No need to update state here, EventContext handles it
        } catch (err) {
            // Handle error if needed
        }
    };

    const handleEventStatusChange = async (eventId, newStatus) => {
        try {
            await updateEventStatus(eventId, newStatus);
            // No need to update state here, EventContext handles it
        } catch (err) {
            // Handle error if needed
        }
    };


    return (
        <div className="">
            {user && user.role === "coordinator" ? (
                <div className="bg-slate-900 pt-20">
                    <EventForm onCreate={handleEventCreate} />
                    <EventList
                        events={events}
                        user={user}
                        onStatusChange={handleEventStatusChange}
                        updateEvent={updateEvent}
                    />
                </div>
            ) : user && user.role === "admin" ? (
                <div className="bg-gradient-to-b from-slate-900 to-slate-800 pt-20">
                    <EventList
                        events={events}
                        user={user}
                        onStatusChange={handleEventStatusChange}
                        updateEvent={updateEvent}
                    />

                    <h2 className="text-5xl font-bold mb-4 text-center">
                        <span className="text-orange-500">Manage</span> <span>Testimonials</span>
                    </h2>
                    <div className="flex flex-wrap gap-10 p-10 px-20 w-screen justify-start">{testimonials.map((testimonial) => (
                        <TestimonialCard
                            key={testimonial.id}
                            testimonial={testimonial}
                            isAdmin={true}
                            onStatusChange={handleStatusChange}
                        />
                    ))}</div>
                </div>
            ) : user && user.role === "member" ? (
                <div className="bg-gradient-to-b from-slate-900 to-slate-800 pt-20 min-h-screen">
                    <TestimonialForm />
                    {/* Optionally display member's own testimonials here */}
                </div>
            ) : (
                <p>Please log in to create a post</p>
            )}
        </div>
    );
}

export default Posts;
