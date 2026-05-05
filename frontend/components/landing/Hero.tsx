"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Sparkles, Mic, TrendingUp, Award } from "lucide-react";
import Link from "next/link";

export default function Hero() {
    return (
        <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-slate-50 via-green-50 to-blue-50">
            <div className="container px-4 mx-auto">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex-1 max-w-2xl"
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 border border-green-200 text-green-700 text-sm font-medium mb-6">
                            <span>Powered by</span>
                            <Sparkles className="w-3 h-3 fill-current" />
                            <span>AI Technology</span>
                        </div>

                        <h1 className="text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-6 leading-[1.1]">
                            Master Your Interview with <br />
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-blue-600">AI-Powered Preparation</span>
                        </h1>

                        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                            Transform your interview preparation with personalized learning paths, 
                            AI-generated practice tests, and detailed performance analytics. 
                            Study smarter, test yourself, and track your progress to interview success.
                        </p>

                        <div className="flex flex-wrap items-center gap-4">
                            <Link href="/signup">
                                <Button size="lg" className="rounded-full h-12 px-8 text-base font-semibold bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 shadow-lg shadow-green-500/20">
                                    Start Practicing Free
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </Link>
                            <Link href="#how-it-works">
                                <Button variant="outline" size="lg" className="rounded-full h-12 px-8 text-base font-semibold border-2 hover:bg-green-50">
                                    <Play className="mr-2 h-4 w-4" />
                                    See How It Works
                                </Button>
                            </Link>
                        </div>

                        <div className="mt-12 flex items-center gap-6 text-sm font-medium text-slate-600">
                            <div className="flex items-center gap-2">
                                <div className="flex -space-x-2">
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-br from-green-400 to-blue-400 flex items-center justify-center text-xs text-white font-bold">
                                            {String.fromCharCode(64 + i)}
                                        </div>
                                    ))}
                                </div>
                                <span>2,500+ users</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <span className="text-yellow-500">★★★★★</span>
                                <span>4.9/5 rating</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Interview Dashboard Mockup */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex-1 relative w-full"
                    >
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-white border border-slate-200">
                            {/* Dashboard Mockup */}
                            <div className="p-6 bg-gradient-to-br from-slate-50 to-white">
                                {/* Header */}
                                <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-600 to-blue-600 flex items-center justify-center">
                                            <Mic className="w-5 h-5 text-white" />
                                        </div>
                                        <div>
                                            <div className="text-sm font-semibold text-slate-900">Interview Session</div>
                                            <div className="text-xs text-slate-500">Software Engineer • Medium</div>
                                        </div>
                                    </div>
                                    <div className="w-8 h-8 rounded-full bg-green-100"></div>
                                </div>

                                {/* Stats Cards */}
                                <div className="grid grid-cols-2 gap-4 mb-6">
                                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Award className="w-4 h-4 text-green-600" />
                                            <div className="text-xs text-green-700 font-medium">Overall Score</div>
                                        </div>
                                        <div className="text-3xl font-bold text-green-700">86</div>
                                        <div className="text-xs text-green-600 mt-1">Excellent!</div>
                                    </div>
                                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200">
                                        <div className="flex items-center gap-2 mb-2">
                                            <TrendingUp className="w-4 h-4 text-blue-600" />
                                            <div className="text-xs text-blue-700 font-medium">Questions</div>
                                        </div>
                                        <div className="text-3xl font-bold text-blue-700">5</div>
                                        <div className="text-xs text-blue-600 mt-1">Completed</div>
                                    </div>
                                </div>

                                {/* Evaluation Bars */}
                                <div className="space-y-3 mb-6">
                                    {[
                                        { label: 'Keywords', value: 85, color: 'bg-blue-500' },
                                        { label: 'Clarity', value: 90, color: 'bg-green-500' },
                                        { label: 'Confidence', value: 88, color: 'bg-teal-500' },
                                        { label: 'Structure', value: 82, color: 'bg-cyan-500' }
                                    ].map((metric) => (
                                        <div key={metric.label}>
                                            <div className="flex justify-between text-xs text-slate-600 mb-1">
                                                <span className="font-medium">{metric.label}</span>
                                                <span className="font-bold">{metric.value}</span>
                                            </div>
                                            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                                <div 
                                                    className={`h-full ${metric.color} rounded-full transition-all duration-1000`}
                                                    style={{ width: `${metric.value}%` }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Feedback Section */}
                                <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-4 border border-green-200">
                                    <div className="text-xs font-semibold text-green-900 mb-2">AI Feedback</div>
                                    <div className="space-y-1">
                                        <div className="h-2 bg-green-200 rounded-full w-full"></div>
                                        <div className="h-2 bg-green-200 rounded-full w-4/5"></div>
                                        <div className="h-2 bg-green-200 rounded-full w-3/4"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Decorative background elements */}
                        <div className="absolute -top-12 -right-12 w-64 h-64 bg-green-300/20 rounded-full blur-3xl -z-10"></div>
                        <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -z-10"></div>
                    </motion.div>
                </div>

                {/* Social Proof - Companies */}
                <div className="mt-20 pt-10 border-t border-slate-200">
                    <p className="text-center text-sm text-slate-500 mb-8">Trusted by students and professionals from</p>
                    <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale">
                        {["Google", "Microsoft", "Amazon", "Meta", "Apple", "Netflix", "Tesla"].map((company) => (
                            <span key={company} className="text-xl font-bold text-slate-400">{company}</span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
