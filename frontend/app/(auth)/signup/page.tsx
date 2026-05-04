"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Loader2, ArrowRight, ArrowLeft } from "lucide-react"

export default function SignupPage() {
    const router = useRouter()
    const [step, setStep] = useState(1)
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        age: "",
        profession: "",
        course: "",
        interests: "",
        hobbies: "",
        resume: null as File | null,
    })
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState("")

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
        setError("")
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFormData((prev) => ({ ...prev, resume: e.target.files![0] }))
        }
    }

    const handleNext = () => setStep((prev) => prev + 1)
    const handleBack = () => setStep((prev) => prev - 1)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        setError("")

        try {
            // Prepare data for backend
            const signupData = {
                name: formData.name,
                email: formData.email,
                password: formData.password,
                age: formData.age,
                profession: formData.profession,
                course: formData.course,
                interests: formData.interests,
                hobbies: formData.hobbies,
                resumeText: formData.resume ? formData.resume.name : '', // For now, just send filename
            }

            const response = await fetch('http://localhost:5000/api/auth/signup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(signupData),
            })

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.message || 'Signup failed')
            }

            // Store token in localStorage
            localStorage.setItem('token', data.token)
            localStorage.setItem('user', JSON.stringify(data.user))

            // Redirect to dashboard
            router.push('/dashboard')
        } catch (err: any) {
            setError(err.message || 'Failed to create account. Please try again.')
            console.error('Signup error:', err)
        } finally {
            setIsLoading(false)
        }
    }

    const variants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 50 : -50,
            opacity: 0,
        }),
        center: {
            x: 0,
            opacity: 1,
        },
        exit: (direction: number) => ({
            x: direction < 0 ? 50 : -50,
            opacity: 0,
        }),
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-light-mesh p-4 relative overflow-hidden">
            {/* Decorative Blobs */}
            <div className="absolute top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-green-400/20 blur-[100px] pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-pink-400/20 blur-[100px] pointer-events-none" />

            <div className="w-full max-w-md space-y-8 rounded-2xl border border-white/20 bg-white/70 p-8 shadow-2xl backdrop-blur-xl relative z-10">
                <div className="text-center">
                    <Link href="/" className="inline-block mb-6">
                        <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-green-600 to-blue-600 flex items-center justify-center text-white font-bold mx-auto shadow-lg shadow-green-500/30">P</div>
                    </Link>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                        Create your account
                    </h2>
                    <p className="mt-2 text-sm text-slate-500">
                        Step {step} of 4:{" "}
                        <span className="font-medium text-green-600">
                            {step === 1 && "Basic Info"}
                            {step === 2 && "Personal Details"}
                            {step === 3 && "Interests"}
                            {step === 4 && "Resume"}
                        </span>
                    </p>
                    {/* Progress Bar */}
                    <div className="mt-4 h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-green-500 to-blue-500 transition-all duration-300"
                            style={{ width: `${(step / 4) * 100}%` }}
                        />
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {error && (
                        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                            {error}
                        </div>
                    )}

                    <AnimatePresence mode="wait" custom={1}>
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                variants={variants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ duration: 0.3 }}
                                className="space-y-4"
                            >
                                <div className="space-y-2">
                                    <Label htmlFor="name">Full Name</Label>
                                    <Input
                                        id="name"
                                        name="name"
                                        placeholder="John Doe"
                                        required
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        className="bg-white/50 border-slate-200 focus:border-green-500 focus:ring-green-500"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input
                                        id="email"
                                        name="email"
                                        type="email"
                                        placeholder="john@example.com"
                                        required
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className="bg-white/50 border-slate-200 focus:border-green-500 focus:ring-green-500"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="password">Password</Label>
                                    <Input
                                        id="password"
                                        name="password"
                                        type="password"
                                        required
                                        value={formData.password}
                                        onChange={handleInputChange}
                                        className="bg-white/50 border-slate-200 focus:border-green-500 focus:ring-green-500"
                                    />
                                </div>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div
                                key="step2"
                                variants={variants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ duration: 0.3 }}
                                className="space-y-4"
                            >
                                <div className="space-y-2">
                                    <Label htmlFor="age">Age</Label>
                                    <Input
                                        id="age"
                                        name="age"
                                        type="number"
                                        placeholder="22"
                                        value={formData.age}
                                        onChange={handleInputChange}
                                        className="bg-white/50 border-slate-200 focus:border-green-500 focus:ring-green-500"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="profession">Profession</Label>
                                    <Input
                                        id="profession"
                                        name="profession"
                                        placeholder="Software Engineer" // e.g., Student, Engineer
                                        value={formData.profession}
                                        onChange={handleInputChange}
                                        className="bg-white/50 border-slate-200 focus:border-green-500 focus:ring-green-500"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="course">Course / Degree</Label>
                                    <Input
                                        id="course"
                                        name="course"
                                        placeholder="B.Tech Computer Science"
                                        value={formData.course}
                                        onChange={handleInputChange}
                                        className="bg-white/50 border-slate-200 focus:border-green-500 focus:ring-green-500"
                                    />
                                </div>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div
                                key="step3"
                                variants={variants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ duration: 0.3 }}
                                className="space-y-4"
                            >
                                <div className="space-y-2">
                                    <Label htmlFor="interests">Interests (comma separated)</Label>
                                    <Input
                                        id="interests"
                                        name="interests"
                                        placeholder="Coding, AI, Design"
                                        value={formData.interests}
                                        onChange={handleInputChange}
                                        className="bg-white/50 border-slate-200 focus:border-green-500 focus:ring-green-500"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="hobbies">Hobbies (comma separated)</Label>
                                    <Input
                                        id="hobbies"
                                        name="hobbies"
                                        placeholder="Reading, Chess, Traveling"
                                        value={formData.hobbies}
                                        onChange={handleInputChange}
                                        className="bg-white/50 border-slate-200 focus:border-green-500 focus:ring-green-500"
                                    />
                                </div>
                            </motion.div>
                        )}

                        {step === 4 && (
                            <motion.div
                                key="step4"
                                variants={variants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ duration: 0.3 }}
                                className="space-y-4"
                            >
                                <div className="space-y-2">
                                    <Label htmlFor="resume">Upload Resume (PDF)</Label>
                                    <div className="border-2 border-dashed border-green-200 rounded-xl p-8 text-center bg-green-50/50 hover:bg-green-50 transition-colors cursor-pointer group">
                                        <Input
                                            id="resume"
                                            name="resume"
                                            type="file"
                                            accept=".pdf,.doc,.docx"
                                            onChange={handleFileChange}
                                            className="hidden"
                                        />
                                        <label htmlFor="resume" className="cursor-pointer space-y-2 block">
                                            <div className="mx-auto h-12 w-12 rounded-full bg-green-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                                <div className="h-6 w-6 text-green-600" /> {/* Add icon here physically if needed, or rely on text */}
                                                📄
                                            </div>
                                            <span className="text-sm font-medium text-green-700">Click to upload</span>
                                            <span className="block text-xs text-slate-400">PDF, DOC up to 5MB</span>
                                            {formData.resume && (
                                                <div className="mt-2 text-sm text-green-600 font-medium bg-green-50 py-1 px-3 rounded-full inline-block">
                                                    {formData.resume.name}
                                                </div>
                                            )}
                                        </label>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="flex justify-between pt-4">
                        {step > 1 && (
                            <Button type="button" variant="outline" onClick={handleBack} className="border-slate-200 hover:bg-slate-50">
                                <ArrowLeft className="mr-2 h-4 w-4" /> Back
                            </Button>
                        )}

                        {step < 4 ? (
                            <Button type="button" className="ml-auto bg-gradient-to-r from-green-600 to-blue-600 hover:shadow-lg hover:shadow-green-500/30 text-white" onClick={handleNext}>
                                Next <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        ) : (
                            <Button type="submit" className="ml-auto w-full bg-gradient-to-r from-green-600 to-blue-600 hover:shadow-lg hover:shadow-green-500/30 text-white" disabled={isLoading}>
                                {isLoading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Creating Account...
                                    </>
                                ) : (
                                    "Complete Setup"
                                )}
                            </Button>
                        )}
                    </div>
                </form>

                <div className="text-center text-sm text-slate-500">
                    Already have an account?{" "}
                    <Link href="/login" className="font-semibold text-green-600 hover:text-green-500 hover:underline">
                        Sign in
                    </Link>
                </div>
            </div>
        </div>
    )
}

