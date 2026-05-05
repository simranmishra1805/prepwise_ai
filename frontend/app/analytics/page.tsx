"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { BarChart3, ArrowLeft, TrendingUp, TrendingDown, Target, BookOpen, Loader2 } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"
import ProtectedRoute from "@/components/ProtectedRoute"
import { useEffect, useState } from "react"
import { progressApi } from "@/lib/api"

export default function AnalyticsPage() {
    return (
        <ProtectedRoute>
            <AnalyticsContent />
        </ProtectedRoute>
    );
}

function AnalyticsContent() {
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
                    <div className="flex items-center gap-4">
                        <Link href="/dashboard">
                            <Button variant="ghost" size="sm">
                                <ArrowLeft className="h-4 w-4" />
                            </Button>
                        </Link>
                        <div className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-green-600 to-blue-600 flex items-center justify-center text-white font-bold">P</div>
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-blue-600">
                                Prepwise AI
                            </span>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-sm text-slate-600">{user?.name}</span>
                        <Button variant="ghost" className="text-slate-600 hover:text-green-600 hover:bg-green-50" onClick={logout}>
                            Log out
                        </Button>
                    </div>
                </div>
            </header>

            <main className="container mx-auto p-6 pt-10 relative z-10 max-w-7xl">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-2">Performance Analytics</h1>
                    <p className="text-slate-500">Detailed insights into your preparation progress</p>
                </div>

                {loading ? (
                    <div className="flex items-center justify-center h-64">
                        <Loader2 className="h-8 w-8 animate-spin text-green-600" />
                    </div>
                ) : (
                    <>
                        {/* Overview Stats */}
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
                            <Card className="p-6">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm font-medium text-slate-500">Readiness Score</span>
                                    <Target className="h-5 w-5 text-green-600" />
                                </div>
                                <div className="text-3xl font-bold text-slate-900">{analytics?.overview?.readinessScore || 0}%</div>
                                <p className="text-xs text-slate-500 mt-1">Overall preparation level</p>
                            </Card>

                            <Card className="p-6">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm font-medium text-slate-500">Average Score</span>
                                    <TrendingUp className="h-5 w-5 text-blue-600" />
                                </div>
                                <div className="text-3xl font-bold text-slate-900">{analytics?.overview?.averageScore || 0}%</div>
                                <p className="text-xs text-slate-500 mt-1">Across all tests</p>
                            </Card>

                            <Card className="p-6">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm font-medium text-slate-500">Tests Completed</span>
                                    <BarChart3 className="h-5 w-5 text-purple-600" />
                                </div>
                                <div className="text-3xl font-bold text-slate-900">{analytics?.overview?.testsCompleted || 0}</div>
                                <p className="text-xs text-slate-500 mt-1">Practice tests taken</p>
                            </Card>

                            <Card className="p-6">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm font-medium text-slate-500">Study Streak</span>
                                    <BookOpen className="h-5 w-5 text-orange-600" />
                                </div>
                                <div className="text-3xl font-bold text-slate-900">{analytics?.overview?.studyStreak || 0}</div>
                                <p className="text-xs text-slate-500 mt-1">Consecutive days</p>
                            </Card>
                        </div>

                        <div className="grid gap-6 lg:grid-cols-2 mb-8">
                            {/* Recent Tests */}
                            <Card className="p-6">
                                <h2 className="text-lg font-semibold text-slate-900 mb-4">Recent Tests</h2>
                                {analytics?.performance?.recentTests?.length > 0 ? (
                                    <div className="space-y-3">
                                        {analytics.performance.recentTests.map((test: any, idx: number) => (
                                            <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-slate-50">
                                                <div className="flex-1">
                                                    <p className="text-sm font-medium text-slate-900">{test.title}</p>
                                                    <p className="text-xs text-slate-500">
                                                        {new Date(test.date).toLocaleDateString()}
                                                    </p>
                                                </div>
                                                <div className={`text-lg font-bold ${
                                                    test.score >= 80 ? 'text-green-600' :
                                                    test.score >= 60 ? 'text-yellow-600' :
                                                    'text-red-600'
                                                }`}>
                                                    {test.score}%
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-8 text-slate-400">
                                        No tests completed yet
                                    </div>
                                )}
                            </Card>

                            {/* Topic-wise Performance */}
                            <Card className="p-6">
                                <h2 className="text-lg font-semibold text-slate-900 mb-4">Topic-wise Performance</h2>
                                {analytics?.performance?.topicWiseScores?.length > 0 ? (
                                    <div className="space-y-4">
                                        {analytics.performance.topicWiseScores.map((topic: any, idx: number) => (
                                            <div key={idx}>
                                                <div className="flex items-center justify-between mb-2">
                                                    <span className="text-sm font-medium text-slate-700">{topic.topic}</span>
                                                    <span className={`text-sm font-bold ${
                                                        topic.averageScore >= 80 ? 'text-green-600' :
                                                        topic.averageScore >= 60 ? 'text-yellow-600' :
                                                        'text-red-600'
                                                    }`}>
                                                        {topic.averageScore}%
                                                    </span>
                                                </div>
                                                <div className="w-full bg-slate-200 rounded-full h-2">
                                                    <div 
                                                        className={`h-2 rounded-full ${
                                                            topic.averageScore >= 80 ? 'bg-green-600' :
                                                            topic.averageScore >= 60 ? 'bg-yellow-600' :
                                                            'bg-red-600'
                                                        }`}
                                                        style={{ width: `${topic.averageScore}%` }}
                                                    />
                                                </div>
                                                <p className="text-xs text-slate-500 mt-1">{topic.testsCount} tests</p>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-8 text-slate-400">
                                        No topic data available yet
                                    </div>
                                )}
                            </Card>
                        </div>

                        <div className="grid gap-6 lg:grid-cols-2 mb-8">
                            {/* Weak Areas */}
                            <Card className="p-6">
                                <div className="flex items-center gap-2 mb-4">
                                    <TrendingDown className="h-5 w-5 text-red-600" />
                                    <h2 className="text-lg font-semibold text-slate-900">Areas Needing Improvement</h2>
                                </div>
                                {analytics?.weakAreas?.length > 0 ? (
                                    <ul className="space-y-2">
                                        {analytics.weakAreas.map((topic: string, idx: number) => (
                                            <li key={idx} className="flex items-center gap-3 p-3 rounded-lg bg-red-50 border border-red-100">
                                                <div className="h-2 w-2 rounded-full bg-red-500 flex-shrink-0" />
                                                <span className="text-sm text-slate-700">{topic}</span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <div className="text-center py-8 text-slate-400">
                                        No weak areas identified! Great job! 🎉
                                    </div>
                                )}
                            </Card>

                            {/* Strong Areas */}
                            <Card className="p-6">
                                <div className="flex items-center gap-2 mb-4">
                                    <TrendingUp className="h-5 w-5 text-green-600" />
                                    <h2 className="text-lg font-semibold text-slate-900">Strong Areas</h2>
                                </div>
                                {analytics?.strongAreas?.length > 0 ? (
                                    <ul className="space-y-2">
                                        {analytics.strongAreas.map((topic: string, idx: number) => (
                                            <li key={idx} className="flex items-center gap-3 p-3 rounded-lg bg-green-50 border border-green-100">
                                                <div className="h-2 w-2 rounded-full bg-green-500 flex-shrink-0" />
                                                <span className="text-sm text-slate-700">{topic}</span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <div className="text-center py-8 text-slate-400">
                                        Complete more tests to identify your strengths
                                    </div>
                                )}
                            </Card>
                        </div>

                        {/* Recommendations */}
                        {analytics?.recommendations?.length > 0 && (
                            <Card className="p-6">
                                <h2 className="text-lg font-semibold text-slate-900 mb-4">Personalized Recommendations</h2>
                                <div className="grid gap-4 md:grid-cols-2">
                                    {analytics.recommendations.map((rec: any, idx: number) => (
                                        <div key={idx} className={`p-4 rounded-lg border-2 ${
                                            rec.type === 'ready' ? 'border-green-200 bg-green-50' :
                                            rec.type === 'focus' ? 'border-orange-200 bg-orange-50' :
                                            rec.type === 'weak-areas' ? 'border-red-200 bg-red-50' :
                                            'border-blue-200 bg-blue-50'
                                        }`}>
                                            <p className="text-sm font-medium text-slate-900 mb-2">{rec.message}</p>
                                            <p className="text-xs text-slate-600">{rec.action}</p>
                                        </div>
                                    ))}
                                </div>
                            </Card>
                        )}

                        {/* Score Trend Chart (Simple visualization) */}
                        {analytics?.performance?.scoresTrend?.length > 0 && (
                            <Card className="p-6 mt-8">
                                <h2 className="text-lg font-semibold text-slate-900 mb-4">Score Trend</h2>
                                <div className="flex items-end justify-between h-48 gap-2">
                                    {analytics.performance.scoresTrend.map((item: any, idx: number) => (
                                        <div key={idx} className="flex-1 flex flex-col items-center">
                                            <div className="w-full bg-slate-200 rounded-t-lg relative" style={{ height: '100%' }}>
                                                <div 
                                                    className={`absolute bottom-0 w-full rounded-t-lg ${
                                                        item.score >= 80 ? 'bg-green-500' :
                                                        item.score >= 60 ? 'bg-yellow-500' :
                                                        'bg-red-500'
                                                    }`}
                                                    style={{ height: `${item.score}%` }}
                                                />
                                            </div>
                                            <span className="text-xs text-slate-500 mt-2">{item.score}%</span>
                                        </div>
                                    ))}
                                </div>
                                <p className="text-xs text-slate-500 text-center mt-4">Last 10 tests</p>
                            </Card>
                        )}
                    </>
                )}
            </main>
        </div>
    );
}
