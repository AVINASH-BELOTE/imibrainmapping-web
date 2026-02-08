import React, { useState } from 'react';
import { Link } from 'react-router-dom';

import logo from '../assets/images/imi-logo.png';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false);

    return (
        <header className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-4">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-3">
                        <img src={logo} alt="Infinity C.A.R.E." className="h-12 w-auto" />
                        <div className="flex flex-col">
                            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                                Infinity C.A.R.E.
                            </h1>
                            <p className="text-xs text-gray-600">Intellectually Architected Living & Lifestyle</p>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center space-x-8">
                        <Link to="/" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                            Home
                        </Link>

                        {/* About Us Dropdown */}
                        <div
                            className="relative"
                            onMouseEnter={() => setIsAboutDropdownOpen(true)}
                            onMouseLeave={() => setIsAboutDropdownOpen(false)}
                        >
                            <button className="text-gray-700 hover:text-primary-600 font-medium transition-colors flex items-center">
                                About Us
                                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            {isAboutDropdownOpen && (
                                <div className="absolute left-0 mt-2 w-56 bg-white rounded-lg shadow-xl py-2">
                                    <Link
                                        to="/about-imi"
                                        className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                                    >
                                        About IMI
                                    </Link>
                                    <Link
                                        to="/about-infinity-care"
                                        className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                                    >
                                        About Infinity C.A.R.E.
                                    </Link>
                                </div>
                            )}
                        </div>

                        <Link to="/services" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                            Services
                        </Link>
                        <Link to="/educational-library" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                            Educational Library
                        </Link>
                        <Link to="/testimonials" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                            Testimonials
                        </Link>
                        <Link to="/contact" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
                            Contact Us
                        </Link>
                        <Link to="/inquiry" className="btn-primary">
                            Inquiry
                        </Link>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden p-2 rounded-md text-gray-700 hover:text-primary-600 hover:bg-gray-100"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="lg:hidden py-4 border-t border-gray-200">
                        <div className="flex flex-col space-y-4">
                            <Link to="/" className="text-gray-700 hover:text-primary-600 font-medium" onClick={() => setIsMenuOpen(false)}>
                                Home
                            </Link>
                            <Link to="/about-imi" className="text-gray-700 hover:text-primary-600 font-medium pl-4" onClick={() => setIsMenuOpen(false)}>
                                About IMI
                            </Link>
                            <Link to="/about-infinity-care" className="text-gray-700 hover:text-primary-600 font-medium pl-4" onClick={() => setIsMenuOpen(false)}>
                                About Infinity C.A.R.E.
                            </Link>
                            <Link to="/services" className="text-gray-700 hover:text-primary-600 font-medium" onClick={() => setIsMenuOpen(false)}>
                                Services
                            </Link>
                            <Link to="/educational-library" className="text-gray-700 hover:text-primary-600 font-medium" onClick={() => setIsMenuOpen(false)}>
                                Educational Library
                            </Link>
                            <Link to="/testimonials" className="text-gray-700 hover:text-primary-600 font-medium" onClick={() => setIsMenuOpen(false)}>
                                Testimonials
                            </Link>
                            <Link to="/contact" className="text-gray-700 hover:text-primary-600 font-medium" onClick={() => setIsMenuOpen(false)}>
                                Contact Us
                            </Link>
                            <Link to="/inquiry" className="btn-primary inline-block text-center" onClick={() => setIsMenuOpen(false)}>
                                Inquiry
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;
