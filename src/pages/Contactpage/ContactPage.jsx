import React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, Facebook, Linkedin, Globe } from "lucide-react";
import MukeshJadon from "./Resources/MukeshJadon.jpg";
import PoonamGera from "./Resources/PoonamGera.jpg";
import BharaviMishra from "./Resources/BharaviMishra.jpg";
import Lucky from "./Resources/Lucky.jpg";
import kushagra from "./Resources/kushagra.jpg";
import nancy from "./Resources/nancy.jpg";
import Nishit from "./Resources/Nishit.jpg";
import Nitya from "./Resources/Nitya.jpg";
import Shreyansh from "./Resources/Shreyansh.jpg";





const TeamMember = ({
    name,
    role,
    designation,
    department,
    email,
    phone,
    facebook,
    linkedin,
    website,
    imageUrl,
}) => {
    return (
        <div className="relative group">
            <div className="bg-white rounded-xl overflow-hidden shadow-lg transform transition-all duration-500 group-hover:scale-105">
                {/* Front of card */}
                <div className="relative h-full">
                    <div className="aspect-square overflow-hidden">
                        <img
                            src={imageUrl}
                            alt={name}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="p-6 text-center bg-white">
                        <h3 className="text-xl font-bold text-slate-900">
                            {name}
                        </h3>
                        <p className="text-sm text-slate-600 mt-1">
                            {role}
                        </p>
                        {department && (
                            <p className="text-sm text-slate-500 mt-1">
                                {department}
                            </p>
                        )}
                    </div>
                </div>

                {/* Back of card */}
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-slate-800 p-6 flex flex-col justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="text-center text-white space-y-4">
                        <h3 className="text-xl font-bold">{name}</h3>
                        <p className="text-sm text-gray-300">{role}</p>
                        <div className="space-y-2">
                            {email && (
                                <a
                                    href={`mailto:${email}`}
                                    className="flex items-center justify-center space-x-2 hover:text-orange-400 transition-colors"
                                >
                                    <Mail size={16} />
                                    <span>{email}</span>
                                </a>
                            )}
                            {phone && (
                                <a
                                    href={`tel:${phone}`}
                                    className="flex items-center justify-center space-x-2 hover:text-orange-400 transition-colors"
                                >
                                    <Phone size={16} />
                                    <span>{phone}</span>
                                </a>
                            )}
                        </div>
                        <div className="flex justify-center space-x-4 pt-4">
                            {facebook && (
                                <a
                                    href={facebook}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-orange-400 transition-colors"
                                >
                                    <Facebook size={20} />
                                </a>
                            )}
                            {linkedin && (
                                <a
                                    href={linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-orange-400 transition-colors"
                                >
                                    <Linkedin size={20} />
                                </a>
                            )}
                            {website && (
                                <a
                                    href={website}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-orange-400 transition-colors"
                                >
                                    <Globe size={20} />
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ContactPage = () => {
    return (
        <div className="min-h-screen bg-slate-900 py-20">
            <div className="container mx-auto px-4">
                <h1 className="text-5xl font-bold text-center mb-4">
                    NSS Core-Team{" "}
                    <span className="text-orange-500">2024-25</span>
                </h1>
                <p className="text-slate-200 text-center mb-8 max-w-2xl mx-auto">
                    Meet the dedicated team behind NSS LNMIIT who work
                    tirelessly to make a positive impact on society through
                    various initiatives and programs.
                </p>
                <div className="text-center mb-16">
                    <Link
                        to="/all-members"
                        className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg transition-colors duration-300"
                    >
                        View All Members
                    </Link>
                </div>

                {/* Faculty Coordinators */}
                <section className="mb-16">
                    <h2 className="text-3xl font-bold text-center mb-8">
                        Faculty Coordinators
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <TeamMember
                            name="Mr. Mukesh K. Jadon"
                            role="Nodal Officer"
                            department="Department of Computer Science"
                            email="mjadon@lnmiit.ac.in"
                            phone="+91 7014294043"
                            linkedin="https://in.linkedin.com/in/mukesh-jadon-a1344139"
                            website="https://lnmiit.ac.in/faculty-list/mr-mukesh-k-jadon/"
                            imageUrl={MukeshJadon}
                        />
                        <TeamMember
                            name="Dr. Poonam Gera"
                            role="Faculty Coordinator"
                            department="Department of Computer Science"
                            email="poonamgera@lnmiit.ac.in"
                            phone="+91 8764395180"
                            linkedin="https://in.linkedin.com/in/poonam-gera-94609716"
                            website="https://lnmiit.ac.in/faculty-list/dr-poonam-gera/"
                            imageUrl={PoonamGera}
                        />
                        <TeamMember
                            name="Bharavi Mishra"
                            role="Faculty Coordinator"
                            department="Department of Computer Science"
                            email="Bharavi@lnmiit.ac.in"
                            phone="+91 7727017662"
                            linkedin="https://in.linkedin.com/in/poonam-gera-94609716"
                            website="https://lnmiit.ac.in/faculty-list/dr-bharavi-mishra/"
                            imageUrl={BharaviMishra}
                        />
                    </div>
                </section>

                {/* Overall Coordinators */}
                <section className="mb-16">
                    <h2 className="text-3xl font-bold text-center mb-8">
                        Student Coordinators
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <TeamMember
                            name="Nishit Mittal"
                            role="Student Coordinator"
                            designation="Third Year"
                            // department="Computer Science"
                            email="22ucc070@lnmiit.ac.in"
                            phone="+91 6375820714"
                            // facebook="https://facebook.com"
                            linkedin="https://linkedin.com"
                            imageUrl={Nishit}
                        />
                        <TeamMember
                            name="Lucky Mamodia"
                            role="Student Coordinator"
                            designation=" Third Year"
                            // department="Electronics"
                            email="22uec074@lnmiit.ac.in"
                            phone="+91 7014500939"
                            // facebook="https://facebook.com"
                            linkedin="https://linkedin.com"
                            imageUrl={Lucky}
                        />
                        <TeamMember
                            name="Nitya Jain"
                            role="Student Coordinator"
                            designation=" Third Year"
                            // department="Electronics"
                            email="22ucc069@lnmiit.ac.in"
                            phone="+91 9639551712"
                            // facebook="https://facebook.com"
                            linkedin="https://linkedin.com"
                            imageUrl={Nitya}
                        />
                        <TeamMember
                            name="Shreyansh Jain"
                            role="Student Coordinator"
                            designation=" Third Year"
                            // department="Electronics"
                            email="22uec130@lnmiit.ac.in"
                            phone="+91 6378398600"
                            // facebook="https://facebook.com"
                            linkedin="https://linkedin.com"
                            imageUrl={Shreyansh}
                        />
                    </div>
                </section>

                {/* Department Heads */}
                <section className="mb-16">
                    <h2 className="text-3xl font-bold text-center mb-8">
                        Department Heads
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <TeamMember
                            name="Hemang Bansal"
                            role="Technical Head"
                            // designation="Third Year"
                            department="Computer Science"
                            email="23ucs589@lnmiit.ac.in"
                            phone="+91 9509813715"
                            linkedin="https://linkedin.com"
                            // imageUrl={Hemang}
                        />
                        <TeamMember
                            name="Nancy Garg"
                            role="Events Head"
                            // designation="Third Year"
                            department="Electronics"
                            email="23ume536@lnmiit.ac.in"
                            phone="+91 7568660530"
                            linkedin="https://linkedin.com"
                            imageUrl={nancy}
                        />
                        <TeamMember
                            name="Kushagra Agarwal"
                            role="PR Head"
                            // designation="Third Year"
                            department="Mechanical"
                            email=".23ume528@lnmiit.ac.in"
                            phone="+91 8979381377"
                            linkedin="https://linkedin.com"
                            imageUrl={kushagra}
                        />
                    </div>
                </section>

                {/* Contact Info */}
                <section className="bg-white rounded-xl p-8 shadow-lg">
                    <h2 className="text-3xl font-bold text-center mb-8">
                        Get in Touch
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Mail className="text-orange-500" size={24} />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">
                                Email
                            </h3>
                            <p className="text-slate-600">nss@lnmiit.ac.in</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Phone className="text-orange-500" size={24} />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">
                                Phone
                            </h3>
                            <p className="text-slate-600">+91 141 2688090</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Globe className="text-orange-500" size={24} />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">
                                Website
                            </h3>
                            <p className="text-slate-600">nss.lnmiit.ac.in</p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default ContactPage;
