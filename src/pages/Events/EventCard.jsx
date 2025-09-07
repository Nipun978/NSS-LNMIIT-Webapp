  import React from "react";
  
  export default function EventCard({ event, onClick }) {
    return (
      <div
        onClick={onClick}
        className="cursor-pointer border rounded-2xl shadow-md p-4 hover:shadow-xl transition-all bg-white max-w-md mx-auto"
      >
        <img
          src={event.image}
          alt={event.title}
          className="rounded-xl w-full h-48 object-cover mb-4"
        />
        <h2 className="text-xl font-bold mb-2">{event.title}</h2>
        <p className="text-gray-600 mb-1">📅 {event.date}</p>
        <p className="text-gray-600 mb-2">📍 {event.location}</p>
        <p className="text-sm text-gray-700">{event.description.slice(0, 80)}...</p>
      </div>
    );
  }