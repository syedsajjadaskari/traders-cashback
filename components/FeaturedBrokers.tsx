import Link from "next/link";
import { brokers } from "@/lib/data/brokers";

export default function FeaturedBrokers() {
    // Get top 4 brokers by rating
    const featuredBrokers = brokers
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 4);

    return (
        <section className="section bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                        Featured <span className="text-gradient">Brokers</span>
                    </h2>
                    <p className="text-xl text-foreground-secondary max-w-2xl mx-auto">
                        Choose from our carefully selected top-rated forex brokers
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {featuredBrokers.map((broker) => (
                        <div
                            key={broker.id}
                            className="card group hover:border-primary transition-all duration-300"
                        >
                            {/* Broker Logo/Icon */}
                            <div className="text-center mb-4">
                                <div className="text-5xl mb-2">{broker.logo}</div>
                                <h3 className="text-xl font-bold text-foreground">{broker.name}</h3>
                            </div>

                            {/* Rating */}
                            <div className="flex items-center justify-center gap-1 mb-4">
                                <div className="flex">
                                    {[...Array(5)].map((_, i) => (
                                        <svg
                                            key={i}
                                            className={`w-5 h-5 ${i < Math.floor(broker.rating)
                                                ? "text-accent"
                                                : "text-gray-300"
                                                }`}
                                            fill="currentColor"
                                            viewBox="0 0 20 20"
                                        >
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                    ))}
                                </div>
                                <span className="text-sm font-semibold text-foreground">
                                    {broker.rating}
                                </span>
                            </div>

                            {/* Rebate Highlight */}
                            <div className="bg-gradient-success text-white text-center py-3 rounded-lg mb-4">
                                <div className="text-sm font-medium">Rebate per Lot</div>
                                <div className="text-2xl font-bold">${broker.rebatePerLot.toFixed(2)}</div>
                            </div>

                            {/* Details */}
                            <div className="space-y-2 mb-4 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-foreground-secondary">Min Deposit:</span>
                                    <span className="font-semibold text-foreground">${broker.minDeposit}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-foreground-secondary">Regulation:</span>
                                    <span className="font-semibold text-foreground text-xs">
                                        {broker.regulation.slice(0, 2).join(", ")}
                                    </span>
                                </div>
                            </div>

                            {/* Features */}
                            <div className="flex flex-wrap gap-2 mb-4">
                                {broker.features.slice(0, 3).map((feature, i) => (
                                    <span
                                        key={i}
                                        className="text-xs px-2 py-1 bg-background-secondary text-foreground-secondary rounded-full"
                                    >
                                        {feature}
                                    </span>
                                ))}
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

                {/* View All Button */}
                <div className="text-center">
                    <Link href="/brokers" className="btn btn-outline text-lg px-8 py-4">
                        View All {brokers.length} Brokers
                    </Link>
                </div>
            </div>
        </section>
    );
}
