"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-200">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2">
                        <div className="w-10 h-10 gradient-primary rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-xl">TC</span>
                        </div>
                        <span className="text-xl font-bold text-gray-900">
                            Traders <span className="text-gradient">Cashback</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-12">
                        <Link
                            href="/"
                            className="text-gray-700 hover:text-primary transition-colors font-medium"
                        >
                            Home
                        </Link>
                        <Link
                            href="/brokers"
                            className="text-gray-700 hover:text-primary transition-colors font-medium"
                        >
                            Brokers
                        </Link>
                        <Link
                            href="/calculator"
                            className="text-gray-700 hover:text-primary transition-colors font-medium"
                        >
                            Calculator
                        </Link>
                        <Link
                            href="/about"
                            className="text-gray-700 hover:text-primary transition-colors font-medium"
                        >
                            About
                        </Link>
                        <Link
                            href="/contact"
                            className="text-gray-700 hover:text-primary transition-colors font-medium"
                        >
                            Contact
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 rounded-lg hover:bg-background-secondary"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            {mobileMenuOpen ? (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            ) : (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden py-4 border-t border-border animate-fade-in">
                        <div className="flex flex-col space-y-4">
                            <Link
                                href="/"
                                className="text-gray-700 hover:text-primary transition-colors font-medium"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Home
                            </Link>
                            <Link
                                href="/brokers"
                                className="text-gray-700 hover:text-primary transition-colors font-medium"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Brokers
                            </Link>
                            <Link
                                href="/calculator"
                                className="text-gray-700 hover:text-primary transition-colors font-medium"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Calculator
                            </Link>
                            <Link
                                href="/about"
                                className="text-gray-700 hover:text-primary transition-colors font-medium"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                About
                            </Link>
                            <Link
                                href="/contact"
                                className="text-gray-700 hover:text-primary transition-colors font-medium"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Contact
                            </Link>
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
}
