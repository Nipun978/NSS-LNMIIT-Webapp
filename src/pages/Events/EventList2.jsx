  // EventList.jsx
  import React from "react";
  import EventCard from "./EventCard";
  import { events } from "./Events";
  
  export default function EventList({ onSelect }) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
        {events.map(event => (
          <EventCard
            key={event.id}
            event={event}
            onClick={() => onSelect(event)}
          />
        ))}
      </div>
    );
  }