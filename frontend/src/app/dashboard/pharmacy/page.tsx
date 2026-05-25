"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import { ShoppingBag, Package, Bell, Search, AlertCircle, CheckCircle } from "lucide-react";

const PharmacyPage = () => {
    return (
        <DashboardLayout>
            <div className="space-y-8">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">Pharmacy & Inventory</h1>
                        <p className="text-slate-500">Manage prescriptions, orders, and drug inventory.</p>
                    </div>
                    <div className="flex gap-4">
                        <button className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-2xl text-slate-600 font-bold text-sm hover:bg-slate-50 transition-all">
                            <Package className="w-5 h-5" />
                            Stock Intake
                        </button>
                        <button className="btn-primary flex items-center gap-2">
                            <ShoppingBag className="w-5 h-5" />
                            Process Order
                        </button>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="glass p-6 rounded-[2rem] border-white flex items-center gap-6">
                        <div className="w-16 h-16 bg-sky-50 rounded-2xl flex items-center justify-center text-sky-600">
                            <AlertCircle className="w-8 h-8" />
                        </div>
                        <div>
                            <p className="text-slate-500 text-sm font-medium">Low Stock Alerts</p>
                            <h3 className="text-2xl font-bold text-slate-900">12 Items</h3>
                        </div>
                    </div>
                    <div className="glass p-6 rounded-[2rem] border-white flex items-center gap-6">
                        <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600">
                            <ShoppingBag className="w-8 h-8" />
                        </div>
                        <div>
                            <p className="text-slate-500 text-sm font-medium">Pending Orders</p>
                            <h3 className="text-2xl font-bold text-slate-900">45 Orders</h3>
                        </div>
                    </div>
                    <div className="glass p-6 rounded-[2rem] border-white flex items-center gap-6">
                        <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
                            <CheckCircle className="w-8 h-8" />
                        </div>
                        <div>
                            <p className="text-slate-500 text-sm font-medium">Completed Today</p>
                            <h3 className="text-2xl font-bold text-slate-900">128</h3>
                        </div>
                    </div>
                </div>

                {/* Main Section */}
                <div className="grid lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-6">
                        <div className="glass p-8 rounded-[2.5rem] border-white">
                            <div className="flex justify-between items-center mb-8">
                                <h3 className="text-xl font-bold">Prescription Verification</h3>
                                <div className="relative w-64">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                    <input type="text" placeholder="Scan or type ID..." className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm outline-none focus:ring-1 focus:ring-sky-500" />
                                </div>
                            </div>

                            <div className="space-y-4">
                                {[
                                    { id: 'RX-9921', patient: 'Sarah Miller', medicine: 'Amoxicillin (500mg)', status: 'Verified' },
                                    { id: 'RX-9922', patient: 'Michael Chen', medicine: 'Lipitor (20mg)', status: 'Pending' },
                                    { id: 'RX-9923', patient: 'David Wilson', medicine: 'Ibuprofen (400mg)', status: 'Processing' },
                                ].map((order, i) => (
                                    <div key={i} className="flex items-center justify-between p-6 rounded-2xl bg-slate-50 border border-transparent hover:border-sky-100 group transition-all">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                                                <FileText className="w-6 h-6 text-slate-400" />
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-sky-600 mb-1">{order.id}</p>
                                                <p className="font-bold text-slate-800">{order.patient}</p>
                                                <p className="text-xs text-slate-500">{order.medicine}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className={`text-[10px] font-bold uppercase px-3 py-1.5 rounded-full ${order.status === 'Verified' ? 'bg-emerald-100 text-emerald-700' :
                                                    order.status === 'Processing' ? 'bg-sky-100 text-sky-700' : 'bg-amber-100 text-amber-700'
                                                }`}>
                                                {order.status}
                                            </span>
                                            <button className="block mt-2 text-xs font-bold text-slate-400 hover:text-sky-600 hover:underline transition-all">Review Details</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="glass p-8 rounded-[2.5rem] bg-indigo-900 text-white border-none shadow-2xl">
                            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <AlertCircle className="w-6 h-6 text-amber-400" />
                                Drug Interactions
                            </h3>
                            <p className="text-indigo-200 text-sm mb-6 leading-relaxed">
                                Our AI-powered systems checks for adverse drug interactions in real-time.
                            </p>
                            <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                                <p className="text-xs text-indigo-300 font-bold uppercase mb-2">Safety Check</p>
                                <p className="text-xs text-white/80 leading-relaxed italic">"Always cross-reference with patient's chronic conditions."</p>
                            </div>
                        </div>

                        <div className="glass p-8 rounded-[2.5rem] border-white">
                            <h3 className="text-lg font-bold mb-6">Recent Alerts</h3>
                            <div className="space-y-4">
                                {[
                                    { msg: 'Insulin stock below 10%', time: '10m ago', color: 'red' },
                                    { msg: 'New prescription from Dr. Smith', time: '1h ago', color: 'sky' },
                                ].map((alert, i) => (
                                    <div key={i} className="flex gap-4">
                                        <div className={`w-2 h-10 rounded-full bg-${alert.color}-500/20 flex items-center justify-center`}>
                                            <div className={`w-2 h-2 rounded-full bg-${alert.color}-500`} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-800">{alert.msg}</p>
                                            <p className="text-xs text-slate-500">{alert.time}</p>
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
export default PharmacyPage;
