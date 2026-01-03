"use client";

import { useState } from "react";

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const faqs = [
        {
            question: "What are forex rebates?",
            answer: "Forex rebates are cashback payments you receive for every trade you make. When you trade through Traders Cashback, we share a portion of the commission we receive from brokers with you, giving you money back on every lot traded."
        },
        {
            question: "How do I start earning rebates?",
            answer: "Simply sign up for a free Traders Cashback account, choose your preferred broker from our list, and open a trading account through our platform. Once you start trading, you'll automatically earn rebates on every trade."
        },
        {
            question: "Do rebates affect my trading conditions?",
            answer: "No, absolutely not. Your spreads, execution speed, and all other trading conditions remain exactly the same as if you opened an account directly with the broker. Rebates are paid by us from our commission, not deducted from your trading profits."
        },
        {
            question: "When will I receive my rebates?",
            answer: "Rebates are credited to your Traders Cashback account instantly after each trade is closed. You can then withdraw your accumulated rebates at any time with no minimum withdrawal amount."
        },
        {
            question: "Are there any fees or hidden costs?",
            answer: "No, our service is completely free. There are no signup fees, monthly fees, or hidden costs. You simply earn cashback on your trades with no strings attached."
        },
        {
            question: "Can I use my existing broker account?",
            answer: "Unfortunately, no. To earn rebates, you need to open a new trading account through our platform. This allows us to track your trades and credit you with the appropriate rebates. However, you can easily transfer your strategies and continue trading as usual."
        },
        {
            question: "How do I withdraw my rebates?",
            answer: "You can withdraw your rebates anytime through your dashboard. We support multiple withdrawal methods including bank transfer, PayPal, Skrill, Neteller, and cryptocurrency. There's no minimum withdrawal amount."
        },
        {
            question: "Is Traders Cashback regulated?",
            answer: "Yes, we work only with regulated brokers who are licensed by top-tier financial authorities such as FCA, ASIC, CySEC, and others. Your trading account is held directly with the regulated broker, ensuring your funds are protected."
        }
    ];

    return (
        <section className="section bg-background">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                        Frequently Asked <span className="text-gradient">Questions</span>
                    </h2>
                    <p className="text-xl text-foreground-secondary">
                        Everything you need to know about forex rebates
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="card border-2 transition-all duration-300"
                            style={{
                                borderColor: openIndex === index ? 'var(--primary-blue)' : 'var(--border)'
                            }}
                        >
                            <button
                                className="w-full text-left flex justify-between items-center gap-4"
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            >
                                <h3 className="text-lg font-semibold text-foreground pr-8">
                                    {faq.question}
                                </h3>
                                <svg
                                    className={`w-6 h-6 text-primary flex-shrink-0 transition-transform duration-300 ${openIndex === index ? 'transform rotate-180' : ''
                                        }`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M19 9l-7 7-7-7"
                                    />
                                </svg>
                            </button>

                            <div
                                className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-96 mt-4' : 'max-h-0'
                                    }`}
                            >
                                <p className="text-foreground-secondary leading-relaxed">
                                    {faq.answer}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Contact CTA */}
                <div className="text-center mt-12">
                    <p className="text-foreground-secondary mb-4">
                        Still have questions? We&apos;re here to help!
                    </p>                    <a href="/contact" className="btn btn-outline">
                        Contact Support
                    </a>
                </div>
            </div>
        </section>
    );
}
