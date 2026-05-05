"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { BookOpen, TrendingUp, Target, Clock, ArrowUpRight, BarChart3, CheckCircle2, AlertCircle } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"
import ProtectedRoute from "@/components/ProtectedRoute"
import { useEffect, useState } from "react"
import { progressApi } from "@/lib/api"

export default function Dashboard() {
    return (
        <ProtectedRoute>
            <DashboardContent />
        </ProtectedRoute>
    );
}

function DashboardContent() {
    const { user, logout } = useAuth();
    const [analytics, setAnalytics] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAnalytics();
    }, []);

    const fetchAnalytics = async () => {
        try {
            const data = await progressApi.getAnalytics();
            setAnalytics(data.analytics);
        } catch (error) {
            console.error('Failed to fetch analytics:', error);
        } finally {
            setLoading(false);
        }
    };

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
                    <div className="flex items-center gap-4">
                        <Link href="/syllabus">
                            <Button variant="ghost" className="text-slate-600 hover:text-green-600 hover:bg-green-50">
                                <BookOpen className="mr-2 h-4 w-4" /> Syllabus
                            </Button>
                        </Link>
                        <Link href="/analytics">
                            <Button variant="ghost" className="text-slate-600 hover:text-green-600 hover:bg-green-50">
                                <BarChart3 className="mr-2 h-4 w-4" /> Analytics
                            </Button>
                        </Link>
                        <span className="text-sm text-slate-600">Welcome, {user?.name}</span>
                        <Button variant="ghost" className="text-slate-600 hover:text-green-600 hover:bg-green-50" onClick={logout}>
                            Log out
                        </Button>
                    </div>
                </div>
            </header>

            <main className="container mx-auto p-6 pt-10 relative z-10">
                <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>
                        <p className="text-slate-500 mt-1">Track your interview preparation progress</p>
                    </div>
                </div>

                {loading ? (
                    <div className="flex items-center justify-center h-64">
                        <div className="text-slate-400">Loading your progress...</div>
                    </div>
                ) : (
                    <>
                        {/* Readiness Score - Hero Card */}
                        <div className="mb-8 rounded-3xl border border-slate-100 bg-gradient-to-br from-green-500 to-blue-600 p-8 shadow-xl text-white">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h2 className="text-lg font-medium text-green-100 mb-2">Interview Readiness Score</h2>
                                    <div className="text-6xl font-bold mb-2">{analytics?.overview?.readinessScore || 0}%</div>
                                    <p className="text-green-100">
                                        {analytics?.overview?.readinessScore >= 80 ? "You're well prepared! 🎉" :
                                         analytics?.overview?.readinessScore >= 60 ? "Good progress, keep going! 💪" :
                                         "Keep practicing to improve! 📚"}
                                    </p>
                                </div>
                                <div className="hidden md:block">
                                    <Target className="h-32 w-32 text-white/20" />
                                </div>
                            </div>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-10">
                            <StatCard
                                title="Average Score"
                                value={`${analytics?.overview?.averageScore || 0}%`}
                                icon={<TrendingUp className="h-5 w-5 text-green-600" />}
                                change={analytics?.overview?.averageScore >= 70 ? "Great job!" : "Keep improving"}
                                color="bg-green-50"
                            />
                            <StatCard
                                title="Tests Completed"
                                value={analytics?.overview?.testsCompleted || 0}
                                icon={<CheckCircle2 className="h-5 w-5 text-blue-600" />}
                                change={`${analytics?.overview?.testsCompleted || 0} total`}
                                color="bg-blue-50"
                            />
                            <StatCard
                                title="Topics Completed"
                                value={analytics?.overview?.topicsCompleted || 0}
                                icon={<BookOpen className="h-5 w-5 text-purple-600" />}
                                change="Keep learning"
                                color="bg-purple-50"
                            />
                            <StatCard
                                title="Study Streak"
                                value={`${analytics?.overview?.studyStreak || 0} days`}
                                icon={<Clock className="h-5 w-5 text-orange-600" />}
                                change="Stay consistent!"
                                color="bg-orange-50"
                            />
                        </div>

                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {/* Weak Areas */}
                            <div className="rounded-2xl border border-slate-100 bg-white/70 backdrop-blur-md p-6 shadow-sm">
                                <div className="flex items-center gap-2 mb-4">
                                    <AlertCircle className="h-5 w-5 text-orange-600" />
                                    <h2 className="text-lg font-semibold text-slate-900">Areas to Improve</h2>
                                </div>
                                {analytics?.weakAreas?.length > 0 ? (
                                    <ul className="space-y-2">
                                        {analytics.weakAreas.slice(0, 5).map((topic: string, idx: number) => (
                                            <li key={idx} className="text-sm text-slate-600 flex items-center gap-2">
                                                <div className="h-2 w-2 rounded-full bg-orange-400" />
                                                {topic}
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-sm text-slate-400">No weak areas identified yet. Take more tests!</p>
                                )}
                            </div>

                            {/* Strong Areas */}
                            <div className="rounded-2xl border border-slate-100 bg-white/70 backdrop-blur-md p-6 shadow-sm">
                                <div className="flex items-center gap-2 mb-4">
                                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                                    <h2 className="text-lg font-semibold text-slate-900">Strong Areas</h2>
                                </div>
                                {analytics?.strongAreas?.length > 0 ? (
                                    <ul className="space-y-2">
                                        {analytics.strongAreas.slice(0, 5).map((topic: string, idx: number) => (
                                            <li key={idx} className="text-sm text-slate-600 flex items-center gap-2">
                                                <div className="h-2 w-2 rounded-full bg-green-400" />
                                                {topic}
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-sm text-slate-400">Complete more tests to identify your strengths!</p>
                                )}
                            </div>

                            {/* Quick Actions */}
                            <div className="rounded-2xl border border-slate-100 bg-gradient-to-br from-green-500 to-blue-600 p-6 shadow-lg text-white">
                                <h2 className="text-lg font-bold mb-4">Quick Actions</h2>
                                <div className="space-y-3">
                                    <Link href="/syllabus">
                                        <Button variant="secondary" className="w-full bg-white/10 text-white hover:bg-white/20 border-0 justify-start">
                                            <BookOpen className="mr-2 h-4 w-4" />
                                            View Syllabus
                                        </Button>
                                    </Link>
                                    <Link href="/test">
                                        <Button variant="secondary" className="w-full bg-white/10 text-white hover:bg-white/20 border-0 justify-start">
                                            <Target className="mr-2 h-4 w-4" />
                                            Take Practice Test
                                        </Button>
                                    </Link>
                                    <Link href="/analytics">
                                        <Button variant="secondary" className="w-full bg-white/10 text-white hover:bg-white/20 border-0 justify-start">
                                            <BarChart3 className="mr-2 h-4 w-4" />
                                            View Analytics
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Recommendations */}
                        {analytics?.recommendations?.length > 0 && (
                            <div className="mt-8 rounded-2xl border border-slate-100 bg-white/70 backdrop-blur-md p-6 shadow-sm">
                                <h2 className="text-lg font-semibold text-slate-900 mb-4">Recommendations</h2>
                                <div className="space-y-3">
                                    {analytics.recommendations.map((rec: any, idx: number) => (
                                        <div key={idx} className="p-4 rounded-lg bg-slate-50 border border-slate-100">
                                            <p className="text-sm font-medium text-slate-900 mb-1">{rec.message}</p>
                                            <p className="text-xs text-slate-500">{rec.action}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </>
                )}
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
