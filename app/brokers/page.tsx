"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { brokers } from "@/lib/data/brokers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function BrokersPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedRegulation, setSelectedRegulation] = useState("all");
    const [selectedPlatform, setSelectedPlatform] = useState("all");
    const [minRating, setMinRating] = useState(0);
    const [sortBy, setSortBy] = useState("rating");

    // Get unique regulations and platforms
    const allRegulations = useMemo(() => {
        const regs = new Set<string>();
        brokers.forEach(broker => broker.regulation.forEach(reg => regs.add(reg)));
        return Array.from(regs).sort();
    }, []);

    const allPlatforms = useMemo(() => {
        const platforms = new Set<string>();
        brokers.forEach(broker => broker.tradingPlatforms.forEach(platform => platforms.add(platform)));
        return Array.from(platforms).sort();
    }, []);

    // Filter and sort brokers
    const filteredBrokers = useMemo(() => {
        const filtered = brokers.filter(broker => {
            const matchesSearch = broker.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                broker.description.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesRegulation = selectedRegulation === "all" || broker.regulation.includes(selectedRegulation);
            const matchesPlatform = selectedPlatform === "all" || broker.tradingPlatforms.includes(selectedPlatform);
            const matchesRating = broker.rating >= minRating;

            return matchesSearch && matchesRegulation && matchesPlatform && matchesRating;
        });

        // Sort
        filtered.sort((a, b) => {
            switch (sortBy) {
                case "rating":
                    return b.rating - a.rating;
                case "rebate":
                    return b.rebatePerLot - a.rebatePerLot;
                case "minDeposit":
                    return a.minDeposit - b.minDeposit;
                case "name":
                    return a.name.localeCompare(b.name);
                default:
                    return 0;
            }
        });

        return filtered;
    }, [searchTerm, selectedRegulation, selectedPlatform, minRating, sortBy]);

    return (
        <>
            <Header />
            <main className="pt-16 min-h-screen bg-background">
                {/* Page Header */}
                <section className="bg-gradient-hero text-white py-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">
                            Compare Forex Brokers
                        </h1>
                        <p className="text-xl opacity-90 max-w-2xl mx-auto">
                            Find the perfect broker for your trading style. Compare rebates, regulations, and features.
                        </p>
                    </div>
                </section>

                {/* Filters Section */}
                <section className="bg-background-secondary border-b border-border py-6">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                            {/* Search */}
                            <div className="lg:col-span-2">
                                <label className="block text-sm font-medium text-foreground mb-2">
                                    Search Brokers
                                </label>
                                <input
                                    type="text"
                                    placeholder="Search by name..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                                />
                            </div>

                            {/* Regulation Filter */}
                            <div>
                                <label className="block text-sm font-medium text-foreground mb-2">
                                    Regulation
                                </label>
                                <select
                                    value={selectedRegulation}
                                    onChange={(e) => setSelectedRegulation(e.target.value)}
                                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                                >
                                    <option value="all">All Regulations</option>
                                    {allRegulations.map(reg => (
                                        <option key={reg} value={reg}>{reg}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Platform Filter */}
                            <div>
                                <label className="block text-sm font-medium text-foreground mb-2">
                                    Platform
                                </label>
                                <select
                                    value={selectedPlatform}
                                    onChange={(e) => setSelectedPlatform(e.target.value)}
                                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                                >
                                    <option value="all">All Platforms</option>
                                    {allPlatforms.map(platform => (
                                        <option key={platform} value={platform}>{platform}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Sort By */}
                            <div>
                                <label className="block text-sm font-medium text-foreground mb-2">
                                    Sort By
                                </label>
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
                                >
                                    <option value="rating">Highest Rating</option>
                                    <option value="rebate">Highest Rebate</option>
                                    <option value="minDeposit">Lowest Deposit</option>
                                    <option value="name">Name (A-Z)</option>
                                </select>
                            </div>
                        </div>

                        {/* Results Count */}
                        <div className="mt-4 text-foreground-secondary">
                            Showing {filteredBrokers.length} of {brokers.length} brokers
                        </div>
                    </div>
                </section>

                {/* Brokers Grid */}
                <section className="py-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        {filteredBrokers.length === 0 ? (
                            <div className="text-center py-12">
                                <p className="text-xl text-foreground-secondary">
                                    No brokers found matching your criteria.
                                </p>
                                <button
                                    onClick={() => {
                                        setSearchTerm("");
                                        setSelectedRegulation("all");
                                        setSelectedPlatform("all");
                                        setMinRating(0);
                                    }}
                                    className="btn btn-primary mt-4"
                                >
                                    Reset Filters
                                </button>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredBrokers.map((broker) => (
                                    <div
                                        key={broker.id}
                                        className="card group hover:border-primary transition-all duration-300"
                                    >
                                        {/* Broker Header */}
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="flex items-center gap-3">
                                                <div className="text-4xl">{broker.logo}</div>
                                                <div>
                                                    <h3 className="text-xl font-bold text-foreground">
                                                        {broker.name}
                                                    </h3>
                                                    <div className="flex items-center gap-1 mt-1">
                                                        {[...Array(5)].map((_, i) => (
                                                            <svg
                                                                key={i}
                                                                className={`w-4 h-4 ${i < Math.floor(broker.rating)
                                                                    ? "text-accent"
                                                                    : "text-gray-300"
                                                                    }`}
                                                                fill="currentColor"
                                                                viewBox="0 0 20 20"
                                                            >
                                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                            </svg>
                                                        ))}
                                                        <span className="text-sm font-semibold text-foreground ml-1">
                                                            {broker.rating}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Rebate Highlight */}
                                        <div className="bg-gradient-success text-white text-center py-3 rounded-lg mb-4">
                                            <div className="text-sm font-medium">Rebate per Lot</div>
                                            <div className="text-2xl font-bold">${broker.rebatePerLot.toFixed(2)}</div>
                                        </div>

                                        {/* Key Info */}
                                        <div className="space-y-2 mb-4 text-sm">
                                            <div className="flex justify-between">
                                                <span className="text-foreground-secondary">Min Deposit:</span>
                                                <span className="font-semibold text-foreground">${broker.minDeposit}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-foreground-secondary">Spreads:</span>
                                                <span className="font-semibold text-foreground">{broker.spreads}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-foreground-secondary">Leverage:</span>
                                                <span className="font-semibold text-foreground">{broker.leverage}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-foreground-secondary">Instruments:</span>
                                                <span className="font-semibold text-foreground">{broker.instruments}+</span>
                                            </div>
                                        </div>

                                        {/* Regulation Badges */}
                                        <div className="mb-4">
                                            <div className="text-xs text-foreground-secondary mb-2">Regulated by:</div>
                                            <div className="flex flex-wrap gap-1">
                                                {broker.regulation.slice(0, 3).map((reg, i) => (
                                                    <span
                                                        key={i}
                                                        className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full font-medium"
                                                    >
                                                        {reg}
                                                    </span>
                                                ))}
                                                {broker.regulation.length > 3 && (
                                                    <span className="text-xs px-2 py-1 bg-background-secondary text-foreground-secondary rounded-full">
                                                        +{broker.regulation.length - 3}
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        {/* Features */}
                                        <div className="mb-4">
                                            <div className="flex flex-wrap gap-2">
                                                {broker.features.slice(0, 3).map((feature, i) => (
                                                    <span
                                                        key={i}
                                                        className="text-xs px-2 py-1 bg-background-secondary text-foreground-secondary rounded-full"
                                                    >
                                                        {feature}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* CTA Button */}
                                        <Link
                                            href={`/brokers/${broker.id}`}
                                            className="btn btn-primary w-full group-hover:shadow-lg transition-shadow"
                                        >
                                            View Details
                                        </Link>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </section>

                {/* Bottom CTA */}
                <section className="bg-background-secondary py-12">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h2 className="text-3xl font-bold text-foreground mb-4">
                            Can't Decide? We Can Help!
                        </h2>
                        <p className="text-xl text-foreground-secondary mb-6">
                            Our team of experts can help you choose the perfect broker for your trading needs.
                        </p>
                        <Link href="/contact" className="btn btn-primary text-lg px-8 py-4">
                            Contact Us
                        </Link>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
