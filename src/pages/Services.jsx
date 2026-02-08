import React from 'react';

const Services = () => {
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-accent-600 to-primary-600 text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-5xl font-bold mb-4">Our Services</h1>
                    <p className="text-xl text-primary-100">Comprehensive solutions for personal and professional growth</p>
                </div>
            </section>

            {/* Services Overview */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-12">
                        <h2 className="text-4xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent mb-8">
                            Services Overview
                        </h2>
                        <p className="text-lg text-gray-700 leading-relaxed">
                            We offer a comprehensive suite of services designed to unlock human potential through
                            scientific assessment, personalized coaching, and evidence-based interventions. Our
                            integrated approach addresses the complete spectrum of human development.
                        </p>
                    </div>

                    {/* C.A.R.E. Services */}
                    <div className="mb-16">
                        <h2 className="text-4xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent mb-8 text-center">
                            C.A.R.E. Services
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Counseling */}
                            <div className="card p-8 bg-gradient-to-br from-purple-50 to-pink-50">
                                <div className="flex items-center mb-4">
                                    <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center mr-4">
                                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                        </svg>
                                    </div>
                                    <h3 className="text-2xl font-bold text-gray-900">Counseling</h3>
                                </div>
                                <p className="text-gray-700 mb-4">
                                    Emotionally intelligent support through life's stages
                                </p>
                                <ul className="space-y-2 text-gray-600">
                                    <li>• Individual counseling sessions</li>
                                    <li>• Family therapy</li>
                                    <li>• Relationship guidance</li>
                                    <li>• Life transitions support</li>
                                </ul>
                            </div>

                            {/* Assessing */}
                            <div className="card p-8 bg-gradient-to-br from-blue-50 to-cyan-50">
                                <div className="flex items-center mb-4">
                                    <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full flex items-center justify-center mr-4">
                                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                                        </svg>
                                    </div>
                                    <h3 className="text-2xl font-bold text-gray-900">Assessing</h3>
                                </div>
                                <p className="text-gray-700 mb-4">
                                    Revealing innate patterns with fingerprint-informed profiling
                                </p>
                                <ul className="space-y-2 text-gray-600">
                                    <li>• Brain mapping assessments</li>
                                    <li>• Personality profiling (LIFE model)</li>
                                    <li>• Learning style evaluation</li>
                                    <li>• Innate intelligence mapping</li>
                                </ul>
                            </div>

                            {/* Recruiting */}
                            <div className="card p-8 bg-gradient-to-br from-green-50 to-emerald-50">
                                <div className="flex items-center mb-4">
                                    <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-emerald-600 rounded-full flex items-center justify-center mr-4">
                                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <h3 className="text-2xl font-bold text-gray-900">Recruiting</h3>
                                </div>
                                <p className="text-gray-700 mb-4">
                                    Talent alignment using strength-based profiling
                                </p>
                                <ul className="space-y-2 text-gray-600">
                                    <li>• Corporate talent assessment</li>
                                    <li>• Team compatibility analysis</li>
                                    <li>• Role-fit evaluation</li>
                                    <li>• Leadership profiling</li>
                                </ul>
                            </div>

                            {/* Educating */}
                            <div className="card p-8 bg-gradient-to-br from-orange-50 to-yellow-50">
                                <div className="flex items-center mb-4">
                                    <div className="w-16 h-16 bg-gradient-to-br from-orange-600 to-yellow-600 rounded-full flex items-center justify-center mr-4">
                                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                        </svg>
                                    </div>
                                    <h3 className="text-2xl font-bold text-gray-900">Educating</h3>
                                </div>
                                <p className="text-gray-700 mb-4">
                                    Programs for children, teens, schools, and educators
                                </p>
                                <ul className="space-y-2 text-gray-600">
                                    <li>• Early childhood development</li>
                                    <li>• School programs</li>
                                    <li>• Educator training</li>
                                    <li>• Parent workshops</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* IIDI Section */}
                    <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
                        <h2 className="text-4xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent mb-6">
                            IIDI (Interactive Intervention & Developmental Integration)
                        </h2>
                        <p className="text-lg text-gray-700 leading-relaxed mb-6">
                            Our Interactive Intervention & Developmental Integration program provides comprehensive
                            support for individuals requiring specialized attention. This service integrates assessment
                            results with personalized intervention strategies to promote optimal development and growth.
                        </p>
                        <ul className="space-y-3 text-gray-700">
                            <li className="flex items-start">
                                <svg className="w-6 h-6 text-accent-500 mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                <span>Customized intervention plans based on assessment results</span>
                            </li>
                            <li className="flex items-start">
                                <svg className="w-6 h-6 text-accent-500 mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                <span>Ongoing progress monitoring and adjustment</span>
                            </li>
                            <li className="flex items-start">
                                <svg className="w-6 h-6 text-accent-500 mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                <span>Integration with family and educational environments</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;
