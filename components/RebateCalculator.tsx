"use client";

import { useState } from "react";

export default function RebateCalculator() {
    const [lots, setLots] = useState(100);
    const [rebatePerLot, setRebatePerLot] = useState(5);

    const monthlyRebate = lots * rebatePerLot;
    const yearlyRebate = monthlyRebate * 12;

    return (
        <section className="section bg-background-secondary">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    {/* Left Column - Calculator */}
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                            Calculate Your <span className="text-gradient">Potential Earnings</span>
                        </h2>
                        <p className="text-xl text-foreground-secondary mb-8">
                            See how much you could earn in cashback rebates based on your trading volume
                        </p>

                        <div className="card bg-white dark:bg-gray-900 shadow-xl">
                            {/* Trading Volume Input */}
                            <div className="mb-6">
                                <label className="block text-sm font-semibold text-foreground mb-2">
                                    Monthly Trading Volume (Lots)
                                </label>
                                <input
                                    type="range"
                                    min="10"
                                    max="1000"
                                    step="10"
                                    value={lots}
                                    onChange={(e) => setLots(Number(e.target.value))}
                                    className="w-full h-2 bg-background-secondary rounded-lg appearance-none cursor-pointer accent-primary"
                                />
                                <div className="flex justify-between mt-2">
                                    <span className="text-sm text-foreground-secondary">10</span>
                                    <span className="text-2xl font-bold text-primary">{lots} lots</span>
                                    <span className="text-sm text-foreground-secondary">1000</span>
                                </div>
                            </div>

                            {/* Rebate Per Lot Input */}
                            <div className="mb-6">
                                <label className="block text-sm font-semibold text-foreground mb-2">
                                    Rebate Per Lot ($)
                                </label>
                                <input
                                    type="range"
                                    min="1"
                                    max="10"
                                    step="0.5"
                                    value={rebatePerLot}
                                    onChange={(e) => setRebatePerLot(Number(e.target.value))}
                                    className="w-full h-2 bg-background-secondary rounded-lg appearance-none cursor-pointer accent-success"
                                />
                                <div className="flex justify-between mt-2">
                                    <span className="text-sm text-foreground-secondary">$1</span>
                                    <span className="text-2xl font-bold text-success">${rebatePerLot}</span>
                                    <span className="text-sm text-foreground-secondary">$10</span>
                                </div>
                            </div>

                            {/* Results */}
                            <div className="border-t border-border pt-6 space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-foreground-secondary">Monthly Rebate:</span>
                                    <span className="text-3xl font-bold text-gradient">
                                        ${monthlyRebate.toLocaleString()}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-foreground-secondary">Yearly Rebate:</span>
                                    <span className="text-3xl font-bold text-gradient">
                                        ${yearlyRebate.toLocaleString()}
                                    </span>
                                </div>
                            </div>

                            <button className="btn btn-success w-full mt-6 text-lg">
                                Start Earning Now
                            </button>
                        </div>
                    </div>

                    {/* Right Column - Benefits */}
                    <div className="space-y-6">
                        <div className="flex gap-4 items-start animate-slide-in-right">
                            <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-foreground mb-2">
                                    Earn on Every Trade
                                </h3>
                                <p className="text-foreground-secondary">
                                    Get cashback rebates on every single lot you trade, whether you win or lose. Your trading activity generates passive income.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4 items-start animate-slide-in-right" style={{ animationDelay: '0.1s' }}>
                            <div className="w-12 h-12 gradient-success rounded-lg flex items-center justify-center flex-shrink-0">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-foreground mb-2">
                                    Instant Rebates
                                </h3>
                                <p className="text-foreground-secondary">
                                    Rebates are credited to your account instantly after each trade. No waiting periods or complicated processes.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4 items-start animate-slide-in-right" style={{ animationDelay: '0.2s' }}>
                            <div className="w-12 h-12 bg-gradient-to-br from-accent to-accent-dark rounded-lg flex items-center justify-center flex-shrink-0">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-foreground mb-2">
                                    No Impact on Trading
                                </h3>
                                <p className="text-foreground-secondary">
                                    Your spreads, execution, and trading conditions remain exactly the same. Rebates are paid by us, not deducted from your profits.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4 items-start animate-slide-in-right" style={{ animationDelay: '0.3s' }}>
                            <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-foreground mb-2">
                                    Flexible Withdrawals
                                </h3>
                                <p className="text-foreground-secondary">
                                    Withdraw your rebates anytime to your bank account, e-wallet, or crypto wallet. No minimum withdrawal amount required.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
