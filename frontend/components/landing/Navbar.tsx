"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import Logo from "@/components/ui/Logo";

const navLinks = [
    { name: "Features", href: "#features" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Pricing", href: "#pricing" },
    { name: "About", href: "#about" },
];

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 h-20">
            <div className="container px-4 mx-auto h-full flex items-center justify-between">
                <Link href="/">
                    <Logo />
                </Link>

                <div className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-slate-600 hover:text-green-600 transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                <div className="hidden lg:flex items-center gap-4">
                    <Link href="/login">
                        <Button variant="ghost" className="text-slate-600 hover:text-green-600">
                            Login
                        </Button>
                    </Link>
                    <Link href="/signup">
                        <Button className="rounded-full px-6 font-semibold bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white shadow-lg shadow-green-500/20">
                            Get Started Free
                        </Button>
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button className="lg:hidden p-2 text-slate-600">
                    <span className="sr-only">Open menu</span>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </div>
        </nav>
    );
}
