import React from 'react';
import { User, Download } from 'lucide-react';
import Modal from '../../../components/ui/Modal';
import StatusBadge from '../../../components/ui/StatusBadge';
import ActionButton from '../../../components/ui/ActionButton';
import { cn } from '../../../lib/utils';

const ComplaintDetailModal = ({ isOpen, onClose, complaint, onUpdateStatus }) => {
    if (!complaint) return null;

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={`Complaint Detail - ${complaint.id}`}
            maxWidth="max-w-3xl"
        >
            <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-primary/5 rounded-2xl border border-primary/10 gap-4">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20">
                            <User className="text-primary w-8 h-8" />
                        </div>
                        <div>
                            <h4 className="font-black text-lg text-foreground">{complaint.creator}</h4>
                            <div className="flex items-center gap-2 mt-1">
                                <span className="text-[10px] font-black px-2 py-0.5 bg-background border border-border rounded-lg text-muted-foreground uppercase">{complaint.category}</span>
                                <span className="text-sm font-bold text-muted-foreground">| {complaint.phone}</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col items-end gap-2 text-right">
                        <StatusBadge status={complaint.status} variant={complaint.status === 'Resolved' ? 'success' : 'warning'} />
                        <span className="text-[10px] font-black text-muted-foreground uppercase tracking-wider">Created: {complaint.date}</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <div>
                            <h5 className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2">Subject</h5>
                            <p className="text-sm font-black text-foreground">{complaint.subject}</p>
                        </div>
                        <div>
                            <h5 className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2">Issue Description</h5>
                            <div className="p-4 bg-muted/30 rounded-2xl border border-border/50 shadow-inner">
                                <p className="text-sm leading-relaxed text-muted-foreground font-medium">{complaint.description}</p>
                            </div>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <h5 className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2">Issue Type</h5>
                                <span className="text-sm font-black text-foreground">{complaint.type}</span>
                            </div>
                            <div>
                                <h5 className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2">Priority</h5>
                                <span className={cn(
                                    "text-[10px] font-black px-2 py-1 rounded-md uppercase tracking-wider shadow-sm",
                                    complaint.priority === 'High' ? "bg-rose-100 text-rose-700" :
                                        complaint.priority === 'Medium' ? "bg-amber-100 text-amber-700" : "bg-blue-100 text-blue-700"
                                )}>{complaint.priority}</span>
                            </div>
                        </div>
                        <div>
                            <h5 className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2">Handler Assigned</h5>
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center text-primary border border-primary/10">
                                    <User size={14} />
                                </div>
                                <span className="text-sm font-black text-foreground">{complaint.handler}</span>
                            </div>
                        </div>
                        <div>
                            <h5 className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2">Service Location</h5>
                            <p className="text-sm font-bold text-muted-foreground leading-snug">{complaint.address}</p>
                        </div>
                    </div>
                </div>

                <div className="space-y-4">
                    <h5 className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Activity Timeline</h5>
                    <div className="relative space-y-6 before:absolute before:inset-0 before:ml-2.5 before:h-full before:w-0.5 before:bg-muted">
                        {complaint.timeline?.map((item, idx) => (
                            <div key={idx} className="relative pl-10">
                                <div className="absolute left-0 top-1 w-5 h-5 rounded-full bg-background border-2 border-primary ring-4 ring-primary/5 shadow-md flex items-center justify-center z-10">
                                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                                </div>
                                <div className="flex flex-col gap-1 bg-card border border-border rounded-xl p-3 shadow-sm hover:shadow-md transition-shadow">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[11px] font-black text-foreground uppercase tracking-tight">{item.event}</span>
                                        <span className="text-[9px] font-black text-muted-foreground uppercase">{item.date}</span>
                                    </div>
                                    <p className="text-xs text-muted-foreground italic font-medium">"{item.remark}"</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex gap-3 pt-6 border-t border-border">
                    <ActionButton
                        label="Update Progress"
                        onClick={() => { onClose(); onUpdateStatus(); }}
                        variant="primary"
                        className="flex-1 h-12 rounded-2xl shadow-lg shadow-primary/20"
                    />
                    <ActionButton
                        label="Close Detail"
                        onClick={onClose}
                        variant="outline"
                        className="flex-1 h-12 rounded-2xl"
                    />
                </div>
            </div>
        </Modal>
    );
};

export default ComplaintDetailModal;
