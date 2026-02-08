import React from 'react';
import ArticleCard from '../components/ArticleCard';

const EducationalLibrary = () => {
    const articles = [
        {
            title: "Science & Research",
            excerpt: "Explore the scientific foundation behind brain mapping and innate intelligence assessment...",
            date: "Research Articles",
        },
        {
            title: "ADHD",
            excerpt: "Over the last 25 years ADD / ADHD has been big business. Understanding the real causes...",
            date: "October 5, 2016",
        },
        {
            title: "Relationship Issues",
            excerpt: "Discover how brain mapping can help improve relationship dynamics and compatibility...",
            date: "Relationship Insights",
        },
        {
            title: "Learning Disabilities",
            excerpt: "Many children discover challenges in learning. Brain mapping reveals innate learning styles...",
            date: "October 5, 2016",
        },
        {
            title: "Social Challenges",
            excerpt: "There are multiple reasons why people have struggles with social interactions...",
            date: "October 5, 2016",
        },
        {
            title: "Education Differentiation",
            excerpt: "Understanding different learning styles and how to optimize educational approaches...",
            date: "Educational Resources",
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-orange-600 to-amber-600 text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-5xl font-bold mb-4">Educational Library</h1>
                    <p className="text-xl text-orange-100">
                        Insights, research, and resources on brain mapping and human potential
                    </p>
                </div>
            </section>

            {/* Articles Grid */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-12">
                        <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto">
                            Explore our comprehensive library of articles covering brain mapping, learning styles,
                            developmental challenges, and evidence-based interventions.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {articles.map((article, index) => (
                            <ArticleCard
                                key={index}
                                title={article.title}
                                date={article.date}
                                excerpt={article.excerpt}
                                link="/educational-library"
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-gradient-to-br from-primary-600 to-secondary-600 text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-bold mb-4">Want to Learn More?</h2>
                    <p className="text-xl text-primary-100 mb-8">
                        Schedule a free overview to discover how brain mapping can benefit you or your organization
                    </p>
                    <a href="/inquiry" className="inline-block bg-white text-primary-700 font-bold py-4 px-8 rounded-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 text-lg">
                        Contact Us Today
                    </a>
                </div>
            </section>
        </div>
    );
};

export default EducationalLibrary;
