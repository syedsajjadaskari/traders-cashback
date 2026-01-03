import { notFound } from "next/navigation";
import Link from "next/link";
import { brokers } from "@/lib/data/brokers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BrokerCalculator from "@/components/BrokerCalculator";

export async function generateStaticParams() {
    return brokers.map((broker) => ({
        id: broker.id,
    }));
}

export default async function BrokerDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    console.log("BrokerDetailPage ID:", id);
    const broker = brokers.find((b) => b.id === id);
    console.log("Broker found:", broker ? broker.name : "null");

    if (!broker) {
        notFound();
    }

    return (
        <>
            <Header />
            <main className="pt-16 min-h-screen bg-background">
                {/* Broker Header */}
                <section className="bg-gradient-hero text-white py-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="text-6xl">{broker.logo}</div>
                            <div>
                                <h1 className="text-4xl md:text-5xl font-bold mb-2">{broker.name}</h1>
                                <div className="flex items-center gap-2">
                                    {[...Array(5)].map((_, i) => (
                                        <svg
                                            key={i}
                                            className={`w-6 h-6 ${i < Math.floor(broker.rating) ? "text-accent" : "text-white/30"
                                                }`}
                                            fill="currentColor"
                                            viewBox="0 0 20 20"
                                        >
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                    ))}
                                    <span className="text-xl font-semibold ml-2">{broker.rating} / 5.0</span>
                                </div>
                            </div>
                        </div>
                        <p className="text-xl opacity-90 max-w-3xl">{broker.description}</p>
                    </div>
                </section>

                {/* Quick Stats */}
                <section className="bg-background-secondary border-b border-border py-8">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-gradient mb-1">
                                    ${broker.rebatePerLot.toFixed(2)}
                                </div>
                                <div className="text-sm text-foreground-secondary">Rebate per Lot</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-gradient mb-1">
                                    ${broker.minDeposit}
                                </div>
                                <div className="text-sm text-foreground-secondary">Min Deposit</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-gradient mb-1">
                                    {broker.spreads}
                                </div>
                                <div className="text-sm text-foreground-secondary">Spreads</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-gradient mb-1">
                                    {broker.leverage}
                                </div>
                                <div className="text-sm text-foreground-secondary">Max Leverage</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Guides & Calculator Section - Moved to Top */}
                {(broker.registrationGuide || broker.accountTransferGuide || broker.rebateCalculator) && (
                    <section className="py-12 bg-background-secondary/50 border-b border-border">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
                                How to Get Started with {broker.name}
                            </h2>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                                {/* Left Column: Guides */}
                                <div className="space-y-8">
                                    {/* Registration Guide */}
                                    {broker.registrationGuide && (
                                        <div className="card border-l-4 border-l-primary shadow-lg">
                                            <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
                                                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-white text-sm">1</span>
                                                Open New Account
                                            </h3>
                                            <div className="space-y-6">
                                                <div className="flex gap-4">
                                                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm mt-1">1</div>
                                                    <p className="text-foreground-secondary">{broker.registrationGuide.step1}</p>
                                                </div>
                                                <div className="flex gap-4">
                                                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm mt-1">2</div>
                                                    <p className="text-foreground-secondary">{broker.registrationGuide.step2}</p>
                                                </div>
                                                <div className="flex gap-4">
                                                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm mt-1">3</div>
                                                    <p className="text-foreground-secondary">{broker.registrationGuide.step3}</p>
                                                </div>
                                                <a
                                                    href={broker.registrationGuide.partnerLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="btn btn-primary w-full mt-4 text-center block text-lg py-3 shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1"
                                                >
                                                    Open Account Now
                                                </a>
                                            </div>
                                        </div>
                                    )}

                                    {/* Transfer Guide */}
                                    {broker.accountTransferGuide && (
                                        <div className="card border-l-4 border-l-accent shadow-lg">
                                            <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
                                                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-accent text-white text-sm">2</span>
                                                Existing Account?
                                            </h3>
                                            <div className="space-y-4">
                                                <p className="text-foreground-secondary">
                                                    {broker.accountTransferGuide.instruction}
                                                </p>
                                                <div className="bg-background-secondary p-4 rounded-lg border border-border">
                                                    <div className="text-sm font-semibold text-foreground mb-1">Partner ID / IB Code:</div>
                                                    <div className="text-xl font-mono text-primary select-all">
                                                        {broker.accountTransferGuide.partnerId}
                                                    </div>
                                                </div>
                                                {broker.accountTransferGuide.emailTemplate && (
                                                    <div className="bg-background-secondary p-4 rounded-lg border border-border">
                                                        <div className="text-sm font-semibold text-foreground mb-1">Email Template (if needed):</div>
                                                        <code className="text-sm text-foreground-secondary block whitespace-pre-wrap">
                                                            {broker.accountTransferGuide.emailTemplate}
                                                        </code>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Right Column: Calculator */}
                                <div className="space-y-8">
                                    {broker.rebateCalculator && (
                                        <>
                                            <div className="hidden lg:block h-6"></div> {/* Spacer for alignment */}
                                            <BrokerCalculator instruments={broker.rebateCalculator.instruments} />
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* Main Content */}
                <section className="py-12">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Left Column - Details */}
                            <div className="lg:col-span-2 space-y-8">
                                {/* About */}
                                <div className="card">
                                    <h2 className="text-2xl font-bold text-foreground mb-4">About {broker.name}</h2>
                                    <p className="text-foreground-secondary leading-relaxed mb-4">
                                        {broker.description}
                                    </p>
                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <span className="text-foreground-secondary">Founded:</span>
                                            <span className="font-semibold text-foreground ml-2">{broker.founded}</span>
                                        </div>
                                        <div>
                                            <span className="text-foreground-secondary">Headquarters:</span>
                                            <span className="font-semibold text-foreground ml-2">{broker.headquarters}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Trading Platforms */}
                                <div className="card">
                                    <h2 className="text-2xl font-bold text-foreground mb-4">Trading Platforms</h2>
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                        {broker.tradingPlatforms.map((platform, i) => (
                                            <div
                                                key={i}
                                                className="flex items-center gap-2 p-3 bg-background-secondary rounded-lg"
                                            >
                                                <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                </svg>
                                                <span className="text-foreground font-medium">{platform}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Account Types */}
                                <div className="card">
                                    <h2 className="text-2xl font-bold text-foreground mb-4">Account Types</h2>
                                    <div className="space-y-2">
                                        {broker.accountTypes.map((account, i) => (
                                            <div
                                                key={i}
                                                className="flex items-center gap-2 p-3 bg-background-secondary rounded-lg"
                                            >
                                                <svg className="w-5 h-5 text-success" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                </svg>
                                                <span className="text-foreground font-medium">{account}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Features */}
                                <div className="card">
                                    <h2 className="text-2xl font-bold text-foreground mb-4">Key Features</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {broker.features.map((feature, i) => (
                                            <div
                                                key={i}
                                                className="flex items-center gap-2 p-3 bg-background-secondary rounded-lg"
                                            >
                                                <svg className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                </svg>
                                                <span className="text-foreground font-medium">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Payment Methods */}
                                <div className="card">
                                    <h2 className="text-2xl font-bold text-foreground mb-4">Payment Methods</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <h3 className="font-semibold text-foreground mb-3">Deposit Methods</h3>
                                            <div className="space-y-2">
                                                {broker.depositMethods.map((method, i) => (
                                                    <div key={i} className="flex items-center gap-2 text-foreground-secondary">
                                                        <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                        </svg>
                                                        {method}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-foreground mb-3">Withdrawal Methods</h3>
                                            <div className="space-y-2">
                                                {broker.withdrawalMethods.map((method, i) => (
                                                    <div key={i} className="flex items-center gap-2 text-foreground-secondary">
                                                        <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                        </svg>
                                                        {method}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column - Sidebar */}
                            <div className="space-y-6">
                                {/* CTA Card */}
                                <div className="card bg-gradient-primary text-white sticky top-20">
                                    <h3 className="text-2xl font-bold mb-4">Start Earning Rebates</h3>
                                    <div className="space-y-4 mb-6">
                                        <div className="flex items-center gap-2">
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                            <span>${broker.rebatePerLot} per lot rebate</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                            <span>Instant rebate credits</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                            <span>No hidden fees</span>
                                        </div>
                                    </div>
                                    <Link
                                        href="/signup"
                                        className="btn bg-white text-primary hover:bg-gray-100 w-full text-center font-bold"
                                    >
                                        Open Account
                                    </Link>
                                </div>

                                {/* Regulation */}
                                <div className="card">
                                    <h3 className="text-lg font-bold text-foreground mb-3">Regulation</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {broker.regulation.map((reg, i) => (
                                            <span
                                                key={i}
                                                className="px-3 py-1 bg-primary/10 text-primary rounded-full font-medium text-sm"
                                            >
                                                {reg}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Additional Features */}
                                <div className="card">
                                    <h3 className="text-lg font-bold text-foreground mb-3">Additional Features</h3>
                                    <div className="space-y-2 text-sm">
                                        <div className="flex items-center justify-between">
                                            <span className="text-foreground-secondary">Demo Account:</span>
                                            <span className={broker.demoAccount ? "text-success" : "text-foreground-secondary"}>
                                                {broker.demoAccount ? "✓ Yes" : "✗ No"}
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-foreground-secondary">Islamic Account:</span>
                                            <span className={broker.islamicAccount ? "text-success" : "text-foreground-secondary"}>
                                                {broker.islamicAccount ? "✓ Yes" : "✗ No"}
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-foreground-secondary">Copy Trading:</span>
                                            <span className={broker.copyTrading ? "text-success" : "text-foreground-secondary"}>
                                                {broker.copyTrading ? "✓ Yes" : "✗ No"}
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-foreground-secondary">Education:</span>
                                            <span className={broker.education ? "text-success" : "text-foreground-secondary"}>
                                                {broker.education ? "✓ Yes" : "✗ No"}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Support */}
                                <div className="card">
                                    <h3 className="text-lg font-bold text-foreground mb-3">Customer Support</h3>
                                    <p className="text-foreground-secondary text-sm">{broker.customerSupport}</p>
                                </div>

                                {/* Bonuses */}
                                {broker.bonuses && (
                                    <div className="card bg-accent/10 border-accent">
                                        <h3 className="text-lg font-bold text-foreground mb-2">Special Offers</h3>
                                        <p className="text-foreground-secondary text-sm">{broker.bonuses}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Guides & Calculator Section */}


                {/* Bottom CTA */}
                <section className="bg-gradient-hero text-white py-12">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h2 className="text-3xl font-bold mb-4">
                            Ready to Start Trading with {broker.name}?
                        </h2>
                        <p className="text-xl opacity-90 mb-6">
                            Open your account today and start earning ${broker.rebatePerLot} per lot in rebates!
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/signup" className="btn bg-white text-primary hover:bg-gray-100 text-lg px-8 py-4">
                                Create Free Account
                            </Link>
                            <Link href="/brokers" className="btn bg-transparent border-2 border-white text-white hover:bg-white/10 text-lg px-8 py-4">
                                Compare Brokers
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
