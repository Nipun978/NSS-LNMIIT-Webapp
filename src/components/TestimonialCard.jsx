import React from 'react';

const TestimonialCard = ({ testimonial, isAdmin, onStatusChange }) => {
    const statusColors = {
        pending: 'text-yellow-400',
        approved: 'text-green-400',
        rejected: 'text-red-400',
    };
    console.log(testimonial);

    return (
        <div className="bg-gradient-to-r from-slate-900 to-slate-950 border-1 border-orange-500 border-r-orange-600 border-l-orange-400 hover:scale-105 transition-all duration-500 hover:border-orange-600 text-white p-6 rounded-xl hover:rounded-2xl shadow-lg mb-6 h-80 w-90 flex flex-col justify-between">
            <p className="text-gray-300 mb-4 italic">"{testimonial.content}"</p>
            <div>
            <p className="text-gray-400 text-sm">- {testimonial.userName}</p>
            {isAdmin && (
                <div className="mt-4 flex items-center">
                    <span className="text-sm font-semibold mr-2 text-gray-400">Status:</span>
                    <span className={`text-sm font-semibold ${statusColors[testimonial.status]}`}>
                        {testimonial.status}
                    </span>
                    <button
                        className="ml-4 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold py-1 px-3 rounded-md focus:outline-none focus:shadow-outline transition-colors"
                        onClick={() => {
                            let newStatus;
                            if (testimonial.status === 'pending') {
                                newStatus = 'approved'; // Default action for pending
                            } else if (testimonial.status === 'approved') {
                                newStatus = 'rejected'; // Toggle approved to rejected
                            } else { // current status is rejected
                                newStatus = 'approved'; // Toggle rejected to approved
                            }
                            onStatusChange(testimonial.id, newStatus);
                        }}
                    >
                        {testimonial.status === 'pending' ? 'Approve' : 'Toggle Status'}
                    </button>
                </div>
            )}
            </div>
        </div>
    );
};

export default TestimonialCard;
