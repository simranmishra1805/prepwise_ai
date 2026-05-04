"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { Calendar, TrendingUp, Clock, ChevronRight, Award } from "lucide-react"

type Session = {
  _id: string
  role: string
  domain: string
  difficulty: string
  overallScore: number
  status: string
  createdAt: string
  questions: any[]
}

export default function HistoryPage() {
  const router = useRouter()
  const [sessions, setSessions] = useState<Session[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchHistory()
  }, [])

  const fetchHistory = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/ai/history/000000000000000000000000')
      const data = await res.json()
      setSessions(data.sessions || [])
    } catch (error) {
      console.error('Failed to fetch history:', error)
    } finally {
      setLoading(false)
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-50'
    if (score >= 60) return 'text-yellow-600 bg-yellow-50'
    return 'text-red-600 bg-red-50'
  }

  const getDifficultyColor = (difficulty: string) => {
    if (difficulty === 'Hard') return 'bg-red-100 text-red-700'
    if (difficulty === 'Medium') return 'bg-yellow-100 text-yellow-700'
    return 'bg-green-100 text-green-700'
  }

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
          <Button variant="ghost" onClick={() => router.push('/dashboard')}>
            Back to Dashboard
          </Button>
        </div>
      </header>

      <main className="container mx-auto p-6 py-12 max-w-5xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Interview History</h1>
          <p className="text-slate-600">Review your past interview sessions and track your progress</p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-green-600 border-r-transparent"></div>
            <p className="mt-4 text-slate-600">Loading your history...</p>
          </div>
        ) : sessions.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center shadow-lg">
            <Award className="h-16 w-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-slate-700 mb-2">No interviews yet</h3>
            <p className="text-slate-500 mb-6">Start your first interview to see your history here</p>
            <Button onClick={() => router.push('/interview/setup')} className="bg-gradient-to-r from-green-600 to-blue-600">
              Start Interview
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {sessions.map((session) => (
              <div
                key={session._id}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all cursor-pointer border border-slate-100"
                onClick={() => router.push(`/session/${session._id}`)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-slate-900">{session.role}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(session.difficulty)}`}>
                        {session.difficulty}
                      </span>
                      {session.status === 'completed' && (
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                          Completed
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-600">{session.domain}</p>
                  </div>
                  
                  <div className={`text-center px-4 py-2 rounded-xl ${getScoreColor(session.overallScore)}`}>
                    <div className="text-2xl font-bold">{session.overallScore}</div>
                    <div className="text-xs">Score</div>
                  </div>
                </div>

                <div className="flex items-center gap-6 text-sm text-slate-500">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {new Date(session.createdAt).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {session.questions.filter(q => q.answer).length} questions answered
                  </div>
                  <div className="ml-auto">
                    <ChevronRight className="h-5 w-5 text-slate-400" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {sessions.length > 0 && (
          <div className="mt-8 bg-gradient-to-r from-green-500 to-blue-600 rounded-2xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold mb-1">Keep Practicing!</h3>
                <p className="text-green-100 text-sm">
                  You've completed {sessions.filter(s => s.status === 'completed').length} interview sessions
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
        )}
      </main>
    </div>
  )
}
