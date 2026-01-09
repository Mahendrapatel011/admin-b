import React from 'react';
import {
    User,
    Calendar,
    AlertCircle,
    Clock,
    Tag,
    MessageSquare,
    UserCheck,
    ChevronRight,
    History
} from 'lucide-react';
import { cn } from '../../lib/utils';

const ComplaintDetail = ({ complaint, onUpdateStatus, onAssignHandler }) => {
    if (!complaint) return null;

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'Urgent': return 'bg-rose-100 text-rose-700 border-rose-200';
            case 'High': return 'bg-amber-100 text-amber-700 border-amber-200';
            case 'Medium': return 'bg-blue-100 text-blue-700 border-blue-200';
            default: return 'bg-slate-100 text-slate-700 border-slate-200';
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'New': return 'bg-amber-100 text-amber-700';
            case 'Pending': return 'bg-blue-100 text-blue-700';
            case 'Resolved': return 'bg-emerald-100 text-emerald-700';
            default: return 'bg-slate-100 text-slate-700';
        }
    };

    return (
        <div className="space-y-6">
            {/* Header / Basic Info */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 bg-muted/30 rounded-xl border border-border">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <AlertCircle size={24} />
                    </div>
                    <div>
                        <div className="flex items-center gap-2">
                            <h2 className="text-lg font-bold text-foreground">{complaint.id}</h2>
                            <span className={cn(
                                "px-2.5 py-0.5 rounded-full text-xs font-bold",
                                getStatusColor(complaint.status)
                            )}>
                                {complaint.status}
                            </span>
                        </div>
                        <p className="text-sm text-muted-foreground">Registered on {complaint.date}</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <span className={cn(
                        "px-3 py-1 rounded-full text-xs font-semibold border",
                        getPriorityColor(complaint.priority)
                    )}>
                        {complaint.priority} Priority
                    </span>
                </div>
            </div>

            {/* Content Sections */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Farmer & Creator Info */}
                <div className="space-y-4">
                    <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
                        <h3 className="text-sm font-bold text-foreground mb-4 flex items-center gap-2">
                            <User size={16} className="text-primary" />
                            Person Details
                        </h3>
                        <div className="space-y-3">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-muted-foreground font-medium">Farmer Name</span>
                                <span className="text-foreground font-semibold">{complaint.farmer}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-muted-foreground font-medium">Created By</span>
                                <span className="text-foreground font-semibold italic">{complaint.createdBy}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm border-t border-dashed border-border pt-3">
                                <span className="text-muted-foreground font-medium">Assigned Handler</span>
                                <div className="flex items-center gap-2">
                                    <UserCheck size={14} className="text-emerald-500" />
                                    <span className="text-foreground font-semibold">{complaint.handler}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
                        <h3 className="text-sm font-bold text-foreground mb-4 flex items-center gap-2">
                            <Tag size={16} className="text-primary" />
                            Classification
                        </h3>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between items-center">
                                <span className="text-muted-foreground font-medium">Category</span>
                                <span className="px-2 py-0.5 bg-muted rounded text-foreground font-medium">{complaint.type}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Complaint Details */}
                <div className="space-y-4">
                    <div className="bg-card border border-border rounded-xl p-5 shadow-sm h-full">
                        <h3 className="text-sm font-bold text-foreground mb-4 flex items-center gap-2">
                            <MessageSquare size={16} className="text-primary" />
                            Issue Description
                        </h3>
                        <div className="space-y-4">
                            <div>
                                <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">Subject</h4>
                                <p className="text-sm font-semibold text-foreground leading-relaxed">
                                    {complaint.subject}
                                </p>
                            </div>
                            <div>
                                <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">Detailed Message</h4>
                                <div className="p-3 bg-muted/20 rounded-lg border border-border italic text-sm text-foreground/80 leading-relaxed">
                                    {complaint.description || "The farmer has reported an issue regarding the quality of the fertilizer delivered. The bag was found to be torn and moisture had seeped in, making it unusable for application. Immediate replacement is requested."}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Activity / Progress Timeline (Static Mock) */}
            <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
                <h3 className="text-sm font-bold text-foreground mb-6 flex items-center gap-2">
                    <History size={16} className="text-primary" />
                    Timeline & Actions
                </h3>
                <div className="space-y-8 relative before:absolute before:inset-0 before:left-[17px] before:w-px before:bg-border before:mt-2 before:mb-2">
                    <div className="relative pl-10">
                        <div className="absolute left-0 top-1 w-9 h-9 border-4 border-background bg-primary rounded-full flex items-center justify-center text-primary-foreground shadow-sm z-10">
                            <Clock size={16} />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-foreground italic">{complaint.status} Phase</p>
                            <p className="text-xs text-muted-foreground">Current system status as of today</p>
                        </div>
                    </div>
                    <div className="relative pl-10">
                        <div className="absolute left-0 top-1 w-9 h-9 border-4 border-background bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-sm z-10">
                            <ChevronRight size={16} />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-foreground">Complaint Registered</p>
                            <p className="text-xs text-muted-foreground">{complaint.date} | Successfully logged into the system</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3 pt-6 border-t border-border">
                <button
                    onClick={() => onUpdateStatus(complaint)}
                    className="px-6 py-2 rounded-lg bg-emerald-100 text-emerald-700 text-sm font-bold hover:bg-emerald-200 transition-colors"
                >
                    Update Status
                </button>
                <button
                    onClick={() => onAssignHandler(complaint)}
                    className="px-6 py-2 rounded-lg bg-blue-100 text-blue-700 text-sm font-bold hover:bg-blue-200 transition-colors"
                >
                    Assign to Different Handler
                </button>
            </div>
        </div>
    );
};

export default ComplaintDetail;
