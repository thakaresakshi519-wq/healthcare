"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { useAppSelector } from '@/lib/store/hooks';
import { Activity, Menu, X, User, LogIn, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { isAuthenticated } = useAppSelector((state) => state.auth);

    return (
        <nav className="fixed top-0 w-full z-50 px-6 py-4">
            <div className="max-w-7xl mx-auto glass rounded-2xl px-6 py-3 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2">
                    <div className="bg-sky-600 p-2 rounded-lg">
                        <Activity className="text-white w-6 h-6" />
                    </div>
                    <span className="text-2xl font-bold bg-gradient-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent">
                        MediCare360
                    </span>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8">
                    <Link href="/services" className="text-slate-600 hover:text-sky-600 font-medium transition-colors">Services</Link>
                    <Link href="/doctors" className="text-slate-600 hover:text-sky-600 font-medium transition-colors">Find Doctors</Link>
                    <Link href="/about" className="text-slate-600 hover:text-sky-600 font-medium transition-colors">About</Link>
                    <div className="h-6 w-px bg-slate-200" />

                    {isAuthenticated ? (
                        <Link href="/dashboard" className="flex items-center gap-2 text-sky-600 font-bold hover:scale-105 transition-all">
                            <LayoutDashboard className="w-4 h-4" />
                            Dashboard
                        </Link>
                    ) : (
                        <>
                            <Link href="/login" className="flex items-center gap-2 text-slate-600 hover:text-sky-600 font-medium transition-colors">
                                <LogIn className="w-4 h-4" />
                                Sign In
                            </Link>
                            <Link href="/register" className="btn-primary">
                                Get Started
                            </Link>
                        </>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <button className="md:hidden p-2 text-slate-600" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:hidden mt-2 glass rounded-2xl p-6 flex flex-col gap-4"
                >
                    <Link href="/services" className="text-slate-600 font-medium">Services</Link>
                    <Link href="/doctors" className="text-slate-600 font-medium">Find Doctors</Link>
                    <Link href="/about" className="text-slate-600 font-medium">About</Link>
                    <hr />
                    {isAuthenticated ? (
                        <Link href="/dashboard" className="text-sky-600 font-bold">Dashboard</Link>
                    ) : (
                        <>
                            <Link href="/login" className="text-slate-600 font-medium">Sign In</Link>
                            <Link href="/register" className="btn-primary text-center">Get Started</Link>
                        </>
                    )}
                </motion.div>
            )}
        </nav>
    );
};

export default Navbar;
