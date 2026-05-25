"use client";

import { motion } from 'framer-motion';
import { Calendar, Shield, Video, ArrowRight, Activity } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative pt-32 pb-20 overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 -u-z-10 w-1/2 h-full bg-gradient-to-l from-sky-50/50 to-transparent" />
            <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-sky-100/30 rounded-full blur-3xl" />
            <div className="absolute bottom-[10%] left-[5%] w-[300px] h-[300px] bg-indigo-100/30 rounded-full blur-3xl" />

            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-sky-50 text-sky-700 rounded-full text-sm font-semibold mb-6 border border-sky-100">
                        <Shield className="w-4 h-4" />
                        HIPAA Compliant & Secure
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent">
                        Your Health, <br />
                        <span className="text-sky-600">Digitally Perfected.</span>
                    </h1>
                    <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-lg">
                        Connect with top-rated doctors, manage your health records, and book consultations in clicks. The future of healthcare is here.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <button className="btn-primary flex items-center gap-2 group">
                            Book Appointment
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button className="btn-secondary flex items-center gap-2">
                            <Video className="w-4 h-4 text-sky-600" />
                            Telemedicine
                        </button>
                    </div>

                    <div className="mt-12 flex items-center gap-8">
                        <div className="flex -space-x-4">
                            {[1, 2, 3, 4].map(idx => (
                                <div key={idx} className="w-12 h-12 rounded-full border-4 border-white bg-slate-200 overflow-hidden shadow-sm">
                                    <img src={`https://i.pravatar.cc/150?u=${idx}`} alt="Doctor" className="w-full h-full object-cover" />
                                </div>
                            ))}
                            <div className="w-12 h-12 rounded-full border-4 border-white bg-sky-600 flex items-center justify-center text-white text-xs font-bold shadow-sm">
                                +2k
                            </div>
                        </div>
                        <div>
                            <p className="font-bold text-slate-900">2,000+ Specialists</p>
                            <p className="text-sm text-slate-500 italic">Available 24/7 for you</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="relative"
                >
                    {/* Main Visual */}
                    <div className="relative z-10 glass rounded-[2.5rem] p-4 p-x overflow-hidden shadow-2xl border-white/50">
                        <div className="bg-slate-50 rounded-[2rem] overflow-hidden aspect-[4/5] relative">
                            <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/20 to-transparent" />
                            <img
                                src="https://images.unsplash.com/photo-1576091160550-217359f4ecf8?auto=format&fit=crop&q=80&w=2070"
                                alt="Healthcare Dashboard Preview"
                                className="w-full h-full object-cover opacity-90"
                            />

                            {/* Floating Dashboard Elements */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity }}
                                className="absolute top-10 right-[-20px] glass p-4 rounded-2xl shadow-xl w-48"
                            >
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                                        <Calendar className="w-4 h-4 text-emerald-600" />
                                    </div>
                                    <span className="text-xs font-bold text-slate-800">Success</span>
                                </div>
                                <p className="text-[10px] text-slate-500">Appointment Booked with Dr. Sarah Smith</p>
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 5, repeat: Infinity }}
                                className="absolute bottom-10 left-[-30px] glass p-4 rounded-2xl shadow-xl w-56"
                            >
                                <div className="flex items-center gap-3 mb-2">
                                    <Activity className="w-5 h-5 text-red-500 animate-pulse" />
                                    <span className="text-sm font-bold text-slate-800">Live Vitals</span>
                                </div>
                                <div className="flex justify-between items-end">
                                    <div>
                                        <p className="text-[10px] text-slate-500">Heart Rate</p>
                                        <p className="text-lg font-bold text-slate-900">72 BPM</p>
                                    </div>
                                    <div className="h-8 w-24 bg-red-50 rounded overflow-hidden">
                                        <svg className="w-full h-full" viewBox="0 0 100 40">
                                            <path d="M0 20 L20 20 L25 10 L30 30 L35 20 L100 20" fill="none" stroke="#ef4444" strokeWidth="2" />
                                        </svg>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>

                    {/* Background shapes */}
                    <div className="absolute -top-10 -left-10 w-40 h-40 bg-indigo-400/20 rounded-full blur-2xl" />
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-sky-400/20 rounded-full blur-2xl" />
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
