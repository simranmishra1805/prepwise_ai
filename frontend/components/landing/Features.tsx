"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mic, TrendingUp, MessageSquare, Award, Brain, Target } from "lucide-react";
import Link from "next/link";

const features = [
    {
        title: "AI-Generated Syllabus",
        description: "Get a personalized learning path tailored to your target role, skill level, and background.",
        icon: Brain,
        color: "bg-green-100 text-green-600",
    },
    {
        title: "Practice Tests",
        description: "Take AI-generated tests on any topic with instant scoring and detailed explanations.",
        icon: Target,
        color: "bg-blue-100 text-blue-600",
    },
    {
        title: "Progress Tracking",
        description: "Monitor your readiness score, study streak, and performance across all topics.",
        icon: TrendingUp,
        color: "bg-emerald-100 text-emerald-600",
    },
    {
        title: "Performance Analytics",
        description: "Identify weak areas and strong topics with detailed analytics and score trends.",
        icon: MessageSquare,
        color: "bg-cyan-100 text-cyan-600",
    },
    {
        title: "Personalized Recommendations",
        description: "Get AI-powered suggestions on what to study next based on your performance.",
        icon: Award,
        color: "bg-teal-100 text-teal-600",
    },
    {
        title: "Topic-wise Learning",
        description: "Study structured topics with key points, resources, and estimated learning hours.",
        icon: Mic,
        color: "bg-sky-100 text-sky-600",
    },
];

export default function Features() {
    return (
        <section id="features" className="py-24 bg-white">
            <div className="container px-4 mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center max-w-3xl mx-auto mb-16"
                >
                    <h2 className="text-4xl font-bold text-slate-900 mb-6">
                        Everything you need to ace your interview
                    </h2>
                    <p className="text-lg text-slate-600">
                        Comprehensive AI-powered tools to help you prepare, practice, and perform at your best
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, idx) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="bg-gradient-to-br from-slate-50 to-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group"
                        >
                            <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-6`}>
                                <feature.icon className="w-7 h-7" />
                            </div>

                            <h3 className="text-xl font-bold text-slate-900 mb-3">
                                {feature.title}
                            </h3>

                            <p className="text-slate-600 leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* How It Works Section */}
                <div id="how-it-works" className="mt-32">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center max-w-3xl mx-auto mb-16"
                    >
                        <h2 className="text-4xl font-bold text-slate-900 mb-6">
                            How Prepwise AI Works
                        </h2>
                        <p className="text-lg text-slate-600">
                            Get started in minutes and see results in your first session
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-4 gap-8">
                        {[
                            { step: "1", title: "Generate Syllabus", desc: "AI creates a personalized learning path for your target role" },
                            { step: "2", title: "Study Topics", desc: "Learn with structured content, key points, and resources" },
                            { step: "3", title: "Take Practice Tests", desc: "Test your knowledge with AI-generated questions" },
                            { step: "4", title: "Track Progress", desc: "Monitor your readiness score and improve weak areas" }
                        ].map((item, idx) => (
                            <motion.div
                                key={item.step}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="text-center"
                            >
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-600 to-blue-600 text-white text-2xl font-bold flex items-center justify-center mx-auto mb-4 shadow-lg shadow-green-500/20">
                                    {item.step}
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                                <p className="text-sm text-slate-600">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
