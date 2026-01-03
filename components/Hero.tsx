import Link from "next/link";

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
            {/* Background Gradient */}
            <div className="absolute inset-0 gradient-hero opacity-10"></div>

            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-success/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left Column - Text Content */}
                    <div className="text-center lg:text-left animate-fade-in">
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
                            Earn <span className="text-gradient">Cashback</span> on Every Trade
                        </h1>
                        <p className="text-xl md:text-2xl text-foreground-secondary mb-8 max-w-2xl">
                            Get the best forex rebates from top brokers. Maximize your trading
                            profits with instant cashback on every lot you trade.
                        </p>

                        {/* Key Stats */}
                        <div className="grid grid-cols-3 gap-4 mb-8">
                            <div className="text-center lg:text-left">
                                <div className="text-3xl md:text-4xl font-bold text-gradient">$2M+</div>
                                <div className="text-sm text-foreground-secondary">Rebates Paid</div>
                            </div>
                            <div className="text-center lg:text-left">
                                <div className="text-3xl md:text-4xl font-bold text-gradient">50+</div>
                                <div className="text-sm text-foreground-secondary">Brokers</div>
                            </div>
                            <div className="text-center lg:text-left">
                                <div className="text-3xl md:text-4xl font-bold text-gradient">10K+</div>
                                <div className="text-sm text-foreground-secondary">Traders</div>
                            </div>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <Link href="/signup" className="btn btn-primary text-lg px-8 py-4">
                                Get Started Free
                            </Link>
                            <Link href="/calculator" className="btn btn-outline text-lg px-8 py-4">
                                Calculate Rebates
                            </Link>
                        </div>

                        {/* Trust Indicators */}
                        <div className="mt-8 flex items-center gap-4 justify-center lg:justify-start text-sm text-foreground-secondary">
                            <div className="flex items-center gap-1">
                                <svg className="w-5 h-5 text-success" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                <span>No Hidden Fees</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <svg className="w-5 h-5 text-success" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                <span>Instant Withdrawals</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <svg className="w-5 h-5 text-success" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                <span>24/7 Support</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Visual Element */}
                    <div className="relative animate-slide-in-right">
                        <div className="relative z-10">
                            {/* Dashboard Preview Card */}
                            <div className="card bg-white dark:bg-gray-900 shadow-2xl">
                                <div className="mb-4">
                                    <h3 className="text-lg font-semibold text-foreground mb-2">Your Earnings</h3>
                                    <div className="text-4xl font-bold text-gradient">$1,247.50</div>
                                    <div className="text-sm text-success flex items-center gap-1 mt-1">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                                        </svg>
                                        <span>+23% this month</span>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex justify-between items-center p-3 bg-background-secondary rounded-lg">
                                        <div>
                                            <div className="font-medium text-foreground">EUR/USD</div>
                                            <div className="text-sm text-foreground-secondary">45 lots</div>
                                        </div>
                                        <div className="text-right">
                                            <div className="font-semibold text-success">+$225.00</div>
                                            <div className="text-xs text-foreground-secondary">$5/lot</div>
                                        </div>
                                    </div>

                                    <div className="flex justify-between items-center p-3 bg-background-secondary rounded-lg">
                                        <div>
                                            <div className="font-medium text-foreground">GBP/USD</div>
                                            <div className="text-sm text-foreground-secondary">32 lots</div>
                                        </div>
                                        <div className="text-right">
                                            <div className="font-semibold text-success">+$160.00</div>
                                            <div className="text-xs text-foreground-secondary">$5/lot</div>
                                        </div>
                                    </div>

                                    <div className="flex justify-between items-center p-3 bg-background-secondary rounded-lg">
                                        <div>
                                            <div className="font-medium text-foreground">USD/JPY</div>
                                            <div className="text-sm text-foreground-secondary">28 lots</div>
                                        </div>
                                        <div className="text-right">
                                            <div className="font-semibold text-success">+$140.00</div>
                                            <div className="text-xs text-foreground-secondary">$5/lot</div>
                                        </div>
                                    </div>
                                </div>

                                <button className="w-full mt-4 btn btn-success">
                                    Withdraw Earnings
                                </button>
                            </div>
                        </div>

                        {/* Decorative Elements */}
                        <div className="absolute -top-4 -right-4 w-24 h-24 gradient-primary rounded-full opacity-20 blur-2xl"></div>
                        <div className="absolute -bottom-4 -left-4 w-32 h-32 gradient-success rounded-full opacity-20 blur-2xl"></div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                <svg className="w-6 h-6 text-foreground-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
            </div>
        </section>
    );
}
