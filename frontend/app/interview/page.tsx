"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { useSearchParams, useRouter } from "next/navigation"
import { Mic, MicOff, Send, TrendingUp, MessageSquare, X } from "lucide-react"

type Message = {
    role: 'user' | 'assistant'
    content: string
}

type Evaluation = {
    keywordRelevance: number
    clarity: number
    confidence: number
    structure: number
    overallScore: number
    feedback: string
    strengths: string[]
    weaknesses: string[]
    suggestedAnswer?: string
}

export default function InterviewPage() {
    const searchParams = useSearchParams()
    const router = useRouter()
    const [messages, setMessages] = useState<Message[]>([])
    const [isListening, setIsListening] = useState(false)
    const [transcript, setTranscript] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [interviewStarted, setInterviewStarted] = useState(false)
    const [sessionId, setSessionId] = useState<string | null>(null)
    const [currentQuestion, setCurrentQuestion] = useState("")
    const [lastEvaluation, setLastEvaluation] = useState<Evaluation | null>(null)
    const [showFeedback, setShowFeedback] = useState(false)

    const role = searchParams.get('role') || 'Software Engineer'
    const domain = searchParams.get('domain') || 'Web Development'
    const difficulty = searchParams.get('difficulty') || 'Medium'

    const recognitionRef = useRef<any>(null)

    useEffect(() => {
        if (typeof window !== 'undefined' && 'webkitSpeechRecognition' in window) {
            // @ts-ignore
            const recognition = new window.webkitSpeechRecognition()
            recognition.continuous = true
            recognition.interimResults = true
            recognition.lang = 'en-US'

            recognition.onresult = (event: any) => {
                let interimTranscript = ''
                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    if (event.results[i].isFinal) {
                        setTranscript((prev) => prev + event.results[i][0].transcript + ' ')
                    } else {
                        interimTranscript += event.results[i][0].transcript
                    }
                }
            }

            recognitionRef.current = recognition
        }

        // Auto-start interview if params are present
        if (role && domain && difficulty && !interviewStarted) {
            startInterview()
        }
    }, [])

    const startInterview = async () => {
        setInterviewStarted(true)
        setIsLoading(true)
        try {
            const res = await fetch('http://localhost:5000/api/ai/start', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    role, 
                    domain, 
                    difficulty,
                    userId: '000000000000000000000000' // Mock user ID
                })
            })
            const data = await res.json()
            setSessionId(data.sessionId)
            setCurrentQuestion(data.message)
            setMessages([{ role: 'assistant', content: data.message }])
            speak(data.message)
        } catch (error) {
            console.error("Start Failed", error)
        } finally {
            setIsLoading(false)
        }
    }

    const toggleListening = () => {
        if (isListening) {
            recognitionRef.current?.stop()
            setIsListening(false)
        } else {
            recognitionRef.current?.start()
            setIsListening(true)
        }
    }

    const handleSubmitAnswer = async () => {
        if (!transcript || !sessionId) return

        const userAnswer = transcript
        setMessages((prev) => [...prev, { role: 'user', content: userAnswer }])
        setTranscript("")
        setIsLoading(true)
        recognitionRef.current?.stop()
        setIsListening(false)

        try {
            const res = await fetch('http://localhost:5000/api/ai/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    sessionId,
                    userAnswer,
                    currentQuestion
                })
            })
            const data = await res.json()
            
            // Store evaluation
            setLastEvaluation(data.evaluation)
            setShowFeedback(true)
            
            // Update messages and question
            setCurrentQuestion(data.message)
            setMessages((prev) => [...prev, { role: 'assistant', content: data.message }])
            speak(data.message)
        } catch (error) {
            console.error("Chat Failed", error)
        } finally {
            setIsLoading(false)
        }
    }

    const endInterview = async () => {
        if (!sessionId) return
        
        try {
            await fetch('http://localhost:5000/api/ai/end', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ sessionId })
            })
            router.push('/dashboard')
        } catch (error) {
            console.error("End Failed", error)
        }
    }

    const speak = (text: string) => {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text)
            window.speechSynthesis.speak(utterance)
        }
    }

    return (
        <div className="flex min-h-screen flex-col bg-gradient-to-br from-slate-50 via-green-50 to-blue-50">
            <header className="border-b bg-white/60 backdrop-blur-xl p-4 shadow-sm">
                <div className="container mx-auto flex items-center justify-between">
                    <div>
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-blue-600">
                            Interview Session
                        </span>
                        <p className="text-xs text-slate-500">{role} • {domain} • {difficulty}</p>
                    </div>
                    <Button variant="outline" size="sm" onClick={endInterview}>
                        End Interview
                    </Button>
                </div>
            </header>

            <main className="container mx-auto flex flex-1 flex-col p-4 md:p-8 gap-4">
                {/* Chat Area */}
                <div className="flex-1 space-y-4 overflow-y-auto rounded-2xl bg-white/70 backdrop-blur-sm p-6 shadow-lg" style={{ maxHeight: '55vh' }}>
                    {!interviewStarted ? (
                        <div className="flex h-full flex-col items-center justify-center space-y-4">
                            <p className="text-center text-gray-500">Preparing your interview...</p>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {messages.map((msg, idx) => (
                                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[80%] rounded-2xl p-4 ${msg.role === 'user'
                                            ? 'bg-gradient-to-r from-green-600 to-blue-600 text-white'
                                            : 'bg-white border border-slate-200 text-gray-800'
                                        }`}>
                                        <p className="text-sm">{msg.content}</p>
                                    </div>
                                </div>
                            ))}
                            {isLoading && (
                                <div className="flex justify-start">
                                    <div className="bg-white border border-slate-200 rounded-2xl p-4">
                                        <div className="flex gap-2">
                                            <div className="w-2 h-2 bg-green-600 rounded-full animate-bounce" />
                                            <div className="w-2 h-2 bg-green-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                                            <div className="w-2 h-2 bg-green-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Feedback Panel */}
                {showFeedback && lastEvaluation && (
                    <div className="rounded-2xl bg-white/70 backdrop-blur-sm p-6 shadow-lg border-2 border-green-200">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                                <TrendingUp className="h-5 w-5 text-green-600" />
                                <h3 className="font-semibold text-slate-800">Answer Evaluation</h3>
                            </div>
                            <Button variant="ghost" size="sm" onClick={() => setShowFeedback(false)}>
                                <X className="h-4 w-4" />
                            </Button>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                            <ScoreCard label="Keywords" score={lastEvaluation.keywordRelevance} />
                            <ScoreCard label="Clarity" score={lastEvaluation.clarity} />
                            <ScoreCard label="Confidence" score={lastEvaluation.confidence} />
                            <ScoreCard label="Structure" score={lastEvaluation.structure} />
                        </div>

                        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-4 mb-3">
                            <p className="text-2xl font-bold text-center text-green-700">
                                Overall Score: {lastEvaluation.overallScore}/100
                            </p>
                        </div>

                        <div className="space-y-2 text-sm">
                            <p className="text-slate-700">{lastEvaluation.feedback}</p>
                            {lastEvaluation.strengths.length > 0 && (
                                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                                    <p className="font-medium text-green-800 mb-1">Strengths:</p>
                                    <ul className="list-disc list-inside text-green-700 space-y-1">
                                        {lastEvaluation.strengths.map((s, i) => <li key={i}>{s}</li>)}
                                    </ul>
                                </div>
                            )}
                            {lastEvaluation.weaknesses.length > 0 && (
                                <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                                    <p className="font-medium text-orange-800 mb-1">Areas to Improve:</p>
                                    <ul className="list-disc list-inside text-orange-700 space-y-1">
                                        {lastEvaluation.weaknesses.map((w, i) => <li key={i}>{w}</li>)}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Input Area */}
                {interviewStarted && (
                    <div className="rounded-2xl bg-white/70 backdrop-blur-sm p-6 shadow-lg">
                        <div className="mb-4 rounded-xl border-2 border-slate-200 bg-white p-4 min-h-[80px]">
                            <p className="text-gray-600 text-sm">
                                {transcript || "Click the microphone to start speaking..."}
                            </p>
                        </div>

                        <div className="flex items-center justify-center gap-4">
                            <Button
                                variant={isListening ? "destructive" : "default"}
                                size="lg"
                                className="rounded-full h-16 w-16 shadow-lg"
                                onClick={toggleListening}
                            >
                                {isListening ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
                            </Button>

                            <Button
                                size="lg"
                                className="rounded-full h-16 w-16 px-0 shadow-lg bg-gradient-to-r from-green-600 to-blue-600"
                                disabled={!transcript || isLoading}
                                onClick={handleSubmitAnswer}
                            >
                                <Send className="h-6 w-6" />
                            </Button>
                        </div>
                        <p className="mt-4 text-center text-sm text-slate-500">
                            {isListening ? "🎤 Listening..." : "Click mic to speak your answer"}
                        </p>
                    </div>
                )}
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
