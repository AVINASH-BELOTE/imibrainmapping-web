import React from 'react';

const AboutIMI = () => {
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-5xl font-bold mb-4">About IMI</h1>
                    <p className="text-xl text-primary-100">Innate Mapping Institute</p>
                </div>
            </section>

            {/* Content */}
            <section className="py-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">Vision & Commitment</h2>
                        <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                            At IMI (Innate Mapping Institute), we are dedicated to unlocking human potential through
                            scientific understanding of innate intelligence. Our mission is to empower individuals,
                            families, and organizations with the insights they need to thrive.
                        </p>

                        <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">Our Global Commitment</h2>
                        <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                            We are committed to making brain mapping accessible worldwide, helping people discover
                            their unique strengths and potential. Through our certified technicians and evidence-based
                            approach, we serve communities across the globe.
                        </p>

                        <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">
                            From Science to Solutions – Unlocking Innate Human Potential
                        </h2>
                        <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                            Our approach combines cutting-edge neuroscience with fingerprint-informed profiling to
                            reveal innate patterns of intelligence, learning styles, and personality traits. This
                            scientific foundation allows us to provide actionable insights that lead to real-world solutions.
                        </p>

                        {/* Philosophy */}
                        <div className="mt-16">
                            <h2 className="text-3xl font-bold text-gray-900 mb-8">Our Philosophy</h2>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="bg-gradient-to-br from-primary-50 to-primary-100 p-6 rounded-xl">
                                    <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mb-4">
                                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">Research-Driven</h3>
                                    <p className="text-gray-700">
                                        Every method we use is backed by rigorous scientific research and clinical validation.
                                    </p>
                                </div>

                                <div className="bg-gradient-to-br from-secondary-50 to-secondary-100 p-6 rounded-xl">
                                    <div className="w-16 h-16 bg-secondary-600 rounded-full flex items-center justify-center mb-4">
                                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                                        </svg>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">Objective Evaluation</h3>
                                    <p className="text-gray-700">
                                        Our assessments provide unbiased, data-driven insights into individual capabilities.
                                    </p>
                                </div>

                                <div className="bg-gradient-to-br from-accent-50 to-accent-100 p-6 rounded-xl">
                                    <div className="w-16 h-16 bg-accent-600 rounded-full flex items-center justify-center mb-4">
                                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">Global Reach</h3>
                                    <p className="text-gray-700">
                                        Serving communities worldwide with consistent quality and ethical standards.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Journey */}
                        <div className="mt-16">
                            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Journey</h2>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                IMI has evolved from a vision to help individuals understand themselves better into a
                                comprehensive system that serves education, corporate, relationship, and career needs.
                                Our journey continues as we expand our reach and refine our methodologies to serve
                                humanity better.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutIMI;
