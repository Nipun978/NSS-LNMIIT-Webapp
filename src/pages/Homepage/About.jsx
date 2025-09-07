import React from "react";

const AboutSection = () => {
    return (
        <section id="about" className="py-20 relative">
            <div className="absolute top-0 left-0 w-full h-32 z-10"></div>

            {/* Background pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="h-full w-full bg-[url('https://images.pexels.com/photos/7108/notebook-computer-chill-relax.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')] bg-fixed bg-cover"></div>
            </div>

            <div className="container mx-auto px-6 relative z-20">
                <div className="flex flex-col md:flex-row gap-16 items-center">
                    {/* Who Are We Section */}
                    <div className="w-full md:w-1/2 bg-slate-800/80 backdrop-blur-sm p-8 rounded-lg shadow-xl transform transition-all hover:shadow-orange-500/20 border border-slate-700">
                        <h2 className="text-5xl font-bold mb-8 text-white">
                            Who Are <span className="text-orange-500">We?</span>
                        </h2>
                        <p className="text-lg leading-relaxed text-gray-300">
                            The National Service Scheme at LNMIIT is the largest
                            student volunteer organization on campus, dedicated
                            to social and community service. We offer students
                            opportunities to make a positive impact on society
                            through various departments, from education for the
                            underprivileged to using technology to solve social
                            issues. Our primary goal is spreading happiness
                            through community service, creating joyful moments
                            for campus residents through innovative activities.
                            Being part of NSS brings happiness to everyone
                            involved.
                        </p>
                    </div>

                    {/* What We Do Section */}
                    <div className="w-full md:w-1/2 bg-slate-800/80 backdrop-blur-sm p-8 rounded-lg shadow-xl transform transition-all hover:shadow-purple-500/20 border border-slate-700">
                        <h2 className="text-5xl font-bold mb-8 text-white">
                            What We <span className="text-purple-400">Do?</span>
                        </h2>
                        <p className="text-lg leading-relaxed text-gray-300">
                            We aim to bring about a positive change in society
                            with focus on Education and Development of the
                            underprivileged, conserving Nature and sowing the
                            seeds of Sustainability. More than 350 volunteers
                            guided by a team of 40 members carry out several
                            initiatives throughout the year. We also work in
                            close collaboration with several NGOs and
                            Governmental bodies to reach out to more and more
                            beneficiaries.
                        </p>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-slate-900 to-transparent z-10"></div>
        </section>
    );
};

export default AboutSection;
