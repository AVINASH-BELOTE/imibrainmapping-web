import React from 'react';
import TestimonialCard from '../components/TestimonialCard';

const Testimonials = () => {
    const testimonials = [
        {
            quote: "This Is A Great Tool For Parents",
            author: "S. Claggett",
            fullText: "Brain mapping has given us incredible insights into our child's learning style and personality. It's been a game-changer for our family.",
        },
        {
            quote: "A Strength Rather Than A Weakness",
            author: "T. Stokes",
            fullText: "What we thought was a weakness turned out to be my son's greatest strength. The brain mapping revealed his unique processing style.",
        },
        {
            quote: "More Confident In Who I Am",
            author: "A. Aukes",
            fullText: "Understanding my innate intelligence patterns has made me so much more confident in my abilities and career choices.",
        },
        {
            quote: "I Wish I Knew This Stuff When I Was In School",
            author: "S. Bull",
            fullText: "The insights from brain mapping would have saved me years of struggle. Now I understand why I learn the way I do.",
        },
        {
            quote: "My Visual Has Come Alive!",
            author: "Scott V. Black",
            fullText: "Discovering I'm a visual learner explained everything. Now I use strategies that work with my brain, not against it.",
        },
        {
            quote: "It's Not ADHD, I'm A Kinesthetic Learner",
            author: "J. Pisanic",
            fullText: "For years I was labeled ADHD. Brain mapping showed I'm simply a kinesthetic learner who needs to move to learn.",
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-pink-600 to-purple-600 text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-5xl font-bold mb-4">Testimonials</h1>
                    <p className="text-xl text-pink-100">
                        Real stories from real people who've experienced the power of brain mapping
                    </p>
                </div>
            </section>

            {/* Testimonials Grid */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-12 text-center">
                        <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                            Discover how brain mapping has transformed lives, relationships, careers, and education.
                            These testimonials represent just a few of the many success stories.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <div key={index} className="card p-8">
                                <svg className="w-10 h-10 text-primary-300 mb-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                                </svg>
                                <p className="text-gray-700 text-lg italic mb-4">"{testimonial.quote}"</p>
                                <p className="text-gray-900 font-semibold mb-3">— {testimonial.author}</p>
                                <p className="text-gray-600 text-sm">{testimonial.fullText}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-gradient-to-br from-secondary-600 to-primary-600 text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-bold mb-4">Ready to Write Your Own Success Story?</h2>
                    <p className="text-xl text-primary-100 mb-8">
                        Join thousands who have discovered their innate potential through brain mapping
                    </p>
                    <a href="/inquiry" className="inline-block bg-white text-primary-700 font-bold py-4 px-8 rounded-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 text-lg">
                        Get Started Today
                    </a>
                </div>
            </section>
        </div>
    );
};

export default Testimonials;
