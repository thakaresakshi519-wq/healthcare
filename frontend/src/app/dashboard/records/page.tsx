"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import { FileText, Download, Eye, Plus, Search, Filter } from "lucide-react";

const RecordsPage = () => {
    return (
        <DashboardLayout>
            <div className="space-y-8">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">Medical Records</h1>
                        <p className="text-slate-500">Securely manage and access your EHR.</p>
                    </div>
                    <button className="btn-primary flex items-center gap-2">
                        <Plus className="w-5 h-5" />
                        Upload Record
                    </button>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-4 items-center justify-between">
                    <div className="relative max-w-md w-full">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search by diagnosis, doctor, or date..."
                            className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-sky-500 outline-none transition-all"
                        />
                    </div>
                    <div className="flex gap-3">
                        <button className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-2xl text-slate-600 font-bold text-sm hover:bg-slate-50 transition-all">
                            <Filter className="w-4 h-4" />
                            Filters
                        </button>
                        <button className="px-6 py-3 bg-slate-900 text-white rounded-2xl font-bold text-sm hover:bg-slate-800 transition-all">
                            Export All
                        </button>
                    </div>
                </div>

                {/* Records Table/List */}
                <div className="glass rounded-[2.5rem] border-white overflow-hidden shadow-xl">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50/50">
                            <tr>
                                <th className="px-8 py-6 text-xs font-bold text-slate-500 uppercase tracking-widest">Record Name</th>
                                <th className="px-8 py-6 text-xs font-bold text-slate-500 uppercase tracking-widest">Doctor</th>
                                <th className="px-8 py-6 text-xs font-bold text-slate-500 uppercase tracking-widest">Diagnosis</th>
                                <th className="px-8 py-6 text-xs font-bold text-slate-500 uppercase tracking-widest">Date</th>
                                <th className="px-8 py-6 text-xs font-bold text-slate-500 uppercase tracking-widest">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {[
                                { name: 'Blood_Test_Report.pdf', doctor: 'Dr. Sarah Smith', type: 'Laboratory', date: 'Feb 12, 2026', tags: ['High BP'] },
                                { name: 'X-Ray_Chest.img', doctor: 'Dr. David Wilson', type: 'Radiology', date: 'Jan 28, 2026', tags: ['Checkup'] },
                                { name: 'Prescription_042.pdf', doctor: 'Dr. Michael Chen', type: 'Medication', date: 'Jan 15, 2026', tags: ['Flu'] },
                            ].map((record, i) => (
                                <tr key={i} className="hover:bg-sky-50/50 transition-colors group">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-3">
                                            <div className="p-3 bg-sky-100 rounded-xl text-sky-600 group-hover:bg-sky-600 group-hover:text-white transition-all">
                                                <FileText className="w-5 h-5" />
                                            </div>
                                            <span className="font-bold text-slate-800">{record.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className="text-sm font-medium text-slate-600">{record.doctor}</span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex gap-2">
                                            {record.tags.map(tag => (
                                                <span key={tag} className="text-[10px] font-bold uppercase px-2 py-1 bg-slate-100 text-slate-500 rounded-full">{tag}</span>
                                            ))}
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-sm text-slate-500">{record.date}</td>
                                    <td className="px-8 py-6">
                                        <div className="flex gap-2">
                                            <button className="p-2 text-slate-400 hover:text-sky-600 transition-all"><Eye className="w-5 h-5" /></button>
                                            <button className="p-2 text-slate-400 hover:text-sky-600 transition-all"><Download className="w-5 h-5" /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default RecordsPage;
