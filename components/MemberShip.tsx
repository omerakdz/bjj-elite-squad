"use client";

import { Check, Sparkles } from "lucide-react";

interface MembershipCardProps {
    name: string;
    price: string;
    period: string;
    description: string;
    features: string[];
    popular?: boolean;
    cta: string;
    index: number;
}

export function MembershipCard({
    name,
    price,
    period,
    description,
    features,
    popular = false,
    cta,
    index
}: MembershipCardProps) {
    return (
        <div
            className={`relative bg-zinc-900 rounded-2xl p-8 transition-all duration-300 ${popular
                    ? "border-2 border-red-600 shadow-xl shadow-red-600/20 scale-105"
                    : "border border-zinc-800 hover:border-zinc-700"
                }`}
            style={{ animationDelay: `${index * 100}ms` }}
        >
            {/* Popular Badge */}
            {popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-2 rounded-full font-semibold text-sm flex items-center space-x-2 shadow-lg">
                        <Sparkles className="h-4 w-4" />
                        <span>Meest Gekozen</span>
                    </div>
                </div>
            )}

            {/* Header */}
            <div className="text-center mb-8 mt-2">
                <h3 className="text-2xl font-bold text-white mb-2">{name}</h3>
                <p className="text-gray-400 text-sm mb-6">{description}</p>

                {/* Price */}
                <div className="flex items-end justify-center mb-2">
                    <span className="text-5xl font-bold text-white">{price}</span>
                    {period && (
                        <span className="text-gray-400 ml-2 mb-2">{period}</span>
                    )}
                </div>
            </div>

            {/* Features */}
            <ul className="space-y-4 mb-8">
                {features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                        <Check className={`h-5 w-5 mr-3 mt-0.5 flex-shrink-0 ${popular ? "text-red-500" : "text-green-500"
                            }`} />
                        <span className="text-gray-300">{feature}</span>
                    </li>
                ))}
            </ul>

            {/* CTA Button */}
            <a
                href="/contact"
                className={`block w-full py-4 rounded-lg font-semibold text-center transition-all duration-200 ${popular
                        ? "bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/30 hover:scale-105"
                        : "bg-white/5 hover:bg-white/10 text-white border border-white/10"
                    }`}
            >
                {cta}
            </a>
        </div>
    );
}
