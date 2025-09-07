import React, { useContext } from "react";
import EventList from "../components/EventList";
import { AuthContext } from "../context/AuthContext";
import { EventContext } from "../context/EventContext";
import Hero from "./Homepage/Hero"
import About from "./Homepage/About"
import ReachSection from "./Homepage/ReachSection";
import InitiativesSection from "./Homepage/Initiatives";
import Footer from "./Homepage/Footer";
import Navbar from "./Homepage/Navbar";
import  TestimonialSlider from "./Homepage/TestimonialSlider";
import PhotoGallery from "./PhotoGallery/PhotoGallery";
import { useState } from "react";
import EventDetails from "./Events/EventDetails";  
import EventList2 from "./Events/EventList2";


function Home() {
    const { events, fetchEvents } = useContext(EventContext);
    const { user } = useContext(AuthContext);

    const [selectedEvent, setSelectedEvent] = useState(null);


    // console.log("Events:", events);
    // console.log("User:", user);

    return (
        <div className="bg-gradient-to-b from-slate-900 to-slate-800">
            {/* <h1>Home Page</h1>
            <p>Welcome to the home page!</p> */}
            {/* <Navbar></Navbar> */}
            <Hero></Hero>
            <About></About>
            {/* <ReachSection></ReachSection> */}

            <h1 className="text-4xl md:text-5xl mt-8 font-bold text-white text-center">
                Upcoming <span className="text-orange-500">Events</span>
            </h1>
            <EventList
                events={events.filter((event) => event.status === "approved")}
                user={user}
                fetchEvents={fetchEvents}
            />
            {/* <div className="p-10">
                {selectedEvent ? (
                    <EventDetails
                        event={selectedEvent}
                        onBack={() => setSelectedEvent(null)}
                    />
                ) : (
                    <EventList2 onSelect={setSelectedEvent} />
                )}
            </div> */}
            <InitiativesSection></InitiativesSection>
            <TestimonialSlider></TestimonialSlider>
            <Footer></Footer>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-8 text-center">
                NSS LNMIIT Photo Gallery
            </h1>
        </div>
    );
}

export default Home;
