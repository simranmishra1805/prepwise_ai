"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Play, TrendingUp, Calendar, Clock, ArrowUpRight, History } from "lucide-react"

export default function Dashboard() {
    return (
        <div className="min-h-screen bg-slate-50 relative overflow-hidden">
            <div className="absolute top-[-10%] left-[20%] h-[500px] w-[500px] rounded-full bg-green-400/20 blur-[100px] pointer-events-none" />
            <div className="absolute top-[10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-blue-400/20 blur-[120px] pointer-events-none" />

            <header className="sticky top-0 z-50 border-b border-white/20 bg-white/60 backdrop-blur-xl">
                <div className="container mx-auto flex h-16 items-center justify-between px-6">
                    <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-green-600 to-blue-600 flex items-center justify-center text-white font-bold">P</div>
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-blue-600">
                            Prepwise AI
                        </span>
                    </div>
                    <Button variant="ghost" className="text-slate-600 hover:text-green-600 hover:bg-green-50">Log out</Button>
                </div>
            </header>

            <main className="container mx-auto p-6 pt-10 relative z-10">
                <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>
                        <p className="text-slate-500 mt-1">Welcome back! Ready to ace your next interview?</p>
                    </div>

                    <div className="flex gap-3">
                        <Link href="/history">
                            <Button variant="outline" size="lg" className="rounded-full">
                                <History className="mr-2 h-4 w-4" /> View History
                            </Button>
                        </Link>
                        <Link href="/interview/setup">
                            <Button size="lg" className="rounded-full shadow-lg shadow-green-500/20 hover:shadow-green-500/30 transition-all bg-gradient-to-r from-green-600 to-blue-600">
                                <Play className="mr-2 h-4 w-4 fill-white" /> Start New Interview
                            </Button>
                        </Link>
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-10">
                    {/* Stats Cards */}
                    <StatCard
                        title="Interviews Completed"
                        value="12"
                        icon={<Clock className="h-5 w-5 text-green-600" />}
                        change="+2 this week"
                        color="bg-green-50"
                    />
                    <StatCard
                        title="Average Score"
                        value="85%"
                        icon={<TrendingUp className="h-5 w-5 text-green-600" />}
                        change="+5% improvement"
                        color="bg-green-50"
                    />
                    <StatCard
                        title="Practice Hours"
                        value="4.5"
                        icon={<Calendar className="h-5 w-5 text-blue-600" />}
                        change="Keep it up!"
                        color="bg-blue-50"
                    />
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {/* Recent Activity or History Placeholder */}
                    <div className="col-span-2 rounded-2xl border border-slate-100 bg-white/70 backdrop-blur-md p-6 shadow-sm">
                        <h2 className="mb-4 text-lg font-semibold text-slate-900">Recent Feedback</h2>
                        <div className="flex h-48 items-center justify-center rounded-xl bg-slate-50 border border-slate-100 border-dashed text-slate-400">
                            No interviews yet. Start one to see detailed feedback!
                        </div>
                    </div>

                    {/* Tips or Quick Actions */}
                    <div className="rounded-2xl border border-slate-100 bg-gradient-to-br from-green-500 to-blue-600 p-6 shadow-lg text-white">
                        <h2 className="text-lg font-bold mb-2">Pro Tip</h2>
                        <p className="text-green-100 text-sm mb-4">
                            Speak clearly and at a moderate pace. Our AI analyzes your tone and confidence levels.
                        </p>
                        <Button variant="secondary" className="w-full bg-white/10 text-white hover:bg-white/20 border-0">
                            View More Tips
                        </Button>
                    </div>
                </div>
            </main>
        </div>
    )
}

function StatCard({ title, value, icon, change, color }: any) {
    return (
        <div className="rounded-2xl border border-slate-100 bg-white/70 backdrop-blur-sm p-6 shadow-sm transition-all hover:shadow-md hover:border-green-100 cursor-pointer">
            <div className="flex items-center justify-between pb-2">
                <span className="text-sm font-medium text-slate-500">{title}</span>
                <div className={`p-2 rounded-lg ${color}`}>{icon}</div>
            </div>
            <div className="text-2xl font-bold text-slate-900">{value}</div>
            <p className="text-xs text-slate-500 mt-1 flex items-center">
                {change.includes('+') ? <ArrowUpRight className="h-3 w-3 mr-1 text-green-500" /> : null}
                {change}
            </p>
        </div>
    )
}
