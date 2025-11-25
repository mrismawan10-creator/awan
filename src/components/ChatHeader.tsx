"use client";

import { FileText, RotateCcw, ChevronDown, Menu } from "lucide-react";
import { useMethodStore } from "@/store/useMethodStore";
import { useSessionStore } from "@/store/useSessionStore";
import { useChatStore } from "@/store/useChatStore";
import { toast } from "sonner";
import { useState, useEffect, useRef } from "react";

interface ChatHeaderProps {
    onCreateSummary: () => void;
}

export default function ChatHeader({ onCreateSummary }: ChatHeaderProps) {
    const { method, setMethod } = useMethodStore();
    const { resetSession } = useSessionStore();
    const { clearMessages } = useChatStore();
    const [isMethodOpen, setIsMethodOpen] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);

    const methods = [
        { value: "journal assistant", label: "Journal Assistant" },
        { value: "feynman method", label: "Feynman Method" },
        { value: "hegelian method", label: "Hegelian Method" },
        { value: "socratic method", label: "Socratic Method" },
    ];

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsMethodOpen(false);
            }
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsMenuOpen(false);
            }
        };

        if (isMethodOpen || isMenuOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isMethodOpen, isMenuOpen]);

    const handleResetSession = () => {
        if (confirm("Are you sure you want to reset the session? All messages will be cleared.")) {
            resetSession();
            clearMessages();
            toast.success("Session reset successfully!");
            setIsMenuOpen(false);
        }
    };

    const handleCreateSummaryClick = () => {
        onCreateSummary();
        setIsMenuOpen(false);
    };

    const handleMethodSelect = (methodValue: string) => {
        setMethod(methodValue);
        setIsMethodOpen(false);
        toast.success(`Method changed to ${methods.find(m => m.value === methodValue)?.label}`);
    };

    const currentMethodLabel = methods.find(m => m.value === method)?.label || "Select Method";

    return (
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4">
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
                        <span className="text-2xl">🤖</span>
                    </div>
                    <div>
                        <h2 className="text-white font-bold text-lg">AI Mentor</h2>
                        <p className="text-blue-100 text-sm">Online </p>
                    </div>
                </div>

                {/* Chat Menu Dropdown */}
                <div className="relative" ref={menuRef}>
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg flex items-center space-x-2 transition-all"
                        title="Chat Menu"
                    >
                        <Menu className="w-4 h-4" />
                        <span className="hidden sm:inline text-sm">Menu</span>
                        <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${isMenuOpen ? "rotate-180" : ""
                                }`}
                        />
                    </button>

                    {/* Menu Dropdown */}
                    {isMenuOpen && (
                        <div className="absolute top-full right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                            <button
                                onClick={handleCreateSummaryClick}
                                className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center space-x-2"
                            >
                                <FileText className="w-4 h-4" />
                                <span>Create Summary</span>
                            </button>
                            <button
                                onClick={handleResetSession}
                                className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400 transition-colors flex items-center space-x-2"
                            >
                                <RotateCcw className="w-4 h-4" />
                                <span>Reset Session</span>
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Method Dropdown */}
            <div className="flex items-center space-x-2">
                <span className="text-white text-sm font-medium whitespace-nowrap">Method:</span>
                <div className="relative flex-1" ref={dropdownRef}>
                    <button
                        onClick={() => setIsMethodOpen(!isMethodOpen)}
                        className="w-full sm:w-auto min-w-[200px] px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg flex items-center justify-between space-x-2 transition-all"
                    >
                        <span className="text-sm font-medium">{currentMethodLabel}</span>
                        <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${isMethodOpen ? "rotate-180" : ""
                                }`}
                        />
                    </button>

                    {/* Dropdown Menu */}
                    {isMethodOpen && (
                        <div className="absolute top-full left-0 mt-2 w-full bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                            {methods.map((m) => (
                                <button
                                    key={m.value}
                                    onClick={() => handleMethodSelect(m.value)}
                                    className={`w-full text-left px-4 py-2 text-sm transition-colors ${method === m.value
                                        ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-semibold"
                                        : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                                        }`}
                                >
                                    {m.label}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
