import React from 'react';
import Modal from '../../../components/ui/Modal';
import ActionButton from '../../../components/ui/ActionButton';
import { cn } from '../../../lib/utils';

/**
 * LeaveHistoryModal - Displays a table of past leave records for a specific employee
 * 
 * @component
 */
const LeaveHistoryModal = ({ isOpen, onClose, employee }) => {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={`${employee?.name}'s Leave History`}
            size="lg"
        >
            <div className="space-y-6">
                {/* Employee Info Banner */}
                <div className="bg-primary/5 p-4 rounded-2xl border border-primary/10 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg shadow-inner">
                        {employee?.name.charAt(0)}
                    </div>
                    <div>
                        <h4 className="font-black text-foreground uppercase tracking-tight">{employee?.name}</h4>
                        <p className="text-[10px] text-muted-foreground font-bold font-mono tracking-tighter uppercase">{employee?.id} • {employee?.role}</p>
                    </div>
                </div>

                {/* History Table */}
                <div className="space-y-3">
                    <h5 className="text-[10px] font-black uppercase text-muted-foreground tracking-widest pl-1">Past Records</h5>
                    <div className="border border-border rounded-2xl overflow-hidden shadow-sm">
                        <table className="w-full text-left">
                            <thead className="bg-muted/30">
                                <tr>
                                    <th className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Dates</th>
                                    <th className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Days</th>
                                    <th className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Status</th>
                                    <th className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Reason</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {employee?.history.map((h) => (
                                    <tr key={h.id} className="hover:bg-muted/5 transition-colors">
                                        <td className="px-4 py-3 text-xs font-black text-foreground">{h.from} <span className="text-muted-foreground font-medium">to</span> {h.to}</td>
                                        <td className="px-4 py-3 text-xs font-black text-foreground">{h.days}</td>
                                        <td className="px-4 py-3">
                                            <span className={cn(
                                                "px-2 py-0.5 rounded text-[8px] font-black uppercase border tracking-tighter",
                                                h.status === 'Approved' ? "bg-emerald-50 text-emerald-600 border-emerald-100" :
                                                    h.status === 'Absent' ? "bg-slate-100 text-slate-600 border-slate-200" :
                                                        "bg-rose-50 text-rose-600 border-rose-100"
                                            )}>
                                                {h.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-[10px] text-muted-foreground italic font-medium truncate max-w-[150px]">{h.reason}</td>
                                    </tr>
                                ))}
                                {employee?.history.length === 0 && (
                                    <tr>
                                        <td colSpan="4" className="px-4 py-12 text-center text-[10px] text-muted-foreground font-black uppercase tracking-widest opacity-50 italic">No previous records found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <ActionButton
                    label="Understood"
                    variant="primary"
                    className="w-full h-12 uppercase font-black tracking-widest text-xs rounded-2xl shadow-xl shadow-primary/20"
                    onClick={onClose}
                />
            </div>
        </Modal>
    );
};

export default LeaveHistoryModal;
