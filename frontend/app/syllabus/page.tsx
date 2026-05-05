"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { BookOpen, CheckCircle2, Clock, ArrowLeft, Play, Loader2 } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"
import ProtectedRoute from "@/components/ProtectedRoute"
import { useEffect, useState } from "react"
import { syllabusApi, progressApi } from "@/lib/api"

export default function SyllabusPage() {
    return (
        <ProtectedRoute>
            <SyllabusContent />
        </ProtectedRoute>
    );
}

function SyllabusContent() {
    const { user, logout } = useAuth();
    const [syllabi, setSyllabi] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [generating, setGenerating] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        role: '',
        skillLevel: 'intermediate'
    });

    useEffect(() => {
        fetchSyllabi();
    }, []);

    const fetchSyllabi = async () => {
        try {
            const data = await syllabusApi.getSyllabi();
            setSyllabi(data.syllabi || []);
            setShowForm(data.syllabi?.length === 0);
        } catch (error) {
            console.error('Failed to fetch syllabi:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleGenerate = async (e: React.FormEvent) => {
        e.preventDefault();
        setGenerating(true);
        try {
            await syllabusApi.generate(formData);
            await fetchSyllabi();
            setShowForm(false);
        } catch (error) {
            console.error('Failed to generate syllabus:', error);
            alert('Failed to generate syllabus. Please try again.');
        } finally {
            setGenerating(false);
        }
    };

    const handleTopicStatusChange = async (syllabusId: string, topicName: string, status: string) => {
        try {
            await syllabusApi.updateTopicStatus({ syllabusId, topicName, status });
            
            // Update progress
            if (status === 'completed') {
                await progressApi.markTopicComplete(topicName);
            } else if (status === 'in-progress') {
                await progressApi.startTopic(topicName);
            }
            
            await fetchSyllabi();
        } catch (error) {
            console.error('Failed to update topic status:', error);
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
                <div className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-2">Learning Syllabus</h1>
                    <p className="text-slate-500">AI-generated personalized learning path for your interview preparation</p>
                </div>

                {loading ? (
                    <div className="flex items-center justify-center h-64">
                        <Loader2 className="h-8 w-8 animate-spin text-green-600" />
                    </div>
                ) : showForm ? (
                    <Card className="p-8 max-w-2xl mx-auto">
                        <h2 className="text-2xl font-bold mb-6">Generate Your Syllabus</h2>
                        <form onSubmit={handleGenerate} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Target Role
                                </label>
                                <input
                                    type="text"
                                    value={formData.role}
                                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                    placeholder="e.g., Software Engineer, Data Scientist"
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Skill Level
                                </label>
                                <select
                                    value={formData.skillLevel}
                                    onChange={(e) => setFormData({ ...formData, skillLevel: e.target.value })}
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                >
                                    <option value="beginner">Beginner</option>
                                    <option value="intermediate">Intermediate</option>
                                    <option value="advanced">Advanced</option>
                                </select>
                            </div>
                            <Button 
                                type="submit" 
                                className="w-full bg-gradient-to-r from-green-600 to-blue-600"
                                disabled={generating}
                            >
                                {generating ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Generating...
                                    </>
                                ) : (
                                    'Generate Syllabus'
                                )}
                            </Button>
                        </form>
                    </Card>
                ) : (
                    <div className="space-y-8">
                        {syllabi.map((syllabus) => (
                            <div key={syllabus._id}>
                                <div className="flex items-center justify-between mb-4">
                                    <div>
                                        <h2 className="text-2xl font-bold text-slate-900">{syllabus.role}</h2>
                                        <p className="text-slate-500">Skill Level: {syllabus.skillLevel}</p>
                                    </div>
                                    <Button 
                                        variant="outline"
                                        onClick={() => setShowForm(true)}
                                    >
                                        Generate New
                                    </Button>
                                </div>

                                <div className="grid gap-4">
                                    {syllabus.topics.map((topic: any, idx: number) => (
                                        <Card key={idx} className="p-6 hover:shadow-lg transition-shadow">
                                            <div className="flex items-start justify-between mb-4">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-3 mb-2">
                                                        <h3 className="text-lg font-semibold text-slate-900">{topic.name}</h3>
                                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                                            topic.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' :
                                                            topic.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                                                            'bg-red-100 text-red-700'
                                                        }`}>
                                                            {topic.difficulty}
                                                        </span>
                                                        <span className="flex items-center text-sm text-slate-500">
                                                            <Clock className="h-4 w-4 mr-1" />
                                                            {topic.estimatedHours}h
                                                        </span>
                                                    </div>
                                                    
                                                    {topic.prerequisites?.length > 0 && (
                                                        <p className="text-sm text-slate-500 mb-3">
                                                            Prerequisites: {topic.prerequisites.join(', ')}
                                                        </p>
                                                    )}

                                                    <div className="mb-3">
                                                        <p className="text-sm font-medium text-slate-700 mb-2">Key Points:</p>
                                                        <ul className="list-disc list-inside space-y-1">
                                                            {topic.keyPoints?.map((point: string, i: number) => (
                                                                <li key={i} className="text-sm text-slate-600">{point}</li>
                                                            ))}
                                                        </ul>
                                                    </div>

                                                    {topic.resources?.length > 0 && (
                                                        <div>
                                                            <p className="text-sm font-medium text-slate-700 mb-2">Resources:</p>
                                                            <div className="space-y-1">
                                                                {topic.resources.map((resource: any, i: number) => (
                                                                    <a 
                                                                        key={i}
                                                                        href={resource.url}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        className="block text-sm text-green-600 hover:text-green-700 hover:underline"
                                                                    >
                                                                        {resource.title} ({resource.type})
                                                                    </a>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>

                                                <div className="flex flex-col gap-2 ml-4">
                                                    <Button
                                                        size="sm"
                                                        variant={topic.status === 'in-progress' ? 'default' : 'outline'}
                                                        onClick={() => handleTopicStatusChange(syllabus._id, topic.name, 'in-progress')}
                                                        disabled={topic.status === 'completed'}
                                                    >
                                                        <Play className="h-4 w-4 mr-1" />
                                                        {topic.status === 'in-progress' ? 'In Progress' : 'Start'}
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        variant={topic.status === 'completed' ? 'default' : 'outline'}
                                                        onClick={() => handleTopicStatusChange(syllabus._id, topic.name, 'completed')}
                                                        className={topic.status === 'completed' ? 'bg-green-600 hover:bg-green-700' : ''}
                                                    >
                                                        <CheckCircle2 className="h-4 w-4 mr-1" />
                                                        {topic.status === 'completed' ? 'Completed' : 'Complete'}
                                                    </Button>
                                                </div>
                                            </div>
                                        </Card>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
