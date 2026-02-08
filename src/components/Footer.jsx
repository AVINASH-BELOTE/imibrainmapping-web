import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/images/imi-logo.png';

const Footer = () => {
    return (
        <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Services Column */}
                    <div>
                        <div className="mb-6">
                            <img src={logo} alt="Infinity C.A.R.E." className="h-16 w-auto bg-white/90 p-2 rounded-lg" />
                        </div>
                        <h3 className="text-xl font-bold mb-4 text-primary-400">Services</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/" className="text-gray-300 hover:text-primary-400 transition-colors">
                                    IMI Mapping
                                </Link>
                            </li>
                            <li>
                                <Link to="/" className="text-gray-300 hover:text-primary-400 transition-colors">
                                    MET Framework
                                </Link>
                            </li>
                            <li>
                                <Link to="/" className="text-gray-300 hover:text-primary-400 transition-colors">
                                    Counseling
                                </Link>
                            </li>
                            <li>
                                <Link to="/" className="text-gray-300 hover:text-primary-400 transition-colors">
                                    Programs
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div>
                        <h3 className="text-xl font-bold mb-4 text-primary-400">Contact</h3>
                        <div className="space-y-3">
                            <p className="text-gray-300">
                                Rahimtoola House 2nd Floor<br />
                                7 Homji Street Horniman Circle<br />
                                Fort Mumbai 400001 INDIA
                            </p>
                            <p className="text-gray-300">
                                <span className="font-semibold">Phone:</span>{' '}
                                <a href="tel:+919664474477" className="hover:text-primary-400 transition-colors">
                                    +91 9664474477
                                </a>
                            </p>
                            <p className="text-gray-300">
                                <span className="font-semibold">Email:</span>{' '}
                                <a href="mailto:care@imimapping.com" className="hover:text-primary-400 transition-colors">
                                    care@imimapping.com
                                </a>
                            </p>
                            <p className="text-gray-300 text-sm italic">
                                Brain Mapping Specialist<br />
                                Corp HR | Education | Relationship
                            </p>
                        </div>
                    </div>

                    {/* Company Column */}
                    <div>
                        <h3 className="text-xl font-bold mb-4 text-primary-400">Company</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/about-imi" className="text-gray-300 hover:text-primary-400 transition-colors">
                                    About IMI
                                </Link>
                            </li>
                            <li>
                                <Link to="/services" className="text-gray-300 hover:text-primary-400 transition-colors">
                                    IMI Services
                                </Link>
                            </li>
                            <li>
                                <Link to="/educational-library" className="text-gray-300 hover:text-primary-400 transition-colors">
                                    Educational Library
                                </Link>
                            </li>
                            <li>
                                <Link to="/testimonials" className="text-gray-300 hover:text-primary-400 transition-colors">
                                    Testimonials
                                </Link>
                            </li>
                            <li>
                                <Link to="/contact" className="text-gray-300 hover:text-primary-400 transition-colors">
                                    Contact Us
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-8 pt-8 border-t border-gray-700 text-center">
                    <p className="text-gray-400 text-sm">
                        © 2025 Infinity C.A.R.E. All Rights Reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
