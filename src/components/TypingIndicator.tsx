"use client";

export default function TypingIndicator() {
    return (
        <div className="flex items-center space-x-2 px-4 py-3 bg-white dark:bg-gray-800 rounded-2xl rounded-bl-none shadow-md border border-gray-200 dark:border-gray-700 w-fit">
            <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
            <span className="text-xs text-gray-500 dark:text-gray-400">AI sedang mengetik...</span>
        </div>
    );
}
