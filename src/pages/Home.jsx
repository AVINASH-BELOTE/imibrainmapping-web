import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ArticleCard from '../components/ArticleCard';
import TestimonialCard from '../components/TestimonialCard';
import Reveal from '../components/Reveal';
import StaggeredText from '../components/StaggeredText';
import { motion, useScroll, useTransform } from 'framer-motion';

// Import Images
import heroBg from '../assets/images/loveme.jpg'; // Using one of the slider images as hero hero
import article1 from '../assets/images/imi-post-4.png';
import article2 from '../assets/images/imi-post-3.jpg';
import article3 from '../assets/images/imi-post-2.png';
import article4 from '../assets/images/social.jpg';

const Home = () => {
    const [activeTab, setActiveTab] = useState('parents');

    const outcomes = {
        parents: 'Parents gain behavioral clarity in 3–5 sessions',
        schools: 'Schools adopt MET tools to boost faculty effectiveness',
        corporate: 'Corporates experience a shift in time-on-priority metrics'
    };

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative text-white py-32 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <motion.img
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
                        src={heroBg}
                        alt="Background"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 to-secondary-900/80"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-4xl mx-auto">
                        <Reveal width="100%">
                            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white drop-shadow-lg leading-tight">
                                Infinity C.A.R.E.
                            </h1>
                        </Reveal>
                        <Reveal width="100%" delay={0.4}>
                            <p className="text-xl md:text-2xl mb-8 text-primary-100 font-light tracking-wide">
                                Intellectually Architected Living & Lifestyle
                            </p>
                        </Reveal>
                        <Reveal width="100%" delay={0.6}>
                            <p className="text-lg md:text-xl mb-10 text-white/95 leading-relaxed">
                                At Infinity C.A.R.E., we believe true transformation emerges when Body • Mind • Soul operates
                                in harmony with Money • Energy • Time.
                            </p>
                        </Reveal>
                        <Reveal width="100%" delay={0.8}>
                            <Link to="/inquiry" className="inline-block bg-white text-primary-700 font-bold py-4 px-10 rounded-full shadow-xl hover:shadow-2xl hover:bg-gray-100 transform hover:-translate-y-1 transition-all duration-300 text-lg">
                                Schedule a FREE Overview
                            </Link>
                            <p className="mt-6 text-sm text-primary-200">No pressure or obligation. Discover what brain mapping is all about.</p>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* Brain Mapping Video Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <Reveal>
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-primary-100">
                                <div className="aspect-w-16 aspect-h-9">
                                    <iframe
                                        className="w-full h-full min-h-[315px]"
                                        src="https://www.youtube.com/embed/e0jwcHfXj2I"
                                        title="Brain Mapping Video"
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    ></iframe>
                                </div>
                            </div>
                        </Reveal>
                        <div>
                            <Reveal delay={0.4}>
                                <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary-700 to-secondary-700 bg-clip-text text-transparent mb-6">
                                    Brain Mapping
                                </h2>
                            </Reveal>
                            <Reveal delay={0.5}>
                                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                                    Your Brain Mapping begins with completing our Innate Intellect Evaluation with one of our certified technicians.
                                </p>
                            </Reveal>
                            <ul className="space-y-4">
                                {[
                                    { title: "Your 10 Innate Intellects", desc: "(showing speed & processing style)" },
                                    { title: "Your Personality Type", desc: "(with strengths and weaknesses - LIFE model)" },
                                    { title: "Your Learning Style", desc: "(Auditory, Kinesthetic or Visual)" },
                                    { title: "Brain Dominance", desc: "and more..." }
                                ].map((item, index) => (
                                    <Reveal key={index} delay={0.6 + (index * 0.1)} width="100%">
                                        <li className="flex items-start">
                                            <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold mr-3">›</span>
                                            <span className="text-gray-700 text-lg"><strong>{item.title}</strong> {item.desc}</span>
                                        </li>
                                    </Reveal>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Infinity C.A.R.E. */}
            <section className="py-24 bg-gradient-to-br from-[#2a2135] to-[#4a3a5f] text-white relative overflow-hidden">
                {/* Floating Blobs */}
                <motion.div
                    animate={{ y: [0, -30, 0], opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-[-10%] left-[-5%] w-96 h-96 bg-primary-500/20 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{ y: [0, 40, 0], x: [0, 20, 0], opacity: [0.2, 0.5, 0.2] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute bottom-[-10%] right-[-5%] w-[30rem] h-[30rem] bg-secondary-500/20 rounded-full blur-3xl"
                />

                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,_rgba(199,184,234,0.1)_0%,_transparent_50%)]"></div>
                    <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_70%,_rgba(255,215,0,0.1)_0%,_transparent_50%)]"></div>
                </div>
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <Reveal width="100%">
                        <h2 className="text-4xl font-bold mb-8 text-white">Why Infinity C.A.R.E.</h2>
                    </Reveal>
                    <Reveal width="100%" delay={0.2}>
                        <p className="text-xl leading-relaxed text-gray-100">
                            At Infinity C.A.R.E., we believe true transformation emerges when <span className="text-[#FFB6C1] font-bold">Body • Mind • Soul</span> operates
                            in harmony with <span className="text-[#D8BFD8] font-bold">Money • Energy • Time</span>. Our unique approach integrates biometric-informed evaluation
                            (via IMI Mapping), deep coaching, and evidence-focused programming to help you design a life, family, or organization that thrives.
                        </p>
                    </Reveal>
                </div>
            </section>

            {/* Service Categories */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {/* Relationship */}
                        <Reveal delay={0.2} width="100%">
                            <div className="card h-full p-6 bg-gradient-to-br from-purple-50 to-pink-50 border-t-4 border-purple-400 hover:shadow-xl transition-shadow duration-300">
                                <h3 className="text-2xl font-bold text-purple-900 mb-4">Relationship</h3>
                                <ul className="space-y-2 text-gray-700">
                                    <li>• Couples Assessment</li>
                                    <li>• Family Evolutions</li>
                                    <li>• Compatibility</li>
                                </ul>
                            </div>
                        </Reveal>

                        {/* Corporate */}
                        <Reveal delay={0.4} width="100%">
                            <div className="card h-full p-6 bg-gradient-to-br from-blue-50 to-cyan-50 border-t-4 border-blue-400 hover:shadow-xl transition-shadow duration-300">
                                <h3 className="text-2xl font-bold text-blue-900 mb-4">Corporate</h3>
                                <ul className="space-y-2 text-gray-700">
                                    <li>• Human Resources</li>
                                    <li>• Compatibility</li>
                                    <li>• Recruitment</li>
                                </ul>
                            </div>
                        </Reveal>

                        {/* Career */}
                        <Reveal delay={0.6} width="100%">
                            <div className="card h-full p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-t-4 border-green-400 hover:shadow-xl transition-shadow duration-300">
                                <h3 className="text-2xl font-bold text-green-900 mb-4">Career</h3>
                                <ul className="space-y-2 text-gray-700">
                                    <li>• Career Path Assessment</li>
                                    <li>• Innate Abilities</li>
                                    <li>• Subject Selection</li>
                                </ul>
                            </div>
                        </Reveal>

                        {/* Education */}
                        <Reveal delay={0.8} width="100%">
                            <div className="card h-full p-6 bg-gradient-to-br from-orange-50 to-yellow-50 border-t-4 border-orange-400 hover:shadow-xl transition-shadow duration-300">
                                <h3 className="text-2xl font-bold text-orange-900 mb-4">Education</h3>
                                <ul className="space-y-2 text-gray-700">
                                    <li>• Early Childhood</li>
                                    <li>• Activity Assessment</li>
                                </ul>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* What We Do - Four Core Pillars */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Reveal width="100%">
                        <div className="text-center mb-16">
                            <h2 className="section-title mb-4">What We Do</h2>
                            <p className="text-xl text-gray-600">Our Four Core Pillars</p>
                        </div>
                    </Reveal>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* Counseling */}
                        <Reveal delay={0.2} width="100%">
                            <div className="text-center group p-6 rounded-2xl hover:bg-gray-50 transition-colors duration-300">
                                <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl rotate-3 group-hover:rotate-6 flex items-center justify-center mx-auto mb-6 transition-all duration-300 shadow-lg group-hover:shadow-2xl">
                                    <svg className="w-12 h-12 text-white transform -rotate-3 group-hover:-rotate-6 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">Counseling</h3>
                                <p className="text-gray-600">Emotionally intelligent support through life's stages</p>
                            </div>
                        </Reveal>

                        {/* Assessing */}
                        <Reveal delay={0.4} width="100%">
                            <div className="text-center group p-6 rounded-2xl hover:bg-gray-50 transition-colors duration-300">
                                <div className="w-24 h-24 bg-gradient-to-br from-secondary-500 to-secondary-700 rounded-2xl -rotate-2 group-hover:-rotate-4 flex items-center justify-center mx-auto mb-6 transition-all duration-300 shadow-lg group-hover:shadow-2xl">
                                    <svg className="w-12 h-12 text-white transform rotate-2 group-hover:rotate-4 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">Assessing</h3>
                                <p className="text-gray-600">Revealing innate patterns with fingerprint-informed profiling</p>
                            </div>
                        </Reveal>

                        {/* Recruiting */}
                        <Reveal delay={0.6} width="100%">
                            <div className="text-center group p-6 rounded-2xl hover:bg-gray-50 transition-colors duration-300">
                                <div className="w-24 h-24 bg-gradient-to-br from-accent-500 to-accent-700 rounded-2xl rotate-2 group-hover:rotate-4 flex items-center justify-center mx-auto mb-6 transition-all duration-300 shadow-lg group-hover:shadow-2xl">
                                    <svg className="w-12 h-12 text-white transform -rotate-2 group-hover:-rotate-4 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">Recruiting</h3>
                                <p className="text-gray-600">Talent alignment using strength-based profiling</p>
                            </div>
                        </Reveal>

                        {/* Educating */}
                        <Reveal delay={0.8} width="100%">
                            <div className="text-center group p-6 rounded-2xl hover:bg-gray-50 transition-colors duration-300">
                                <div className="w-24 h-24 bg-gradient-to-br from-orange-500 to-orange-700 rounded-2xl -rotate-3 group-hover:-rotate-6 flex items-center justify-center mx-auto mb-6 transition-all duration-300 shadow-lg group-hover:shadow-2xl">
                                    <svg className="w-12 h-12 text-white transform rotate-3 group-hover:rotate-6 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">Educating</h3>
                                <p className="text-gray-600">Programs for children, teens, schools, and educators</p>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* Brain Mapping Articles */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Reveal width="100%">
                        <h2 className="section-title text-center mb-12">Brain Mapping Articles</h2>
                    </Reveal>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <Reveal delay={0.2} width="100%">
                            <ArticleCard
                                title="Learning Disabilities"
                                date="October 5, 2016"
                                excerpt="Many children discover challenges in learning..."
                                link="/educational-library"
                                image={article1}
                            />
                        </Reveal>
                        <Reveal delay={0.4} width="100%">
                            <ArticleCard
                                title="ADD & ADHD"
                                date="October 5, 2016"
                                excerpt="Over the last 25 years ADD / ADHD has been big business..."
                                link="/educational-library"
                                image={article2}
                            />
                        </Reveal>
                        <Reveal delay={0.6} width="100%">
                            <ArticleCard
                                title="Career Guidance"
                                date="October 5, 2016"
                                excerpt="Most job seekers are looking for their niche..."
                                link="/educational-library"
                                image={article3}
                            />
                        </Reveal>
                        <Reveal delay={0.8} width="100%">
                            <ArticleCard
                                title="Social Challenges"
                                date="October 5, 2016"
                                excerpt="There are multiple reasons why people have struggles..."
                                link="/educational-library"
                                image={article4}
                            />
                        </Reveal>
                    </div>

                    <div className="text-center mt-12">
                        <Reveal width="100%" delay={1.0}>
                            <Link to="/educational-library" className="btn-primary inline-flex">
                                View All Articles
                            </Link>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* Science & Trust */}
            <section className="py-20 bg-gradient-to-b from-white/60 to-white/90">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Reveal width="100%">
                        <h2 className="section-title text-center mb-4">Science & Trust</h2>
                        <p className="text-xl text-center text-gray-600 mb-12">
                            Every insight is grounded in research, clinical rigor, and ethical safeguards
                        </p>
                    </Reveal>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
                        <Reveal width="100%" delay={0.2}>
                            <a href="https://moneyenergytime.com/" target="_blank" rel="noopener noreferrer" className="block group">
                                <div className="h-32 flex items-center justify-center bg-white rounded-2xl border-2 border-secondary-200 shadow-lg group-hover:shadow-2xl group-hover:-translate-y-2 transition-all duration-300">
                                    <span className="text-3xl font-bold bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent group-hover:scale-110 transition-transform">
                                        MET
                                    </span>
                                </div>
                            </a>
                        </Reveal>

                        <Reveal width="100%" delay={0.4}>
                            <a href="https://gohootie.com/" target="_blank" rel="noopener noreferrer" className="block group">
                                <div className="h-32 flex items-center justify-center bg-white rounded-2xl border-2 border-secondary-200 shadow-lg group-hover:shadow-2xl group-hover:-translate-y-2 transition-all duration-300">
                                    <span className="text-3xl font-bold bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent group-hover:scale-110 transition-transform">
                                        OnMyWay
                                    </span>
                                </div>
                            </a>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Reveal width="100%">
                        <h2 className="section-title text-center mb-12">Testimonials</h2>
                    </Reveal>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <Reveal delay={0.2} width="100%">
                            <TestimonialCard
                                quote="This Is A Great Tool For Parents"
                                author="S. Claggett"
                                link="/testimonials"
                            />
                        </Reveal>
                        <Reveal delay={0.4} width="100%">
                            <TestimonialCard
                                quote="A Strength Rather Than A Weakness"
                                author="T. Stokes"
                                link="/testimonials"
                            />
                        </Reveal>
                        <Reveal delay={0.6} width="100%">
                            <TestimonialCard
                                quote="More Confident In Who I Am"
                                author="A. Aukes"
                                link="/testimonials"
                            />
                        </Reveal>
                    </div>

                    <div className="text-center mt-10">
                        <Reveal width="100%" delay={0.8}>
                            <Link to="/testimonials" className="btn-secondary">
                                Read All Testimonials
                            </Link>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* Outcomes at a Glance */}
            <section className="py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Reveal width="100%">
                        <h2 className="section-title text-center mb-12">Outcomes at a Glance</h2>
                    </Reveal>

                    <div className="flex justify-center border-b-2 border-primary-100 mb-8">
                        {['parents', 'schools', 'corporate'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-6 py-3 font-medium capitalize text-lg transition-colors duration-300 border-b-2 -mb-0.5 ${activeTab === tab
                                    ? 'text-primary-600 border-primary-600'
                                    : 'text-gray-500 border-transparent hover:text-primary-500'
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    <Reveal width="100%" key={activeTab}>
                        <div className="bg-gradient-to-br from-[#FFD4C4] to-[#E8DFF5] p-12 rounded-2xl shadow-lg text-center border-2 border-primary-100/50">
                            <p className="text-2xl text-gray-800 font-medium">
                                {outcomes[activeTab]}
                            </p>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* Ready to Start - Final CTA */}
            <section className="py-24 bg-gradient-to-br from-[#FF9B85] via-[#C7B8EA] to-[#FFD700] text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(255,255,255,0.1)_0%,_transparent_50%)] pointer-events-none"></div>
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <Reveal width="100%">
                        <h2 className="text-5xl font-bold mb-6 drop-shadow-sm">Ready to Start?</h2>
                        <p className="text-2xl mb-12 max-w-2xl mx-auto opacity-95">
                            Begin your journey towards alignment and sustainable growth
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link to="/inquiry" className="px-10 py-4 bg-white text-gray-800 font-bold rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                Start Your Mapping →
                            </Link>
                            <button className="px-10 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white/10 hover:-translate-y-1 transition-all duration-300">
                                Download MET Teaser
                            </button>
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
};

export default Home;
