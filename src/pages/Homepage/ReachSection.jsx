import React, { useState, useEffect, useRef } from "react";
import {
    Users,
    Heart,
    FileText,
    Facebook,
    Youtube,
    Instagram,
} from "lucide-react";

const CountUp = ({ target, duration = 2000, delay = 0 }) => {
    const [count, setCount] = useState(0);
    const [hasStarted, setHasStarted] = useState(false);
    const countRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !hasStarted) {
                    setHasStarted(true);
                }
            },
            { threshold: 0.1 }
        );

        if (countRef.current) {
            observer.observe(countRef.current);
        }

        return () => {
            if (countRef.current) {
                observer.unobserve(countRef.current);
            }
        };
    }, [hasStarted]);

    useEffect(() => {
        if (!hasStarted) return;

        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp + delay;
            const progress = Math.min(
                (timestamp - startTimestamp) / duration,
                1
            );
            setCount(Math.floor(progress * target));

            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };

        const timeoutId = setTimeout(() => {
            window.requestAnimationFrame(step);
        }, delay);

        return () => clearTimeout(timeoutId);
    }, [target, duration, delay, hasStarted]);

    return <span ref={countRef}>{count.toLocaleString()}</span>;
};

const Statistic = ({ icon, number, label, delay = 0 }) => {
    return (
        <div className="flex flex-col items-center p-4 transform transition-all hover:scale-105">
            <div className="text-4xl mb-4 text-orange-500">{icon}</div>
            <div className="text-4xl font-bold mb-2">
                <CountUp target={number} delay={delay} />
            </div>
            <div className="text-lg text-gray-300">{label}</div>
        </div>
    );
};

const ReachSection = () => {
    return (
        <section id="reach" className="py-20">
            <div className="container mx-auto px-6">
                <h2 className="text-5xl font-bold text-center mb-16">
                    Our <span className="text-orange-500">Reach</span>
                </h2>

                <div className="bg-slate-800/90 rounded-3xl p-8 border border-slate-700 shadow-xl mb-12">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        <Statistic
                            icon={<Users strokeWidth={1.5} size={48} />}
                            number={600}
                            label="Volunteers"
                        />
                        <Statistic
                            icon={<Heart strokeWidth={1.5} size={48} />}
                            number={4000}
                            label="Happy Children"
                            delay={200}
                        />
                        <Statistic
                            icon={<FileText strokeWidth={1.5} size={48} />}
                            number={30}
                            label="News Highlights"
                            delay={400}
                        />
                    </div>
                </div>

                <div className="bg-slate-800/90 rounded-3xl p-8 border border-slate-700 shadow-xl">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                        <Statistic
                            icon={<Facebook strokeWidth={1.5} size={48} />}
                            number={14000}
                            label="Facebook Followers"
                            delay={600}
                        />
                        <Statistic
                            icon={<Youtube strokeWidth={1.5} size={48} />}
                            number={120000}
                            label="YouTube Subscribers"
                            delay={800}
                        />
                        <Statistic
                            icon={<Instagram strokeWidth={1.5} size={48} />}
                            number={2100}
                            label="Instagram Followers"
                            delay={1000}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ReachSection;
