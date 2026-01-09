import React from 'react';
import { cn } from '../../../lib/utils';

const AttendanceRules = ({ generalRules, setGeneralRules }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 pt-6 border-t border-border/50">
            <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Monthly Paid Leaves</label>
                <div className="flex items-center gap-3">
                    <input
                        type="number"
                        value={generalRules.paidLeaves}
                        onChange={(e) => setGeneralRules({ ...generalRules, paidLeaves: parseInt(e.target.value) || 0 })}
                        className="w-20 bg-background border border-border rounded-xl px-3 py-2 text-sm font-bold focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                    <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Days / Month</span>
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Sunday Working</label>
                <label className="flex items-center gap-3 cursor-pointer group">
                    <div
                        className={cn(
                            "w-12 h-6 rounded-full transition-all relative overflow-hidden flex items-center px-1 shadow-inner",
                            generalRules.sundayWorking ? "bg-primary" : "bg-muted"
                        )}
                        onClick={() => setGeneralRules({ ...generalRules, sundayWorking: !generalRules.sundayWorking })}
                    >
                        <div className={cn(
                            "w-4 h-4 rounded-full bg-white shadow-md transition-all duration-300",
                            generalRules.sundayWorking ? "translate-x-6" : "translate-x-0"
                        )} />
                    </div>
                    <span className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">Yes (Full Month Working)</span>
                </label>
            </div>

            <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Attendance Policy Info</label>
                <p className="text-[11px] text-muted-foreground leading-snug font-medium border-l-2 border-primary/20 pl-3">
                    Salary will be automatically deducted if leaves exceed the paid limit of <strong className="text-primary">{generalRules.paidLeaves} days</strong>.
                </p>
            </div>
        </div>
    );
};

export default AttendanceRules;
