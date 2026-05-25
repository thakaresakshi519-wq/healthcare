"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import { useState } from "react";
import {
    Calendar as CalendarIcon,
    ChevronLeft,
    ChevronRight,
    Plus,
    MoreVertical,
    Clock,
    MapPin,
    Video
} from "lucide-react";

const AppointmentPage = () => {
    const [currentMonth, setCurrentMonth] = useState('February 2026');

    return (
        <DashboardLayout>
            <div className="space-y-8">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">Appointments</h1>
                        <p className="text-slate-500">Manage and schedule your medical consultations.</p>
                    </div>
                    <button className="btn-primary flex items-center gap-2">
                        <Plus className="w-5 h-5" />
                        New Appointment
                    </button>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Calendar View Placeholder */}
                    <div className="lg:col-span-2 glass rounded-[2.5rem] p-8 border-white">
                        <div className="flex justify-between items-center mb-10">
                            <h3 className="text-xl font-bold">{currentMonth}</h3>
                            <div className="flex gap-2">
                                <button className="p-2 hover:bg-slate-100 rounded-xl transition-all border border-slate-100">
                                    <ChevronLeft className="w-5 h-5 text-slate-600" />
                                </button>
                                <button className="p-2 hover:bg-slate-100 rounded-xl transition-all border border-slate-100">
                                    <ChevronRight className="w-5 h-5 text-slate-600" />
                                </button>
                            </div>
                        </div>

                        {/* Calendar Grid Header */}
                        <div className="grid grid-cols-7 mb-4">
                            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                                <div key={day} className="text-center text-xs font-bold text-slate-400 uppercase tracking-widest">{day}</div>
                            ))}
                        </div>

                        {/* Calendar Grid Body */}
                        <div className="grid grid-cols-7 gap-2">
                            {Array.from({ length: 31 }).map((_, i) => (
                                <div key={i} className={`aspect-square p-2 rounded-2xl border transition-all flex flex-col justify-between ${(i + 1) === 8 ? 'bg-sky-600 text-white border-sky-600 shadow-lg shadow-sky-600/20' : 'bg-white border-slate-50 hover:border-sky-200'
                                    }`}>
                                    <span className="text-sm font-bold">{i + 1}</span>
                                    {(i + 1) === 8 && <div className="w-2 h-2 bg-white rounded-full mx-auto" />}
                                    {(i + 1) % 5 === 0 && <div className="w-1.5 h-1.5 bg-amber-400 rounded-full mx-auto" />}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Appointment Details / List */}
                    <div className="space-y-6">
                        <div className="glass p-8 rounded-[2.5rem] border-white">
                            <h3 className="text-lg font-bold mb-6">Today's Details</h3>
                            <div className="space-y-6">
                                {[
                                    {
                                        time: '09:00 - 10:00 AM',
                                        patient: 'Alice Johnson',
                                        type: 'In-person',
                                        color: 'sky',
                                        icon: MapPin
                                    },
                                    {
                                        time: '11:00 - 11:30 AM',
                                        patient: 'Bob Smith',
                                        type: 'Video Call',
                                        color: 'indigo',
                                        icon: Video
                                    },
                                ].map((item, i) => (
                                    <div key={i} className="relative pl-6 border-l-4 border-sky-500 py-1">
                                        <p className="text-xs font-bold text-slate-400 mb-1 flex items-center gap-1">
                                            <Clock className="w-3 h-3" />
                                            {item.time}
                                        </p>
                                        <h4 className="font-bold text-slate-800">{item.patient}</h4>
                                        <p className="text-xs text-slate-500 mb-3">{item.type}</p>
                                        <div className="flex items-center gap-2">
                                            <item.icon className={`w-4 h-4 text-${item.color}-600`} />
                                            <span className={`text-[10px] font-bold text-${item.color}-600 uppercase`}>
                                                {item.type}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <hr className="my-8 border-slate-100" />

                            <div className="bg-sky-50 p-6 rounded-[2rem] border border-sky-100">
                                <p className="text-xs font-bold text-sky-600 uppercase mb-2">Next up</p>
                                <h4 className="text-lg font-bold text-slate-900 mb-1">Dr. Sarah Smith</h4>
                                <p className="text-xs text-slate-600 mb-4 tracking-wide uppercase font-bold">General Cardiology</p>
                                <div className="flex gap-2">
                                    <button className="flex-1 py-3 bg-sky-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-sky-600/20">Join Call</button>
                                    <button className="p-3 bg-white text-slate-400 rounded-xl hover:text-slate-600 border border-sky-100 transition-all"><MoreVertical className="w-4 h-4" /></button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default AppointmentPage;
