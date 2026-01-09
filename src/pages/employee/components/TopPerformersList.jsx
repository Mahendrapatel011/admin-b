import React from 'react';
import { Crown, MapPin, Star } from 'lucide-react';
import { cn } from '../../../lib/utils';

/**
 * TopPerformersList - Renders a curated list of high-achieving employees
 * 
 * @component
 */
const TopPerformersList = ({ performers }) => {
    return (
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col h-full">
            <div className="p-6 border-b border-border bg-gradient-to-r from-purple-50 to-indigo-50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center shadow-sm">
                        <Crown size={22} className="text-purple-600" />
                    </div>
                    <div>
                        <h2 className="text-lg font-black text-foreground uppercase tracking-tight">Top Performers</h2>
                        <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">Based on sales & field visits</p>
                    </div>
                </div>
                <button className="text-[10px] font-black text-primary hover:underline hover:text-primary/80 uppercase tracking-widest transition-colors">
                    Full Leaderboard
                </button>
            </div>
            <div className="divide-y divide-border overflow-y-auto flex-1">
                {performers.map((employee, idx) => (
                    <div key={employee.id} className="p-4 hover:bg-muted/10 transition-colors flex items-center gap-4 group">
                        <div className={cn(
                            "w-9 h-9 rounded-full flex items-center justify-center font-black text-sm shadow-sm ring-2 ring-background ring-offset-2",
                            idx === 0 ? "bg-amber-100 text-amber-700 ring-amber-500/30" :
                                idx === 1 ? "bg-slate-200 text-slate-600 ring-slate-400/30" :
                                    idx === 2 ? "bg-orange-100 text-orange-700 ring-orange-500/30" :
                                        "bg-muted text-muted-foreground"
                        )}>
                            {idx + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                                <p className="font-bold text-foreground truncate group-hover:text-primary transition-colors">{employee.name}</p>
                                <span className="text-[9px] font-black uppercase bg-muted px-1.5 py-0.5 rounded text-muted-foreground tracking-tighter shrink-0">{employee.role}</span>
                            </div>
                            <div className="flex items-center gap-3 mt-1 text-[10px] font-bold text-muted-foreground uppercase tracking-tight">
                                <span className="flex items-center gap-1"><MapPin size={12} className="text-primary/60" /> {employee.visits} Visits</span>
                                <span className="flex items-center gap-1"><Star size={12} className="text-amber-500 fill-amber-500" /> {employee.rating} Rating</span>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="font-black text-primary text-base tracking-tight">{employee.sales}</p>
                            <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Revenue</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TopPerformersList;
