import Link from "next/link";

export default function CTA() {
    return (
        <section className="section bg-gradient-hero text-white relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
            </div>

            <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                    Ready to Start Earning Cashback?
                </h2>
                <p className="text-xl md:text-2xl mb-8 opacity-90">
                    Join 10,000+ traders who are already earning rebates on every trade
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                    <Link
                        href="/signup"
                        className="btn bg-white text-primary hover:bg-gray-100 text-lg px-8 py-4 shadow-xl"
                    >
                        Create Free Account
                    </Link>
                    <Link
                        href="/brokers"
                        className="btn bg-transparent border-2 border-white text-white hover:bg-white/10 text-lg px-8 py-4"
                    >
                        Browse Brokers
                    </Link>
                </div>

                {/* Trust Indicators */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
                    <div className="flex flex-col items-center">
                        <div className="text-4xl font-bold mb-2">$2M+</div>
                        <div className="opacity-90">Total Rebates Paid</div>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="text-4xl font-bold mb-2">50+</div>
                        <div className="opacity-90">Partner Brokers</div>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="text-4xl font-bold mb-2">24/7</div>
                        <div className="opacity-90">Customer Support</div>
                    </div>
                </div>
            </div>
        </section>
    );
}
