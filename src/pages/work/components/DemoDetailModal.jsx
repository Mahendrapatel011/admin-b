import React from 'react';
import { Package, Wheat, MapPin, Clock, User, Download } from 'lucide-react';
import Modal from '../../../components/ui/Modal';
import { cn } from '../../../lib/utils';

const DemoDetailModal = ({ isOpen, onClose, demo }) => {
    if (!demo) return null;

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Demo Details"
            maxWidth="max-w-4xl"
        >
            <div className="space-y-6">
                {/* Demo Header Info */}
                <div className="grid grid-cols-2 gap-4 p-4 bg-muted/30 rounded-xl border border-border">
                    <div>
                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">Demo ID</p>
                        <p className="text-sm font-black text-primary">{demo.id}</p>
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">Current Status</p>
                        <span className={cn(
                            "px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider inline-block",
                            demo.status === 'Completed' ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                        )}>
                            {demo.status}
                        </span>
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">Sales Officer</p>
                        <p className="text-sm font-black text-foreground">{demo.visitBy}</p>
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">Reporting Manager</p>
                        <p className="text-sm font-black text-foreground">{demo.manager}</p>
                    </div>
                </div>

                {/* Product & Crop Info */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="p-5 bg-primary/5 border border-primary/20 rounded-2xl shadow-sm">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                                <Package size={18} />
                            </div>
                            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Product Showcase</h3>
                        </div>
                        <p className="text-lg font-black text-foreground">{demo.product}</p>
                    </div>

                    <div className="p-5 bg-emerald-50 border border-emerald-100 rounded-2xl shadow-sm">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600">
                                <Wheat size={18} />
                            </div>
                            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-600">Target Crop</h3>
                        </div>
                        <p className="text-lg font-black text-emerald-800">{demo.crop}</p>
                    </div>
                </div>

                {/* Location & Timing */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="p-5 bg-card border border-border rounded-2xl shadow-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                <MapPin size={18} />
                            </div>
                            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Location Profile</h3>
                        </div>
                        <div className="space-y-3">
                            <div>
                                <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">Tehsil</p>
                                <p className="text-sm font-black">{demo.tehsil}</p>
                            </div>
                            <div>
                                <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">Village</p>
                                <p className="text-sm font-black">{demo.village}</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-5 bg-card border border-border rounded-2xl shadow-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                <Clock size={18} />
                            </div>
                            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Temporal Data</h3>
                        </div>
                        <div className="space-y-3">
                            <div>
                                <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">Clock In</p>
                                <p className="text-sm font-black text-emerald-600">{demo.startTime}</p>
                            </div>
                            {demo.endTime && (
                                <div>
                                    <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">Clock Out</p>
                                    <p className="text-sm font-black text-rose-500">{demo.endTime}</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Demo Notes */}
                {demo.notes && (
                    <div className="p-5 bg-purple-50 border border-purple-100 rounded-2xl">
                        <h4 className="text-xs font-black text-purple-800 uppercase tracking-wider mb-3">Demo Notes / Observations</h4>
                        <p className="text-sm text-purple-900 leading-relaxed whitespace-pre-wrap">{demo.notes}</p>
                    </div>
                )}

                {/* Farmers Met Summary */}
                <div className="p-5 bg-primary/5 border border-primary/10 rounded-2xl shadow-inner">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                                <User size={18} />
                            </div>
                            <h3 className="text-[10px] font-black uppercase tracking-[0.2em]">Audience Engagement</h3>
                        </div>
                        <div className="px-4 py-1.5 bg-primary text-primary-foreground rounded-xl shadow-lg shadow-primary/20">
                            <span className="text-xs font-black">{demo.farmersMet} Farmers Reached</span>
                        </div>
                    </div>
                    <p className="text-xs text-muted-foreground italic font-medium">
                        Detailed farmer attendance records and demonstration media will be displayed here in the production environment.
                    </p>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-3 pt-6 border-t border-border">
                    <button
                        onClick={onClose}
                        className="px-6 py-2.5 border border-border rounded-xl text-sm font-black hover:bg-muted transition-all"
                    >
                        Dismiss
                    </button>
                    <button
                        className="px-6 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-black hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 flex items-center gap-2 hover:scale-105 active:scale-95"
                    >
                        <Download size={18} />
                        Export Session Log
                    </button>
                </div>
            </div>
        </Modal>
    );
};

export default DemoDetailModal;
