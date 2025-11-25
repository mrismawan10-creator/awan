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

                // Extract audio URL from various possible fields
                audioUrl = responseData.url || responseData.audio_url || responseData.audioUrl || responseData.output || "";

                // If output/message/text is a URL, use it as audio URL
                const possibleUrl = responseData.output || responseData.message || responseData.text || "";
                if (possibleUrl && (possibleUrl.startsWith('http://') || possibleUrl.startsWith('https://'))) {
                    audioUrl = possibleUrl;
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

                    {/* TTS Button for AI messages without voice */}
                    {message.sender === "agent" && !message.voiceUrl && (
                        <button
                            onClick={handleTextToSpeech}
                            disabled={isLoadingAudio}
                            className="ml-2 p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors disabled:opacity-50"
                            title="Convert to voice note"
                        >
                            <Volume2 className={`w-4 h-4 ${isLoadingAudio ? 'animate-pulse' : ''}`} />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
