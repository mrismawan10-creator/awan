"use client";

import { useChatStore } from "@/store/useChatStore";
import { useMethodStore } from "@/store/useMethodStore";
import { useSessionStore } from "@/store/useSessionStore";
import ChatHeader from "@/components/ChatHeader";
import ChatWindow from "@/components/ChatWindow";
import ChatInput from "@/components/ChatInput";
import { toast } from "sonner";

const CHAT_URL = process.env.NEXT_PUBLIC_WEBHOOK_URL || "https://n8n-ihbhyal9odxn.budi.sumopod.my.id/webhook/AI-Mentor";
const SUMMARY_URL = process.env.NEXT_PUBLIC_SUMMARY_URL || "https://n8n-ihbhyal9odxn.budi.sumopod.my.id/webhook/summary";

export default function Chat() {
    const { addMessage, setTyping, isTyping } = useChatStore();
    const { method } = useMethodStore();
    const { userId } = useSessionStore();

    const handleSendMessage = async (userMessage: string) => {
        // Add user message
        const userMsg = {
            id: crypto.randomUUID(),
            sender: "user" as const,
            text: userMessage,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        addMessage(userMsg);

        // Show typing indicator
        setTyping(true);

        try {
            const response = await fetch(CHAT_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    message: userMessage,
                    user_id: userId,
                    method: method,
                }),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            // Parse response with fallback
            const res = await response.text();
            let reply = res;

            try {
                const data = JSON.parse(res);
                // Handle different response formats
                if (Array.isArray(data)) {
                    // If it's an array, get the first item
                    const firstItem = data[0];
                    reply = firstItem?.output || firstItem?.message || firstItem?.text || firstItem?.reply || firstItem?.response || res;
                } else {
                    // If it's an object, check for 'output' field first, then other common fields
                    reply = data.output || data.message || data.text || data.reply || data.response || res;
                }
            } catch {
                // If JSON parsing fails, use the raw text
                reply = res;
            }

            // Clean up the reply (remove extra quotes if present)
            if (typeof reply === 'string') {
                reply = reply.trim();
            }

            // Add AI response
            const aiMsg = {
                id: crypto.randomUUID(),
                sender: "agent" as const,
                text: reply,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            };
            addMessage(aiMsg);

        } catch (error) {
            console.error("Chat error:", error);
            toast.error("Koneksi gagal, coba lagi.");

            // Add error message
            const errorMsg = {
                id: crypto.randomUUID(),
                sender: "agent" as const,
                text: "Maaf, terjadi kesalahan. Silakan coba lagi.",
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            };
            addMessage(errorMsg);
        } finally {
            setTyping(false);
        }
    };

    const handleCreateSummary = async () => {
        toast.info("Creating summary...");

        try {
            const response = await fetch(SUMMARY_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    user_id: userId,
                    method: method,
                }),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            const message = data.message || data.text || "Summary created successfully!";

            toast.success(message);

            // Add summary notification to chat
            const summaryMsg = {
                id: crypto.randomUUID(),
                sender: "agent" as const,
                text: message,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            };
            addMessage(summaryMsg);

        } catch (error) {
            console.error("Summary error:", error);
            toast.error("Failed to create summary. Please try again.");
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 pt-20 px-4">
            <div className="container mx-auto max-w-4xl h-[calc(100vh-6rem)]">
                {/* Chat Container */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl h-full flex flex-col overflow-hidden border border-gray-200 dark:border-gray-700">

                    {/* Chat Header */}
                    <ChatHeader onCreateSummary={handleCreateSummary} />

                    {/* Messages Area */}
                    <ChatWindow />

                    {/* Input Area */}
                    <ChatInput onSend={handleSendMessage} disabled={isTyping} />
                </div>
            </div>
        </div>
    );
}
