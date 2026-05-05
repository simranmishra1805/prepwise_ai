"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, TrendingUp, ArrowLeft, Award, Target } from "lucide-react"
import { interviewApi } from "@/lib/api"
import ProtectedRoute from "@/components/ProtectedRoute"

type Question = {
    question: string
    answer: string
    evaluation: {
        keywordRelevance: number
        clarity: number
        confidence: number
        structure: number
        overallScore: number
        feedback: string
        strengths: string[]
        weaknesses: string[]
    }
    timestamp: string
}

type Session = {
    _id: string
    role: string
    domain: string
    difficulty: string
    overallScore: number
    status: string
    createdAt: string
    completedAt?: string
    questions: Question[]
}

export default function SessionDetailsPage() {
    return (
        <ProtectedRoute>
            <SessionDetailsContent />
        </ProtectedRoute>
    );
}

function SessionDetailsContent() {
    const params = useParams()
    const router = useRouter()
    const [session, setSession] = useState<Session | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        fetchSessionDetails()
    }, [params.sessionId])

    const fetchSessionDetails = async () => {
        try {
            const data = await interviewApi.getSession(params.sessionId as string)
            setSession(data.session)
        } catch (error: any) {
            console.error('Failed to fetch session:', error)
            setError(error.message || 'Failed to load session details')
        } finally {
            setLoading(false)
        }
    }

    const getScoreColor = (score: number) => {
        if (score >= 80) return 'text-green-600 bg-green-50 border-green-200'
        if (score >= 60) return 'text-yellow-600 bg-yellow-50 border-yellow-200'
        return 'text-red-600 bg-red-50 border-red-200'
    }

    const getDifficultyColor = (difficulty: string) => {
        if (difficulty === 'Hard') return 'bg-red-100 text-red-700'
        if (difficulty === 'Medium') return 'bg-yellow-100 text-yellow-700'
        return 'bg-green-100 text-green-700'
    }

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-green-50 to-blue-50">
                <div className="text-center">
                    <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-green-600 border-r-transparent"></div>
                    <p className="mt-4 text-slate-600">Loading session details...</p>
                </div>
            </div>
        )
    }

    if (error || !session) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-green-50 to-blue-50 p-6">
                <div className="container mx-auto max-w-4xl">
                    <div className="bg-white rounded-2xl p-12 text-center shadow-lg">
                        <Award className="h-16 w-16 text-red-300 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-slate-700 mb-2">Session Not Found</h3>
                        <p className="text-slate-500 mb-6">{error || 'Unable to load session details'}</p>
                        <Button onClick={() => router.push('/history')} className="bg-gradient-to-r from-green-600 to-blue-600">
                            <ArrowLeft className="mr-2 h-4 w-4" /> Back to History
                        </Button>
                    </div>
                </div>
            </div>
        )
    }

    const answeredQuestions = session.questions.filter(q => q.answer)

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-green-50 to-blue-50">
            <header className="sticky top-0 z-50 border-b border-white/20 bg-white/60 backdrop-blur-xl">
                <div className="container mx-auto flex h-16 items-center justify-between px-6">
                    <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-green-600 to-blue-600 flex items-center justify-center text-white font-bold">P</div>
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-blue-600">
                            Prepwise AI
                        </span>
                    </div>
                    <Button variant="ghost" onClick={() => router.push('/history')}>
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to History
                    </Button>
                </div>
            </header>

            <main className="container mx-auto p-6 py-12 max-w-5xl">
                {/* Session Header */}
                <div className="bg-white rounded-2xl p-8 shadow-lg mb-6">
                    <div className="flex items-start justify-between mb-6">
                        <div className="flex-1">
                            <div className="flex items-center gap-3 mb-3">
                                <h1 className="text-3xl font-bold text-slate-900">{session.role}</h1>
                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(session.difficulty)}`}>
                                    {session.difficulty}
                                </span>
                                {session.status === 'completed' && (
                                    <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-700">
                                        Completed
                                    </span>
                                )}
                            </div>
                            <p className="text-lg text-slate-600 mb-4">{session.domain}</p>
                            
                            <div className="flex items-center gap-6 text-sm text-slate-500">
                                <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4" />
                                    {new Date(session.createdAt).toLocaleDateString('en-US', { 
                                        month: 'long', 
                                        day: 'numeric', 
                                        year: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })}
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock className="h-4 w-4" />
                                    {answeredQuestions.length} questions answered
                                </div>
                            </div>
                        </div>
                        
                        <div className={`text-center px-6 py-4 rounded-2xl ${getScoreColor(session.overallScore)}`}>
                            <div className="text-4xl font-bold mb-1">{session.overallScore}</div>
                            <div className="text-sm font-medium">Overall Score</div>
                        </div>
                    </div>
                </div>

                {/* Questions and Evaluations */}
                <div className="space-y-6">
                    {answeredQuestions.map((q, index) => (
                        <div key={index} className="bg-white rounded-2xl p-6 shadow-lg">
                            <div className="flex items-start gap-4 mb-4">
                                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-green-600 to-blue-600 flex items-center justify-center text-white font-bold">
                                    {index + 1}
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-semibold text-slate-900 mb-2">Question</h3>
                                    <p className="text-slate-700 mb-4">{q.question}</p>
                                    
                                    <h3 className="font-semibold text-slate-900 mb-2">Your Answer</h3>
                                    <p className="text-slate-600 bg-slate-50 rounded-lg p-4 mb-4">{q.answer}</p>

                                    {q.evaluation && (
                                        <>
                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                                                <ScoreCard label="Keywords" score={q.evaluation.keywordRelevance} />
                                                <ScoreCard label="Clarity" score={q.evaluation.clarity} />
                                                <ScoreCard label="Confidence" score={q.evaluation.confidence} />
                                                <ScoreCard label="Structure" score={q.evaluation.structure} />
                                            </div>

                                            <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-4 mb-3">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <Target className="h-5 w-5 text-green-600" />
                                                    <span className="font-semibold text-slate-900">Score: {q.evaluation.overallScore}/100</span>
                                                </div>
                                                <p className="text-sm text-slate-700">{q.evaluation.feedback}</p>
                                            </div>

                                            {q.evaluation.strengths && q.evaluation.strengths.length > 0 && (
                                                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-3">
                                                    <p className="font-medium text-green-800 mb-2">✓ Strengths:</p>
                                                    <ul className="list-disc list-inside text-sm text-green-700 space-y-1">
                                                        {q.evaluation.strengths.map((s, i) => <li key={i}>{s}</li>)}
                                                    </ul>
                                                </div>
                                            )}

                                            {q.evaluation.weaknesses && q.evaluation.weaknesses.length > 0 && (
                                                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                                                    <p className="font-medium text-orange-800 mb-2">→ Areas to Improve:</p>
                                                    <ul className="list-disc list-inside text-sm text-orange-700 space-y-1">
                                                        {q.evaluation.weaknesses.map((w, i) => <li key={i}>{w}</li>)}
                                                    </ul>
                                                </div>
                                            )}
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Summary */}
                <div className="mt-8 bg-gradient-to-r from-green-500 to-blue-600 rounded-2xl p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-lg font-semibold mb-1">Session Complete!</h3>
                            <p className="text-green-100 text-sm">
                                You answered {answeredQuestions.length} questions with an average score of {session.overallScore}/100
                            </p>
                        </div>
                        <Button 
                            variant="secondary" 
                            className="bg-white/10 text-white hover:bg-white/20 border-0"
                            onClick={() => router.push('/interview/setup')}
                        >
                            Start New Interview
                        </Button>
                    </div>
                </div>
            </main>
        </div>
    )
}

function ScoreCard({ label, score }: { label: string; score: number }) {
    const getColor = (score: number) => {
        if (score >= 80) return 'text-green-600 bg-green-50 border-green-200'
        if (score >= 60) return 'text-yellow-600 bg-yellow-50 border-yellow-200'
        return 'text-red-600 bg-red-50 border-red-200'
    }

    return (
        <div className={`rounded-lg border p-3 ${getColor(score)}`}>
            <p className="text-xs font-medium mb-1">{label}</p>
            <p className="text-xl font-bold">{score}</p>
        </div>
    )
}
