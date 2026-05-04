"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { Briefcase, Code, Database, Brain, Users, ChevronRight } from "lucide-react"

const roles = [
  { id: 'Software Engineer', icon: Code, color: 'from-blue-500 to-cyan-500' },
  { id: 'Frontend Developer', icon: Code, color: 'from-teal-500 to-cyan-500' },
  { id: 'Backend Developer', icon: Database, color: 'from-green-500 to-emerald-500' },
  { id: 'Data Scientist', icon: Brain, color: 'from-orange-500 to-red-500' },
  { id: 'Product Manager', icon: Briefcase, color: 'from-blue-500 to-sky-500' },
  { id: 'HR', icon: Users, color: 'from-pink-500 to-rose-500' }
]

const domains = ['Web Development', 'Mobile Development', 'Machine Learning', 'Cloud Computing', 'DevOps', 'Data Engineering']
const difficulties = ['Easy', 'Medium', 'Hard']

export default function InterviewSetup() {
  const router = useRouter()
  const [role, setRole] = useState('')
  const [domain, setDomain] = useState('')
  const [difficulty, setDifficulty] = useState('')

  const handleStart = () => {
    if (role && domain && difficulty) {
      router.push(`/interview?role=${role}&domain=${domain}&difficulty=${difficulty}`)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-green-50 to-blue-50">
      <header className="border-b bg-white/60 backdrop-blur-xl p-4 shadow-sm">
        <div className="container mx-auto flex items-center justify-between">
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-blue-600">
            Prepwise AI
          </span>
          <Button variant="ghost" onClick={() => router.push('/dashboard')}>
            Back to Dashboard
          </Button>
        </div>
      </header>

      <main className="container mx-auto p-6 py-12 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-3">Setup Your Interview</h1>
          <p className="text-slate-600">Customize your AI interview experience</p>
        </div>

        <div className="space-y-8">
          {/* Role Selection */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h2 className="text-xl font-semibold mb-4 text-slate-800">Select Role</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {roles.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setRole(r.id)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    role === r.id
                      ? 'border-green-500 bg-green-50'
                      : 'border-slate-200 hover:border-green-300'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${r.color} flex items-center justify-center mb-2 mx-auto`}>
                    <r.icon className="h-6 w-6 text-white" />
                  </div>
                  <p className="text-sm font-medium text-slate-700">{r.id}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Domain Selection */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h2 className="text-xl font-semibold mb-4 text-slate-800">Select Domain</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {domains.map((d) => (
                <button
                  key={d}
                  onClick={() => setDomain(d)}
                  className={`p-3 rounded-lg border-2 transition-all text-sm font-medium ${
                    domain === d
                      ? 'border-green-500 bg-green-50 text-green-700'
                      : 'border-slate-200 text-slate-600 hover:border-green-300'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Difficulty Selection */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h2 className="text-xl font-semibold mb-4 text-slate-800">Select Difficulty</h2>
            <div className="grid grid-cols-3 gap-4">
              {difficulties.map((d) => (
                <button
                  key={d}
                  onClick={() => setDifficulty(d)}
                  className={`p-4 rounded-lg border-2 transition-all font-medium ${
                    difficulty === d
                      ? 'border-green-500 bg-green-50 text-green-700'
                      : 'border-slate-200 text-slate-600 hover:border-green-300'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <Button
            size="lg"
            className="w-full rounded-xl bg-gradient-to-r from-green-600 to-blue-600 text-lg py-6"
            disabled={!role || !domain || !difficulty}
            onClick={handleStart}
          >
            Start Interview <ChevronRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </main>
    </div>
  )
}
