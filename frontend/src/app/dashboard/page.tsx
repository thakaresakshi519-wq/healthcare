"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import { useAppSelector } from "@/lib/store/hooks";
import {
    Users,
    Calendar as CalendarIcon,
    Clock,
    ArrowUpRight,
    TrendingUp,
    Activity
} from "lucide-react";

const DashboardPage = () => {
    const { user } = useAppSelector((state) => state.auth);

    return (
        <DashboardLayout>
            <div className="space-y-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { label: 'Total Appointments', value: '24', icon: CalendarIcon, color: 'text-sky-600', bg: 'bg-sky-50' },
                        { label: 'Pending Requests', value: '08', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
                        { label: 'Patient Consultations', value: '1,240', icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-50' },
                        { label: 'Avg. Rating', value: '4.9', icon: Activity, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                    ].map((stat, i) => (
                        <div key={i} className="glass p-6 rounded-[2rem] border border-white hover:shadow-2xl transition-all group">
                            <div className="flex justify-between items-start mb-4">
                                <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color}`}>
                                    <stat.icon className="w-6 h-6" />
                                </div>
                                <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                                    <TrendingUp className="w-3 h-3" />
                                    +12%
                                </span>
                            </div>
                            <p className="text-slate-500 text-sm font-medium mb-1">{stat.label}</p>
                            <h3 className="text-3xl font-bold text-slate-900">{stat.value}</h3>
                        </div>
                    ))}
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Activity / Appointments */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="glass p-8 rounded-[2.5rem] border-white">
                            <div className="flex justify-between items-center mb-8">
                                <div>
                                    <h3 className="text-xl font-bold text-slate-900">Today's Schedule</h3>
                                    <p className="text-sm text-slate-500">You have 6 appointments scheduled for today.</p>
                                </div>
                                <button className="text-sky-600 font-bold text-sm flex items-center gap-1 hover:underline">
                                    View Calendar
                                    <ArrowUpRight className="w-4 h-4" />
                                </button>
                            </div>

                            <div className="space-y-4">
                                {[
                                    { name: 'Sarah Miller', time: '10:00 AM', type: 'General Checkup', status: 'Confirmed' },
                                    { name: 'Michael Chen', time: '11:30 AM', type: 'Follow-up', status: 'Pending' },
                                    { name: 'David Wilson', time: '02:00 PM', type: 'Consultation', status: 'Confirmed' },
                                ].map((appt, i) => (
                                    <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 hover:bg-white border border-transparent hover:border-slate-100 transition-all cursor-pointer">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-slate-200 overflow-hidden">
                                                <img src={`https://i.pravatar.cc/150?u=${appt.name}`} alt={appt.name} />
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-800">{appt.name}</p>
                                                <p className="text-xs text-slate-500">{appt.type}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-slate-800">{appt.time}</p>
                                            <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-full ${appt.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                                                }`}>
                                                {appt.status}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Analytics Chart Placeholder */}
                        <div className="glass p-8 rounded-[2.5rem] border-white">
                            <h3 className="text-xl font-bold text-slate-900 mb-8">Patient Growth</h3>
                            <div className="h-64 flex items-center justify-center bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
                                <p className="text-slate-400 font-medium italic">Health Analytics (Chart.js Integration coming soon)</p>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Info */}
                    <div className="space-y-6">
                        <div className="glass p-8 rounded-[2.5rem] bg-slate-900 text-white border-none shadow-2xl">
                            <h3 className="text-xl font-bold mb-4">AI Diagnostic Tool</h3>
                            <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                                Use our advanced AI triage to get initial health metrics and summary for your next patient.
                            </p>
                            <button className="w-full py-4 bg-sky-600 hover:bg-sky-700 text-white rounded-2xl font-bold transition-all flex items-center justify-center gap-2 group">
                                Launch Analyzer
                                <Activity className="w-5 h-5 group-hover:scale-110 transition-transform" />
                            </button>
                        </div>

                        <div className="glass p-8 rounded-[2.5rem] border-white">
                            <h3 className="text-lg font-bold text-slate-900 mb-6">Recent Records</h3>
                            <div className="space-y-4">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-sky-50 flex items-center justify-center">
                                            <FileText className="w-5 h-5 text-sky-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-800">Lab_Report_0{i}.pdf</p>
                                            <p className="text-xs text-slate-500">2 hours ago</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

import { FileText } from "lucide-react";
export default DashboardPage;
