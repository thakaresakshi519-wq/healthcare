"use client";

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppDispatch } from '@/lib/store/hooks';
import { setCredentials } from '@/lib/store/authSlice';
import api from '@/lib/api/apiClient';
import { Activity, Mail, Lock, ChevronRight, Github, Loader2 } from 'lucide-react';

const LoginPage = () => {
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
            const response = await api.post('/auth/login', { email, password });
            dispatch(setCredentials(response.data));
            router.push('/dashboard');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen flex items-center justify-center bg-slate-50/50 p-6">
            <div className="max-w-4xl w-full grid md:grid-cols-2 glass overflow-hidden rounded-[3rem] shadow-2xl">
                {/* Left Side - Visual */}
                <div className="hidden md:block relative bg-slate-900 overflow-hidden p-12">
                    <div className="relative z-10 flex flex-col h-full justify-between">
                        <Link href="/" className="flex items-center gap-2 text-white">
                            <Activity className="w-8 h-8 text-sky-500" />
                            <span className="text-2xl font-bold">MediCare360</span>
                        </Link>

                        <div>
                            <h2 className="text-3xl font-bold text-white mb-4">Welcome Back.</h2>
                            <p className="text-slate-400">Log in to access your records and consult with your care team.</p>
                        </div>

                        <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                            <p className="text-xs text-slate-500 uppercase font-bold mb-2">Security Tip</p>
                            <p className="text-sm text-slate-300 italic">"Always enable Multi-Factor Authentication for maximum data protection."</p>
                        </div>
                    </div>

                    {/* Animated Background Gradients */}
                    <div className="absolute top-[-20%] right-[-20%] w-96 h-96 bg-sky-600/20 rounded-full blur-[100px]" />
                    <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-indigo-600/20 rounded-full blur-[80px]" />
                </div>

                {/* Right Side - Form */}
                <div className="p-8 md:p-12 bg-white flex flex-col justify-center">
                    <div className="mb-10 text-center md:text-left">
                        <h1 className="text-3xl font-bold text-slate-900 mb-2">Account Login</h1>
                        <p className="text-slate-500">Secure access to your medical dashboard.</p>
                    </div>

                    {error && (
                        <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium border border-red-100 italic">
                            {error}
                        </div>
                    )}

                    <form className="space-y-6" onSubmit={handleSubmit}>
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
                            <div className="flex justify-between">
                                <label className="text-sm font-semibold text-slate-700">Password</label>
                                <Link href="#" className="text-xs text-sky-600 font-bold hover:underline">Forgot Password?</Link>
                            </div>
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
                            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Sign In'}
                            {!loading && <ChevronRight className="w-5 h-5" />}
                        </button>

                        <div className="relative py-4 flex items-center gap-4">
                            <div className="flex-1 h-px bg-slate-100" />
                            <span className="text-xs text-slate-400 font-bold uppercase">Or continue with</span>
                            <div className="flex-1 h-px bg-slate-100" />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <button type="button" className="flex items-center justify-center gap-2 py-3 bg-slate-50 border border-slate-100 rounded-xl hover:bg-slate-100 transition-colors">
                                <span className="text-xl">G</span>
                                <span className="text-sm font-bold text-slate-700">Google</span>
                            </button>
                            <button type="button" className="flex items-center justify-center gap-2 py-3 bg-slate-50 border border-slate-100 rounded-xl hover:bg-slate-100 transition-colors">
                                <Github className="w-5 h-5" />
                                <span className="text-sm font-bold text-slate-700">Github</span>
                            </button>
                        </div>
                    </form>

                    <p className="mt-10 text-center text-slate-500 text-sm">
                        Don't have an account? {' '}
                        <Link href="/register" className="text-sky-600 font-bold hover:underline">
                            Create Account
                        </Link>
                    </p>
                </div>
            </div>
        </main>
    );
};

export default LoginPage;
