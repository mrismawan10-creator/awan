"use client";

import { useRouter } from "next/navigation";

export default function Services() {
    const router = useRouter();

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 pt-24 px-4 flex items-center justify-center">
            <div className="container mx-auto max-w-5xl">
                <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold bg-gradient-to-r from-blue-600 via-blue-500 to-purple-600 bg-clip-text text-transparent mb-12 text-center">
                    Our Service
                </h1>

                {/* Single Service Container */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 sm:p-12 shadow-2xl border border-gray-200 dark:border-gray-700 hover:shadow-3xl transition-all duration-300">
                    {/* Icon and Title */}
                    <div className="flex flex-col items-center mb-8">
                        <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                            <span className="text-5xl">🤖</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white text-center mb-4">
                            Customer Service with AI
                        </h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>
                    </div>

                    {/* Description */}
                    <div className="space-y-6 text-gray-700 dark:text-gray-300">
                        <p className="text-lg sm:text-xl leading-relaxed text-center">
                            Transform your customer support experience with our cutting-edge AI-powered customer service solution.
                            We combine advanced artificial intelligence with human-like understanding to deliver exceptional support 24/7.
                        </p>

                        {/* Features List */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                            <div className="flex items-start space-x-4">
                                <div className="flex-shrink-0 w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                                    <span className="text-blue-600 dark:text-blue-400 text-xl">✓</span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 dark:text-white mb-1">24/7 Availability</h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        Always available to assist your customers, any time of day or night
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="flex-shrink-0 w-8 h-8 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                                    <span className="text-purple-600 dark:text-purple-400 text-xl">✓</span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 dark:text-white mb-1">Instant Responses</h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        Provide immediate answers to customer inquiries without any wait time
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="flex-shrink-0 w-8 h-8 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
                                    <span className="text-indigo-600 dark:text-indigo-400 text-xl">✓</span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 dark:text-white mb-1">Multi-Language Support</h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        Communicate with customers in their preferred language seamlessly
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="flex-shrink-0 w-8 h-8 bg-pink-100 dark:bg-pink-900/30 rounded-lg flex items-center justify-center">
                                    <span className="text-pink-600 dark:text-pink-400 text-xl">✓</span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 dark:text-white mb-1">Smart Learning</h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        AI continuously learns and improves from every interaction
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* CTA Section */}
                        <div className="mt-10 pt-8 border-t border-gray-200 dark:border-gray-700 text-center">
                            <p className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                                Ready to revolutionize your customer service?
                            </p>
                            <button
                                onClick={() => router.push('/chat')}
                                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                            >
                                Get Started
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
