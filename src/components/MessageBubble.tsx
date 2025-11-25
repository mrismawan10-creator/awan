"use client";

import { useState } from "react";
import { Volume2 } from "lucide-react";
import { Message, useChatStore } from "@/store/useChatStore";
import { useSessionStore } from "@/store/useSessionStore";
import { toast } from "sonner";

interface MessageBubbleProps {
    message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
    const { userId } = useSessionStore();
    const { addMessage } = useChatStore();
    const [isLoadingAudio, setIsLoadingAudio] = useState(false);

    const handleTextToSpeech = async () => {
        setIsLoadingAudio(true);
        toast.info("Generating voice note...");

        try {
            // Check if TTS URL is configured
            const ttsUrl = process.env.NEXT_PUBLIC_TTS_URL;
            if (!ttsUrl) {
                throw new Error("TTS URL not configured. Please add NEXT_PUBLIC_TTS_URL to your .env.local file");
            }

            const response = await fetch(ttsUrl, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    user_id: userId,
                    message: message.text,
                }),
            });

            // Log response status for debugging
            console.log("TTS Response Status:", response.status);

            if (!response.ok) {
                const errorText = await response.text();
                console.error("TTS Error Response:", errorText);
                throw new Error(`TTS webhook returned ${response.status}: ${errorText}`);
            }

            // Parse response
            const res = await response.text();
            console.log("TTS Response:", res);

            let audioUrl = "";
            let responseData: any = null;

            try {
                responseData = JSON.parse(res);
                console.log("TTS Parsed Data:", responseData);

                // Handle array response format: [{"url": "...", "path": "..."}]
                if (Array.isArray(responseData) && responseData.length > 0) {
                    const firstItem = responseData[0];
                    audioUrl = firstItem.url || firstItem.audio_url || firstItem.audioUrl || "";
                }
                // Handle object response format: {"url": "...", "output": "..."}
                else if (typeof responseData === 'object') {
                    audioUrl = responseData.url || responseData.audio_url || responseData.audioUrl || responseData.output || "";

                    // If output/message/text is a URL, use it as audio URL
                    const possibleUrl = responseData.output || responseData.message || responseData.text || "";
                    if (possibleUrl && (possibleUrl.startsWith('http://') || possibleUrl.startsWith('https://'))) {
                        audioUrl = possibleUrl;
                    }
                }
            } catch {
                // If JSON parsing fails, check if response is a URL
                const trimmedRes = res.trim();
                if (trimmedRes.startsWith('http://') || trimmedRes.startsWith('https://')) {
                    audioUrl = trimmedRes;
                }
            }

            // Validate audio URL
            if (!audioUrl || (!audioUrl.startsWith('http://') && !audioUrl.startsWith('https://'))) {
                console.error("Invalid or missing audio URL in response:", res);
                throw new Error("Gagal membuat voice note. Webhook tidak mengembalikan URL audio yang valid.");
            }

            // Create new message bubble with audio
            const audioMsg = {
                id: crypto.randomUUID(),
                sender: "agent" as const,
                text: "🔊 Voice Note",
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                voiceUrl: audioUrl,
            };

            addMessage(audioMsg);
            toast.success("Voice note generated!");

        } catch (error) {
            console.error("TTS Error:", error);
            const errorMessage = error instanceof Error ? error.message : "Gagal membuat voice note";
            toast.error(errorMessage);
        } finally {
            setIsLoadingAudio(false);
        }
    };

    return (
        <div className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
            <div
                className={`max-w-[70%] rounded-2xl px-4 py-3 shadow-md ${message.sender === "user"
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-br-none"
                    : "bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-bl-none border border-gray-200 dark:border-gray-700"
                    }`}
            >
                <p className="text-sm sm:text-base whitespace-pre-wrap break-words">{message.text}</p>

                {/* Audio Player if available */}
                {message.voiceUrl && (
                    <audio controls className="mt-2 w-full" src={message.voiceUrl}>
                        Your browser does not support the audio element.
                    </audio>
                )}

                <div className="flex items-center justify-between mt-2">
                    <p
                        className={`text-xs ${message.sender === "user"
                            ? "text-blue-100"
                            : "text-gray-500 dark:text-gray-400"
                            }`}
                    >
                        {message.timestamp}
                    </p>

                    {/* Action Buttons */}
                    <div className="flex items-center">
                        {/* Copy Button */}
                        <button
                            onClick={() => {
                                navigator.clipboard.writeText(message.text);
                                toast.success("Copied to clipboard!");
                            }}
                            className={`ml-2 p-1 rounded-full transition-colors ${message.sender === "user"
                                ? "hover:bg-white/20 text-blue-100"
                                : "hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400"
                                }`}
                            title="Copy text"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="w-4 h-4"
                            >
                                <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                                <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                            </svg>
                        </button>

                        {/* TTS Button for messages without voice */}
                        {!message.voiceUrl && (
                            <button
                                onClick={handleTextToSpeech}
                                disabled={isLoadingAudio}
                                className={`ml-1 p-1 rounded-full transition-colors disabled:opacity-50 ${message.sender === "user"
                                    ? "hover:bg-white/20 text-blue-100"
                                    : "hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400"
                                    }`}
                                title="Convert to voice note"
                            >
                                <Volume2 className={`w-4 h-4 ${isLoadingAudio ? 'animate-pulse' : ''}`} />
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
