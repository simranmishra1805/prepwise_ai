"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mic, TrendingUp, MessageSquare, Award, Brain, Target } from "lucide-react";
import Link from "next/link";

const features = [
    {
        title: "AI-Powered Interviews",
        description: "Practice with realistic AI-generated questions tailored to your role and experience level.",
        icon: Brain,
        color: "bg-green-100 text-green-600",
    },
    {
        title: "Real-Time Evaluation",
        description: "Get instant feedback on clarity, confidence, keywords, and structure with detailed scoring.",
        icon: TrendingUp,
        color: "bg-blue-100 text-blue-600",
    },
    {
        title: "Voice-Based Practice",
        description: "Speak your answers naturally with speech-to-text technology for authentic interview simulation.",
        icon: Mic,
        color: "bg-emerald-100 text-emerald-600",
    },
    {
        title: "Personalized Feedback",
        description: "Receive actionable insights on your strengths and areas for improvement after each answer.",
        icon: MessageSquare,
        color: "bg-cyan-100 text-cyan-600",
    },
    {
        title: "Progress Tracking",
        description: "Monitor your improvement over time with detailed session history and performance analytics.",
        icon: Award,
        color: "bg-teal-100 text-teal-600",
    },
    {
        title: "Role-Specific Questions",
        description: "Choose from 6 professional roles and get questions relevant to your target position.",
        icon: Target,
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
                            { step: "1", title: "Choose Your Role", desc: "Select from Software Engineer, Product Manager, and more" },
                            { step: "2", title: "Start Interview", desc: "AI asks relevant questions based on your selection" },
                            { step: "3", title: "Answer & Get Feedback", desc: "Speak naturally and receive instant evaluation" },
                            { step: "4", title: "Track Progress", desc: "Review your performance and improve over time" }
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
