import React from 'react';
import { Calendar, Check, X, History, FileText } from 'lucide-react';
import { cn } from '../../../lib/utils';

/**
 * LeaveTable - Renders the data table for leave requests
 * 
 * @component
 */
const LeaveTable = ({ requests, onAction, onOpenHistory }) => {
    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    };

    return (
        <div className="overflow-x-auto border border-border rounded-2xl">
            <table className="w-full text-left border-collapse">
                <thead className="bg-muted/40">
                    <tr>
                        <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Employee</th>
                        <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Duration</th>
                        <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Reason</th>
                        <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Applied On</th>
                        <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Status</th>
                        <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-border">
                    {requests.map((req) => {
                        const employee = req.employee || {};
                        const name = employee.name || req.name || 'Unknown';
                        const empId = employee.employeeId || req.employeeId || 'N/A';
                        const role = employee.designation || req.role || 'N/A';
                        const from = req.startDate || req.from;
                        const to = req.endDate || req.to;
                        const days = req.daysCount || req.days || 1;
                        const appliedOn = req.createdAt || req.appliedOn;
                        const type = req.type || 'Personal';

                        return (
                            <tr key={req._id || req.id} className="hover:bg-muted/5 transition-colors group">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold shadow-sm">
                                            {name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-foreground leading-tight">{name}</p>
                                            <p className="text-[10px] text-muted-foreground font-medium">{empId} • {role}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2 text-foreground">
                                        <Calendar size={14} className="text-muted-foreground" />
                                        <span className="text-xs font-black">{formatDate(from)} <span className="text-muted-foreground font-medium lowercase">to</span> {formatDate(to)}</span>
                                    </div>
                                    <p className="text-[10px] text-muted-foreground font-bold mt-1 uppercase tracking-wider">{days} Day(s) • {type}</p>
                                </td>
                                <td className="px-6 py-4 max-w-xs">
                                    <p className="text-[11px] text-foreground font-medium leading-relaxed italic border-l-2 border-primary/20 pl-2">
                                        {req.reason}
                                    </p>
                                </td>
                                <td className="px-6 py-4 text-xs font-medium text-muted-foreground">
                                    {formatDate(appliedOn)}
                                </td>
                                <td className="px-6 py-4">
                                    <span className={cn(
                                        "px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest",
                                        req.status === 'Approved' ? "bg-emerald-50 text-emerald-600 border border-emerald-100" :
                                            req.status === 'Pending' ? "bg-amber-50 text-amber-600 border border-amber-100" :
                                                "bg-rose-50 text-rose-600 border border-rose-100"
                                    )}>
                                        {req.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center justify-end gap-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all">
                                        {req.status === 'Pending' && (
                                            <>
                                                <button
                                                    onClick={() => onAction(req._id || req.id, 'Approved')}
                                                    className="p-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-600 hover:text-white transition-all border border-emerald-200"
                                                    title="Approve"
                                                >
                                                    <Check size={16} />
                                                </button>
                                                <button
                                                    onClick={() => onAction(req._id || req.id, 'Rejected')}
                                                    className="p-2 bg-rose-50 text-rose-600 rounded-lg hover:bg-rose-600 hover:text-white transition-all border border-rose-200"
                                                    title="Reject"
                                                >
                                                    <X size={16} />
                                                </button>
                                            </>
                                        )}
                                        <button
                                            onClick={() => onOpenHistory(req)}
                                            className="p-2 bg-primary/5 text-primary rounded-lg hover:bg-primary hover:text-white transition-all border border-primary/20"
                                            title="View History"
                                        >
                                            <History size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
            {requests.length === 0 && (
                <div className="py-20 text-center space-y-4">
                    <div className="w-16 h-16 bg-muted/30 rounded-full flex items-center justify-center mx-auto text-muted-foreground shadow-inner">
                        <FileText size={32} />
                    </div>
                    <p className="text-muted-foreground font-black uppercase tracking-widest text-xs opacity-60">No leave requests found.</p>
                </div>
            )}
        </div>
    );
};

export default LeaveTable;
