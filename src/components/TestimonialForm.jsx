import React, { useState, useEffect, useContext } from 'react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { EventContext } from '../context/EventContext';

const TestimonialForm = () => {
    const { user } = useAuth();
    const { events, fetchAuthenticatedEvents } = useContext(EventContext);
    const [selectedEvent, setSelectedEvent] = useState('');
    const [content, setContent] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState(''); // Added error state

    useEffect(() => {
        fetchAuthenticatedEvents();
    }, [fetchAuthenticatedEvents]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage(''); // Clear previous messages
        setError(''); // Clear previous errors

        if (content.split(/\s+/).length > 150) {
            setError('Testimonial content exceeds the 150-word limit.'); // Use setError for validation
            return;
        }

        try {
            await addDoc(collection(db, 'testimonials'), {
                userId: user.uid,
                userName: `${user.firstName} ${user.lastName}`,
                eventId: selectedEvent,
                content,
                status: 'pending',
                createdAt: new Date(),
            });
            setMessage('Testimonial submitted successfully!');
            setSelectedEvent('');
            setContent('');
        } catch (error) {
            setError('Error submitting testimonial.');
            console.error(error);
        }
    };

    return (
        <div className="max-w-xl mx-auto bg-slate-950 text-white shadow-lg rounded-2xl px-8 py-10 mb-6">
            <h2 className="text-center text-3xl font-bold text-white mb-6">
                Write a <span className="text-orange-500">Testimonial</span>
            </h2>

            {/* Display error or success message */}
            {error && (
                <div className="text-red-400 bg-slate-700 p-3 rounded text-sm mb-4">
                    {error}
                </div>
            )}
            {message && (
                <div className="text-green-400 bg-slate-700 p-3 rounded text-sm mb-4">
                    {message}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label
                        htmlFor="event"
                        className="block text-sm mb-1 font-semibold"
                    >
                        Select Event
                    </label>
                    <select
                        id="event"
                        className="w-full px-4 py-2 rounded-lg bg-slate-800 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
                        value={selectedEvent}
                        onChange={(e) => setSelectedEvent(e.target.value)}
                        required
                    >
                        <option value="">-- Select an Event --</option>
                        {events
                            .filter((event) => event.status === "approved")
                            .map((event) => (
                                <option key={event.id} value={event.id}>
                                    {event.title}
                                </option>
                            ))}
                    </select>
                </div>
                <div>
                    <label
                        htmlFor="content"
                        className="block text-sm mb-1 font-semibold"
                    >
                        Your Testimonial (Max 150 words)
                    </label>
                    <textarea
                        id="content"
                        className="w-full px-4 py-2 rounded-lg bg-slate-800 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
                        rows="5"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        required
                    ></textarea>
                </div>
                <div className="flex justify-center">
                    <button
                        type="submit"
                        className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-6 rounded-lg transition duration-200"
                    >
                        Submit Testimonial
                    </button>
                </div>
            </form>
        </div>
    );
};

export default TestimonialForm;
