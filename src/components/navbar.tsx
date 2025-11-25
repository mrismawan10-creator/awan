"use client";

import Link from "next/link";
import { SignInButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";

export default function Navbar() {
    const pathname = usePathname();
    const [isServicesOpen, setIsServicesOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Features", href: "/features" },
    ];

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsServicesOpen(false);
            }
        };

        if (isServicesOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isServicesOpen]);

    const toggleDropdown = () => {
        setIsServicesOpen(!isServicesOpen);
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo/Brand */}
                    <Link href="/" className="flex items-center space-x-2">
                        <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                            Lets Try
                        </span>
                    </Link>

                    {/* Right Side: Navigation Links, Theme Toggle & Auth */}
                    <div className="flex items-center space-x-6 sm:space-x-8">
                        {/* Navigation Links */}
                        <div className="flex items-center space-x-6 sm:space-x-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`text-xs sm:text-sm font-semibold transition-colors hover:text-blue-600 dark:hover:text-blue-400 ${pathname === link.href
                                            ? "text-blue-600 dark:text-blue-400"
                                            : "text-gray-700 dark:text-gray-300"
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}

                            {/* Services Dropdown */}
                            <div className="relative" ref={dropdownRef}>
                                <button
                                    onClick={toggleDropdown}
                                    className={`flex items-center space-x-1 text-xs sm:text-sm font-semibold transition-colors hover:text-blue-600 dark:hover:text-blue-400 ${pathname === "/services" || pathname === "/chat"
                                            ? "text-blue-600 dark:text-blue-400"
                                            : "text-gray-700 dark:text-gray-300"
                                        }`}
                                >
                                    <span>Services</span>
                                    <ChevronDown
                                        className={`w-4 h-4 transition-transform duration-200 ${isServicesOpen ? "rotate-180" : ""
                                            }`}
                                    />
                                </button>

                                {/* Dropdown Menu */}
                                {isServicesOpen && (
                                    <div className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                                        <Link
                                            href="/services"
                                            onClick={() => setIsServicesOpen(false)}
                                            className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                                        >
                                            Overview
                                        </Link>
                                        <Link
                                            href="/chat"
                                            onClick={() => setIsServicesOpen(false)}
                                            className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                                        >
                                            Chat
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Theme Toggle */}
                        <ThemeToggle />

                        {/* Auth */}
                        <SignedOut>
                            <SignInButton>
                                <Button size="sm" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-xs sm:text-sm">
                                    Login
                                </Button>
                            </SignInButton>
                        </SignedOut>

                        <SignedIn>
                            <UserButton
                                appearance={{
                                    elements: {
                                        avatarBox: "w-8 h-8 sm:w-9 sm:h-9"
                                    }
                                }}
                            />
                        </SignedIn>
                    </div>
                </div>
            </div>
        </nav>
    );
}
