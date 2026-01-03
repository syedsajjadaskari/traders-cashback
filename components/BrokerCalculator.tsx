"use client";

import { useState } from "react";

interface CalculatorInstrument {
    name: string;
    rebate: number;
    unit: "USD" | "JPY";
    lotSize: number;
}

interface BrokerCalculatorProps {
    instruments: CalculatorInstrument[];
}

export default function BrokerCalculator({ instruments }: BrokerCalculatorProps) {
    const [selectedInstrument, setSelectedInstrument] = useState(instruments[0]);
    const [lots, setLots] = useState(10);
    const [currency, setCurrency] = useState<"USD" | "JPY">("USD");

    const calculateEarnings = () => {
        let rebateValue = selectedInstrument.rebate * lots;

        // Simple conversion for display purposes (real app would use live rates)
        // Assuming 1 USD = 150 JPY for estimation if needed
        if (selectedInstrument.unit === "JPY" && currency === "USD") {
            return rebateValue / 150;
        } else if (selectedInstrument.unit === "USD" && currency === "JPY") {
            return rebateValue * 150;
        }

        return rebateValue;
    };

    const earnings = calculateEarnings();

    return (
        <div className="card bg-white border border-gray-200 shadow-sm">
            <h3 className="text-xl font-bold text-foreground mb-6">Calculate Your Rebates</h3>

            <div className="space-y-6">
                {/* Instrument Selection */}
                <div>
                    <label className="block text-sm font-medium text-foreground-secondary mb-2">
                        Select Instrument
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {instruments.map((inst) => (
                            <button
                                key={inst.name}
                                onClick={() => setSelectedInstrument(inst)}
                                className={`px-3 py-2 text-sm rounded-lg transition-colors ${selectedInstrument.name === inst.name
                                        ? "bg-primary text-white font-medium"
                                        : "bg-background-secondary text-foreground hover:bg-gray-200"
                                    }`}
                            >
                                {inst.name}
                            </button>
                        ))}
                    </div>
                    <div className="mt-2 text-sm text-foreground-secondary">
                        Rebate: <span className="font-semibold text-success">
                            {selectedInstrument.unit === "USD" ? "$" : "¥"}
                            {selectedInstrument.rebate}
                        </span> per lot
                    </div>
                </div>

                {/* Lots Slider */}
                <div>
                    <div className="flex justify-between mb-2">
                        <label className="text-sm font-medium text-foreground-secondary">
                            Monthly Trading Volume (Lots)
                        </label>
                        <span className="font-bold text-primary">{lots} lots</span>
                    </div>
                    <input
                        type="range"
                        min="1"
                        max="1000"
                        step="1"
                        value={lots}
                        onChange={(e) => setLots(Number(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                    <div className="flex justify-between text-xs text-foreground-secondary mt-1">
                        <span>1</span>
                        <span>500</span>
                        <span>1000</span>
                    </div>
                </div>

                {/* Currency Toggle */}
                <div className="flex items-center justify-end gap-2 text-sm">
                    <span className={currency === "USD" ? "font-bold text-primary" : "text-foreground-secondary"}>USD</span>
                    <button
                        onClick={() => setCurrency(prev => prev === "USD" ? "JPY" : "USD")}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${currency === "JPY" ? "bg-accent" : "bg-primary"
                            }`}
                    >
                        <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${currency === "JPY" ? "translate-x-6" : "translate-x-1"
                                }`}
                        />
                    </button>
                    <span className={currency === "JPY" ? "font-bold text-accent" : "text-foreground-secondary"}>JPY</span>
                </div>

                {/* Result */}
                <div className="bg-background-secondary rounded-xl p-6 text-center">
                    <div className="text-sm text-foreground-secondary mb-1">Estimated Monthly Earnings</div>
                    <div className="text-4xl font-bold text-gradient">
                        {currency === "USD" ? "$" : "¥"}
                        {earnings.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                    </div>
                    <div className="text-sm text-success mt-1 font-medium">
                        Yearly: {currency === "USD" ? "$" : "¥"}
                        {(earnings * 12).toLocaleString(undefined, { maximumFractionDigits: 2 })}
                    </div>
                </div>
            </div>
        </div>
    );
}
