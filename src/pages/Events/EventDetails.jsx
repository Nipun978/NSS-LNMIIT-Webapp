// EventDetails.jsx
import React from "react";

export default function EventDetails({ event, onBack }) {
    return (
        <div className="p-6 max-w-3xl mx-auto">
            <button
                onClick={onBack}
                className="mb-4 text-blue-600 hover:underline"
            >
                ← Back to Events
            </button>
            <img
                src={event.image}
                alt={event.title}
                className="rounded-xl w-full h-64 object-cover mb-4"
            />
            <h1 className="text-3xl font-bold mb-2">{event.title}</h1>
            <p className="text-gray-600 mb-1">📅 {event.date}</p>
            <p className="text-gray-600 mb-4">📍 {event.location}</p>
            <p className="text-lg text-gray-800">{event.description}</p>
        </div>
    );
}
