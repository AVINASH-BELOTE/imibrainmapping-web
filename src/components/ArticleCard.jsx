import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const ArticleCard = ({ title, date, excerpt, link, image }) => {
    return (
        <motion.div
            className="bg-white rounded-xl shadow-lg overflow-hidden"
            whileHover={{ scale: 1.03, y: -5 }}
            transition={{ duration: 0.3 }}
        >
            {image && (
                <div className="h-48 overflow-hidden">
                    <img src={image} alt={title} className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700" />
                </div>
            )}
            <div className="p-6">
                <p className="text-sm text-gray-500 mb-2">{date}</p>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{excerpt}</p>
                <Link to={link || '#'} className="text-primary-600 font-semibold hover:text-primary-700 inline-flex items-center">
                    Read More
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                </Link>
            </div>
        </motion.div>
    );
};

export default ArticleCard;
