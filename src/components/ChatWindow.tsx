"use client";

import { useEffect, useRef } from "react";
import { useChatStore } from "@/store/useChatStore";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";

export default function ChatWindow() {
    const { messages, isTyping } = useChatStore();
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    return (
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50 dark:bg-gray-900/50">
            {messages.length === 0 && (
                <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                        <div className="text-6xl mb-4">🤖</div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                            Welcome to AI Mentor
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            Start a conversation by typing a message below
                        </p>
                    </div>
                </div>
            )}

            {messages.map((message) => (
                <MessageBubble key={message.id} message={message} />
            ))}

            {isTyping && <TypingIndicator />}

            <div ref={messagesEndRef} />
        </div>
    );
}
