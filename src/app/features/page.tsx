"use client";

export default function Features() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 pt-24 px-4">
            <div className="container mx-auto max-w-6xl">
                <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold bg-gradient-to-r from-blue-600 via-blue-500 to-purple-600 bg-clip-text text-transparent mb-8 text-center">
                    Amazing Features
                </h1>

                <p className="text-lg text-gray-600 dark:text-gray-300 text-center mb-12 max-w-3xl mx-auto">
                    Explore the powerful features that make our platform stand out
                </p>

                <div className="space-y-12">
                    {/* Feature 1 */}
                    <div className="flex flex-col md:flex-row items-center gap-8 bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700">
                        <div className="flex-1">
                            <div className="inline-block px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-sm font-semibold mb-4">
                                Feature 01
                            </div>
                            <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                                Real-time Collaboration
                            </h2>
                            <p className="text-gray-600 dark:text-gray-300 text-lg">
                                Work together seamlessly with your team in real-time. Share ideas, edit documents, and collaborate effortlessly from anywhere in the world.
                            </p>
                        </div>
                        <div className="w-full md:w-64 h-48 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                            <span className="text-6xl">👥</span>
                        </div>
                    </div>

                    {/* Feature 2 */}
                    <div className="flex flex-col md:flex-row-reverse items-center gap-8 bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700">
                        <div className="flex-1">
                            <div className="inline-block px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full text-sm font-semibold mb-4">
                                Feature 02
                            </div>
                            <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                                AI-Powered Insights
                            </h2>
                            <p className="text-gray-600 dark:text-gray-300 text-lg">
                                Leverage artificial intelligence to gain valuable insights from your data. Make smarter decisions with predictive analytics and automation.
                            </p>
                        </div>
                        <div className="w-full md:w-64 h-48 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                            <span className="text-6xl">🤖</span>
                        </div>
                    </div>

                    {/* Feature 3 */}
                    <div className="flex flex-col md:flex-row items-center gap-8 bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700">
                        <div className="flex-1">
                            <div className="inline-block px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full text-sm font-semibold mb-4">
                                Feature 03
                            </div>
                            <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                                Advanced Security
                            </h2>
                            <p className="text-gray-600 dark:text-gray-300 text-lg">
                                Your data is protected with enterprise-level security. End-to-end encryption, multi-factor authentication, and regular security audits.
                            </p>
                        </div>
                        <div className="w-full md:w-64 h-48 bg-gradient-to-br from-green-500 to-teal-600 rounded-xl flex items-center justify-center">
                            <span className="text-6xl">🛡️</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
