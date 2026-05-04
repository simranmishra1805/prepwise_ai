import Logo from "@/components/ui/Logo";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Github, Twitter, Linkedin, Mail } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-white pt-20 pb-10">
            <div className="container px-4 mx-auto">
                {/* CTA Section */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16 bg-gradient-to-r from-green-600 to-blue-600 p-10 rounded-3xl">
                    <div className="text-center md:text-left">
                        <h3 className="text-2xl font-bold mb-2">Ready to ace your next interview?</h3>
                        <p className="text-green-100">Join 2,500+ users preparing with AI-powered practice.</p>
                    </div>
                    <Link href="/signup">
                        <Button size="lg" className="rounded-full px-10 h-14 text-lg bg-white text-green-600 hover:bg-slate-100 font-semibold shadow-xl">
                            Get Started Free
                        </Button>
                    </Link>
                </div>

                {/* Links Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
                    <div className="col-span-2">
                        <Link href="/">
                            <Logo />
                        </Link>
                        <p className="mt-6 text-slate-400 max-w-sm">
                            AI-powered interview preparation platform helping candidates practice, 
                            improve, and land their dream jobs.
                        </p>
                        <div className="flex gap-4 mt-6">
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 hover:bg-green-600 flex items-center justify-center transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 hover:bg-green-600 flex items-center justify-center transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 hover:bg-green-600 flex items-center justify-center transition-colors">
                                <Github className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 hover:bg-green-600 flex items-center justify-center transition-colors">
                                <Mail className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-bold text-white mb-4">Product</h4>
                        <ul className="space-y-3 text-slate-400">
                            <li><a href="#features" className="hover:text-green-400 transition-colors">Features</a></li>
                            <li><a href="#how-it-works" className="hover:text-green-400 transition-colors">How It Works</a></li>
                            <li><a href="#pricing" className="hover:text-green-400 transition-colors">Pricing</a></li>
                            <li><Link href="/dashboard" className="hover:text-green-400 transition-colors">Dashboard</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-white mb-4">Company</h4>
                        <ul className="space-y-3 text-slate-400">
                            <li><a href="#about" className="hover:text-green-400 transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-green-400 transition-colors">Blog</a></li>
                            <li><a href="#" className="hover:text-green-400 transition-colors">Careers</a></li>
                            <li><a href="#" className="hover:text-green-400 transition-colors">Contact</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-white mb-4">Resources</h4>
                        <ul className="space-y-3 text-slate-400">
                            <li><a href="#" className="hover:text-green-400 transition-colors">Help Center</a></li>
                            <li><a href="#" className="hover:text-green-400 transition-colors">Interview Tips</a></li>
                            <li><a href="#" className="hover:text-green-400 transition-colors">Success Stories</a></li>
                            <li><a href="#" className="hover:text-green-400 transition-colors">API Docs</a></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="text-slate-400 text-sm">
                        © 2026 Prepwise AI. All rights reserved.
                    </div>
                    <div className="flex gap-6 text-sm text-slate-400">
                        <a href="#" className="hover:text-green-400 transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-green-400 transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-green-400 transition-colors">Cookie Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
