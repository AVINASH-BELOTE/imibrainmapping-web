import React from 'react';
import { Link } from 'react-router-dom';

const TestimonialCard = ({ quote, author, link }) => {
    return (
        <div className="card p-8">
            <svg className="w-10 h-10 text-primary-300 mb-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
            <Link to={link} className="block group">
                <p className="text-gray-700 text-lg italic mb-4 group-hover:text-primary-700 transition-colors">
                    "{quote}"
                </p>
                <p className="text-gray-900 font-semibold group-hover:text-primary-600 transition-colors">
                    — {author}
                </p>
            </Link>
        </div>
    );
};

export default TestimonialCard;
