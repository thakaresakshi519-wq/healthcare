"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAppDispatch } from '@/lib/store/hooks';
import { setCredentials } from '@/lib/store/authSlice';
import api from '@/lib/api/apiClient';
import { motion } from 'framer-motion';
import { Activity, User, Mail, Lock, ChevronRight, Loader2 } from 'lucide-react';

const RegisterPage = () => {
    const [role, setRole] = useState('PATIENT');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const dispatch = useAppDispatch();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await api.post('/auth/register', { name, email, password, role });
            dispatch(setCredentials(response.data));
            router.push('/dashboard');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen grid md:grid-cols-2">
            {/* Left side - Branding */}
            <div className="hidden md:flex flex-col justify-between p-12 bg-sky-600 text-white relative overflow-hidden">
                <div className="relative z-10">
                    <Link href="/" className="flex items-center gap-2 mb-20 text-white">
                        <Activity className="w-8 h-8" />
                        <span className="text-2xl font-bold">MediCare360</span>
                    </Link>
                    <h2 className="text-4xl font-bold mb-6 leading-tight">
                        Start Your Journey <br /> to Better Health.
                    </h2>
                    <p className="text-sky-100 text-lg max-w-sm">
                        Join thousands of patients and doctors in our secure medical ecosystem.
                    </p>
                </div>

                {/* Decorative Circles */}
                <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                <div className="absolute bottom-[20%] right-[-5%] w-96 h-96 bg-sky-500 rounded-full blur-[100px]" />

                <div className="relative z-10 glass-dark p-6 rounded-2xl flex items-center gap-4 border-sky-400/30">
                    <div className="w-12 h-12 bg-sky-500 rounded-xl flex items-center justify-center">
                        <User className="text-sky-100" />
                    </div>
                    <div>
                        <p className="font-semibold italic">"The most intuitive healthcare platform I've ever used."</p>
                        <p className="text-sm text-sky-200">- Dr. James Wilson</p>
                    </div>
                </div>
            </div>

            {/* Right side - Form */}
            <div className="p-8 md:p-20 flex flex-col justify-center bg-white">
                <div className="max-w-md mx-auto w-full">
                    <div className="md:hidden flex items-center gap-2 mb-10 text-sky-600">
                        <Activity className="w-6 h-6" />
                        <span className="text-xl font-bold">MediCare360</span>
                    </div>

                    <h1 className="text-3xl font-bold mb-2">Create Account</h1>
                    <p className="text-slate-500 mb-8">Join the digital healthcare revolution.</p>

                    {error && (
                        <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium border border-red-100 italic">
                            {error}
                        </div>
                    )}

                    {/* Role Selector */}
                    <div className="flex gap-4 mb-8 bg-slate-50 p-1 rounded-xl">
                        {['PATIENT', 'DOCTOR'].map(r => (
                            <button
                                key={r}
                                type="button"
                                onClick={() => setRole(r)}
                                className={`flex-1 py-3 rounded-lg text-sm font-semibold transition-all ${role === r ? 'bg-white shadow-md text-sky-600' : 'text-slate-500 hover:text-slate-700'
                                    }`}
                            >
                                {r.charAt(0) + r.slice(1).toLowerCase()}
                            </button>
                        ))}
                    </div>

                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-700">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                <input
                                    type="text"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="John Doe"
                                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition-all"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-700">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="name@company.com"
                                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition-all"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-700">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-sky-500 outline-none transition-all"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn-primary py-4 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Create Account'}
                            {!loading && <ChevronRight className="w-5 h-5" />}
                        </button>
                    </form>

                    <p className="mt-8 text-center text-slate-500 text-sm">
                        Already have an account? {' '}
                        <Link href="/login" className="text-sky-600 font-bold hover:underline">
                            Sign In
                        </Link>
                    </p>
                </div>
            </div>
        </main>
    );
};

export default RegisterPage;
