import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../firebase";

const TestimonialCard = ({ testimonial }) => {
    return (
        <div className="bg-orange-50 border border-gray-200 shadow-md rounded-2xl p-8 text-center w-3xl h-80 overflow-auto flex flex-col justify-between mx-auto">
            <p className="text-lg text-gray-700 italic mb-6">
                “{testimonial.content}”
            </p>
            <div>
                <h3 className="text-xl font-semibold text-orange-500">
                    {testimonial.userName}
                </h3>
            </div>
        </div>
    );
};

const TestimonialSlider = () => {
    const [testimonials, setTestimonials] = useState([]); // State for fetched testimonials
    const [currentIndex, setCurrentIndex] = useState(0);
    const [loading, setLoading] = useState(true); // Loading state
    const [error, setError] = useState(null); // Error state

    useEffect(() => {
        const fetchApprovedTestimonials = async () => {
            try {
                const testimonialsCollection = collection(db, "testimonials");
                const q = query(testimonialsCollection, where("status", "==", "approved"));
                const testimonialSnapshot = await getDocs(q);
                const testimonialList = testimonialSnapshot.docs.map((doc) => ({
                    id: doc.id,
                    ...doc.data(),
                }));
                setTestimonials(testimonialList);
                setLoading(false);
            } catch (err) {
                setError(err);
                setLoading(false);
                console.error("Error fetching approved testimonials:", err);
            }
        };

        fetchApprovedTestimonials();
    }, []);

    useEffect(() => {
        if (testimonials.length > 0) {
            const interval = setInterval(goToNext, 8000);
            return () => clearInterval(interval);
        }
    }, [testimonials, currentIndex]); // Restart interval when testimonials or index change

    const goToPrevious = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
        );
    };

    const goToNext = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
        );
    };

    if (loading) {
        return <div className="text-center text-white">Loading testimonials...</div>;
    }

    if (error) {
        return <div className="text-center text-red-500">Error loading testimonials.</div>;
    }

    if (testimonials.length === 0) {
        return <div className="text-center text-white">No approved testimonials to display.</div>;
    }


    return (
        <div className="relative w-full p-8 sm:p-20">
            <div className="flex justify-center  items-center gap-4">
                <button
                    onClick={goToPrevious}
                    className="bg-orange-50 hover:bg-orange-200 text-orange-500 rounded-full p-2"
                    aria-label="Previous"
                >
                    <ChevronLeft />
                </button>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={testimonials[currentIndex].id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -30 }}
                        transition={{ duration: 0.4 }}
                    >
                        <TestimonialCard
                            testimonial={testimonials[currentIndex]}
                        />
                    </motion.div>
                </AnimatePresence>

                <button
                    onClick={goToNext}
                    className="bg-orange-50 hover:bg-orange-200 text-orange-500 rounded-full p-2"
                    aria-label="Next"
                >
                    <ChevronRight />
                </button>
            </div>

            <div className="flex justify-center mt-6">
                {testimonials.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`w-3 h-3 mx-1 rounded-full transition-all duration-300 ${
                            index === currentIndex
                                ? "bg-orange-500"
                                : "bg-orange-50"
                        }`}
                    />
                ))}
            </div>
        </div>
    );
};

export default TestimonialSlider;
