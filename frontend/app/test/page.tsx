"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { Target, ArrowLeft, Loader2, CheckCircle2, XCircle, Clock } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"
import ProtectedRoute from "@/components/ProtectedRoute"
import { useEffect, useState } from "react"
import { testApi } from "@/lib/api"

export default function TestPage() {
    return (
        <ProtectedRoute>
            <TestContent />
        </ProtectedRoute>
    );
}

function TestContent() {
    const { user, logout } = useAuth();
    const [tests, setTests] = useState<any[]>([]);
    const [currentTest, setCurrentTest] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [generating, setGenerating] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        topic: '',
        difficulty: 'intermediate',
        questionCount: 10
    });
    const [answers, setAnswers] = useState<number[]>([]);
    const [startTime, setStartTime] = useState<number>(0);
    const [showResults, setShowResults] = useState(false);
    const [results, setResults] = useState<any>(null);

    useEffect(() => {
        fetchTests();
    }, []);

    const fetchTests = async () => {
        try {
            const data = await testApi.getTests();
            setTests(data.tests || []);
        } catch (error) {
            console.error('Failed to fetch tests:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleGenerate = async (e: React.FormEvent) => {
        e.preventDefault();
        setGenerating(true);
        try {
            const data = await testApi.generate(formData);
            setCurrentTest(data.test);
            setAnswers(new Array(data.test.questions.length).fill(-1));
            setStartTime(Date.now());
            setShowForm(false);
            setShowResults(false);
        } catch (error) {
            console.error('Failed to generate test:', error);
            alert('Failed to generate test. Please try again.');
        } finally {
            setGenerating(false);
        }
    };

    const handleSubmit = async () => {
        if (answers.includes(-1)) {
            if (!confirm('You have unanswered questions. Submit anyway?')) {
                return;
            }
        }

        const timeSpent = Math.floor((Date.now() - startTime) / 1000);
        
        try {
            const data = await testApi.submit({
                testId: currentTest._id,
                answers,
                timeSpent
            });
            setResults(data);
            setShowResults(true);
            await fetchTests();
        } catch (error) {
            console.error('Failed to submit test:', error);
            alert('Failed to submit test. Please try again.');
        }
    };

    const handleAnswerChange = (questionIndex: number, answerIndex: number) => {
        const newAnswers = [...answers];
        newAnswers[questionIndex] = answerIndex;
        setAnswers(newAnswers);
    };

    const startNewTest = () => {
        setCurrentTest(null);
        setShowForm(true);
        setShowResults(false);
        setResults(null);
    };

    const viewTestDetails = async (testId: string) => {
        try {
            const data = await testApi.getTestDetails(testId);
            setCurrentTest(data.test);
            setShowResults(true);
            setResults({
                test: data.test,
                score: data.test.score,
                correctAnswers: data.test.correctAnswers,
                totalQuestions: data.test.totalQuestions
            });
        } catch (error) {
            console.error('Failed to fetch test details:', error);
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

            <main className="container mx-auto p-6 pt-10 relative z-10 max-w-6xl">
                {!currentTest && !showForm ? (
                    <>
                        <div className="mb-8 flex items-center justify-between">
                            <div>
                                <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-2">Practice Tests</h1>
                                <p className="text-slate-500">Test your knowledge with AI-generated questions</p>
                            </div>
                            <Button 
                                onClick={() => setShowForm(true)}
                                className="bg-gradient-to-r from-green-600 to-blue-600"
                            >
                                <Target className="mr-2 h-4 w-4" />
                                New Test
                            </Button>
                        </div>

                        {loading ? (
                            <div className="flex items-center justify-center h-64">
                                <Loader2 className="h-8 w-8 animate-spin text-green-600" />
                            </div>
                        ) : tests.length === 0 ? (
                            <Card className="p-12 text-center">
                                <Target className="h-16 w-16 mx-auto mb-4 text-slate-300" />
                                <h3 className="text-xl font-semibold text-slate-900 mb-2">No tests yet</h3>
                                <p className="text-slate-500 mb-6">Generate your first practice test to get started</p>
                                <Button onClick={() => setShowForm(true)} className="bg-gradient-to-r from-green-600 to-blue-600">
                                    Generate Test
                                </Button>
                            </Card>
                        ) : (
                            <div className="grid gap-4">
                                {tests.map((test) => (
                                    <Card key={test._id} className="p-6 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => viewTestDetails(test._id)}>
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h3 className="text-lg font-semibold text-slate-900 mb-1">{test.title}</h3>
                                                <div className="flex items-center gap-4 text-sm text-slate-500">
                                                    <span>{test.totalQuestions} questions</span>
                                                    {test.status === 'completed' && (
                                                        <>
                                                            <span>•</span>
                                                            <span className={test.score >= 70 ? 'text-green-600 font-medium' : 'text-orange-600 font-medium'}>
                                                                Score: {test.score}%
                                                            </span>
                                                            <span>•</span>
                                                            <span>{new Date(test.completedAt).toLocaleDateString()}</span>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                {test.status === 'completed' ? (
                                                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                                                ) : (
                                                    <Clock className="h-5 w-5 text-orange-600" />
                                                )}
                                            </div>
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        )}
                    </>
                ) : showForm ? (
                    <Card className="p-8 max-w-2xl mx-auto">
                        <h2 className="text-2xl font-bold mb-6">Generate Practice Test</h2>
                        <form onSubmit={handleGenerate} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Topic
                                </label>
                                <input
                                    type="text"
                                    value={formData.topic}
                                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                                    placeholder="e.g., Data Structures, Algorithms, System Design"
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Difficulty
                                </label>
                                <select
                                    value={formData.difficulty}
                                    onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                >
                                    <option value="beginner">Beginner</option>
                                    <option value="intermediate">Intermediate</option>
                                    <option value="advanced">Advanced</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Number of Questions
                                </label>
                                <input
                                    type="number"
                                    min="5"
                                    max="20"
                                    value={formData.questionCount}
                                    onChange={(e) => setFormData({ ...formData, questionCount: parseInt(e.target.value) })}
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>
                            <div className="flex gap-3">
                                <Button 
                                    type="button"
                                    variant="outline"
                                    onClick={() => setShowForm(false)}
                                    className="flex-1"
                                >
                                    Cancel
                                </Button>
                                <Button 
                                    type="submit" 
                                    className="flex-1 bg-gradient-to-r from-green-600 to-blue-600"
                                    disabled={generating}
                                >
                                    {generating ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Generating...
                                        </>
                                    ) : (
                                        'Generate Test'
                                    )}
                                </Button>
                            </div>
                        </form>
                    </Card>
                ) : showResults ? (
                    <div className="max-w-4xl mx-auto">
                        <Card className="p-8 mb-8 bg-gradient-to-br from-green-500 to-blue-600 text-white">
                            <h2 className="text-3xl font-bold mb-4">Test Results</h2>
                            <div className="grid grid-cols-3 gap-6">
                                <div>
                                    <p className="text-green-100 text-sm mb-1">Score</p>
                                    <p className="text-4xl font-bold">{results.score}%</p>
                                </div>
                                <div>
                                    <p className="text-green-100 text-sm mb-1">Correct Answers</p>
                                    <p className="text-4xl font-bold">{results.correctAnswers}/{results.totalQuestions}</p>
                                </div>
                                <div>
                                    <p className="text-green-100 text-sm mb-1">Status</p>
                                    <p className="text-2xl font-bold">
                                        {results.score >= 80 ? 'Excellent! 🎉' : 
                                         results.score >= 60 ? 'Good Job! 👍' : 
                                         'Keep Practicing! 💪'}
                                    </p>
                                </div>
                            </div>
                        </Card>

                        <div className="space-y-6 mb-8">
                            {currentTest.questions.map((question: any, idx: number) => {
                                const userAnswer = currentTest.userAnswers?.[idx];
                                const isAnswered = userAnswer !== undefined && userAnswer !== null && userAnswer !== -1;
                                const isCorrect = isAnswered && userAnswer === question.correctAnswer;
                                
                                return (
                                    <Card key={idx} className="p-6">
                                        <div className="flex items-start gap-3 mb-4">
                                            {isCorrect ? (
                                                <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                                            ) : isAnswered ? (
                                                <XCircle className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
                                            ) : (
                                                <XCircle className="h-6 w-6 text-gray-400 flex-shrink-0 mt-1" />
                                            )}
                                            <div className="flex-1">
                                                <h3 className="text-lg font-semibold text-slate-900 mb-3">
                                                    {idx + 1}. {question.question}
                                                </h3>
                                                <div className="space-y-2 mb-4">
                                                    {question.options.map((option: string, optIdx: number) => (
                                                        <div 
                                                            key={optIdx}
                                                            className={`p-3 rounded-lg border-2 ${
                                                                optIdx === question.correctAnswer ? 'border-green-500 bg-green-50' :
                                                                optIdx === userAnswer && !isCorrect ? 'border-red-500 bg-red-50' :
                                                                'border-slate-200 bg-white'
                                                            }`}
                                                        >
                                                            <span className="font-medium">{String.fromCharCode(65 + optIdx)}.</span> {option}
                                                            {optIdx === question.correctAnswer && (
                                                                <span className="ml-2 text-green-600 text-sm font-medium">✓ Correct Answer</span>
                                                            )}
                                                            {optIdx === userAnswer && isAnswered && (
                                                                <span className={`ml-2 text-sm font-medium ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                                                                    {isCorrect ? '✓ Your answer (Correct!)' : '✗ Your answer (Wrong)'}
                                                                </span>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                                {!isAnswered && (
                                                    <div className="p-3 mb-4 bg-gray-50 rounded-lg border border-gray-200">
                                                        <p className="text-sm text-gray-600">⚠️ You did not answer this question</p>
                                                    </div>
                                                )}
                                                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                                                    <p className="text-sm font-medium text-blue-900 mb-1">Explanation:</p>
                                                    <p className="text-sm text-blue-800">
                                                        {question.explanation || 'No explanation available for this question.'}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </Card>
                                );
                            })}
                        </div>

                        <div className="flex gap-3">
                            <Button 
                                variant="outline"
                                onClick={() => {
                                    setCurrentTest(null);
                                    setShowResults(false);
                                }}
                                className="flex-1"
                            >
                                Back to Tests
                            </Button>
                            <Button 
                                onClick={startNewTest}
                                className="flex-1 bg-gradient-to-r from-green-600 to-blue-600"
                            >
                                Take Another Test
                            </Button>
                        </div>
                    </div>
                ) : (
                    <div className="max-w-4xl mx-auto">
                        <div className="mb-6 flex items-center justify-between">
                            <h2 className="text-2xl font-bold text-slate-900">{currentTest.title}</h2>
                            <div className="text-sm text-slate-500">
                                {answers.filter((a: number) => a !== -1).length} / {currentTest.questions.length} answered
                            </div>
                        </div>

                        <div className="space-y-6 mb-8">
                            {currentTest.questions.map((question: any, idx: number) => (
                                <Card key={idx} className="p-6">
                                    <h3 className="text-lg font-semibold text-slate-900 mb-4">
                                        {idx + 1}. {question.question}
                                    </h3>
                                    <div className="space-y-2">
                                        {question.options.map((option: string, optIdx: number) => (
                                            <label 
                                                key={optIdx}
                                                className={`flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all ${
                                                    answers[idx] === optIdx 
                                                        ? 'border-green-500 bg-green-50' 
                                                        : 'border-slate-200 hover:border-green-300'
                                                }`}
                                            >
                                                <input
                                                    type="radio"
                                                    name={`question-${idx}`}
                                                    checked={answers[idx] === optIdx}
                                                    onChange={() => handleAnswerChange(idx, optIdx)}
                                                    className="mr-3"
                                                />
                                                <span className="font-medium mr-2">{String.fromCharCode(65 + optIdx)}.</span>
                                                <span>{option}</span>
                                            </label>
                                        ))}
                                    </div>
                                </Card>
                            ))}
                        </div>

                        <div className="flex gap-3">
                            <Button 
                                variant="outline"
                                onClick={() => setCurrentTest(null)}
                                className="flex-1"
                            >
                                Cancel
                            </Button>
                            <Button 
                                onClick={handleSubmit}
                                className="flex-1 bg-gradient-to-r from-green-600 to-blue-600"
                            >
                                Submit Test
                            </Button>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
