"use client";

import { motion } from "framer-motion";
import { Check, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const stats = [
    {
        value: "86%",
        label: "Average improvement score",
        description: "Users see significant improvement in their first 3 sessions.",
    },
    {
        value: "15min",
        label: "Average session time",
        description: "Quick, focused practice sessions that fit your schedule.",
    },
    {
        value: "4.9/5",
        label: "User satisfaction rating",
        description: "Thousands of candidates trust Prepwise AI for interview prep.",
    },
];

const pricingPlans = [
    {
        name: "Free",
        price: "$0",
        period: "forever",
        description: "Perfect for getting started",
        features: [
            "3 interview sessions per month",
            "Basic AI evaluation",
            "Speech-to-text input",
            "Performance tracking",
            "Email support"
        ],
        cta: "Start Free",
        popular: false
    },
    {
        name: "Pro",
        price: "$19",
        period: "per month",
        description: "For serious job seekers",
        features: [
            "Unlimited interview sessions",
            "Advanced AI evaluation",
            "Detailed feedback reports",
            "Progress analytics",
            "Priority support",
            "Resume-based questions",
            "Video interview practice"
        ],
        cta: "Start Pro Trial",
        popular: true
    },
    {
        name: "Enterprise",
        price: "Custom",
        period: "contact us",
        description: "For teams and organizations",
        features: [
            "Everything in Pro",
            "Team management dashboard",
            "Custom question banks",
            "API access",
            "Dedicated support",
            "Custom integrations",
            "Training sessions"
        ],
        cta: "Contact Sales",
        popular: false
    }
];

export default function Stats() {
    return (
        <>
            {/* Stats Section */}
            <section className="py-24 bg-gradient-to-br from-slate-900 via-green-900 to-blue-900 text-white overflow-hidden relative">
                {/* Background decoration */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-green-500 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
                </div>

                <div className="container px-4 mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-20"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            Proven Results, Real Success
                        </h2>
                        <p className="text-green-200 text-lg max-w-2xl mx-auto">
                            Join thousands of candidates who have improved their interview skills 
                            and landed their dream jobs with Prepwise AI.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {stats.map((stat, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.2 }}
                                className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/20 relative group overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <Zap className="w-24 h-24 text-green-400" />
                                </div>

                                <div className="text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-300 to-blue-300 mb-4 tracking-tight">
                                    {stat.value}
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">
                                    {stat.label}
                                </h3>
                                <p className="text-green-200 leading-relaxed">
                                    {stat.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section id="pricing" className="py-24 bg-slate-50">
                <div className="container px-4 mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl font-bold text-slate-900 mb-4">
                            Choose Your Plan
                        </h2>
                        <p className="text-lg text-slate-600">
                            Start free, upgrade when you're ready
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {pricingPlans.map((plan, idx) => (
                            <motion.div
                                key={plan.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className={`bg-white rounded-3xl p-8 shadow-lg border-2 ${
                                    plan.popular 
                                        ? 'border-green-500 relative' 
                                        : 'border-slate-200'
                                }`}
                            >
                                {plan.popular && (
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-green-600 to-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                                        Most Popular
                                    </div>
                                )}

                                <div className="mb-6">
                                    <h3 className="text-2xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                                    <p className="text-slate-600 text-sm">{plan.description}</p>
                                </div>

                                <div className="mb-6">
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-5xl font-bold text-slate-900">{plan.price}</span>
                                        <span className="text-slate-600">/{plan.period}</span>
                                    </div>
                                </div>

                                <Link href="/signup">
                                    <Button 
                                        className={`w-full rounded-full h-12 font-semibold mb-6 ${
                                            plan.popular
                                                ? 'bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 shadow-lg shadow-green-500/20'
                                                : 'bg-slate-900 hover:bg-slate-800'
                                        }`}
                                    >
                                        {plan.cta}
                                    </Button>
                                </Link>

                                <ul className="space-y-3">
                                    {plan.features.map((feature) => (
                                        <li key={feature} className="flex items-start gap-3">
                                            <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                                            <span className="text-slate-600 text-sm">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
