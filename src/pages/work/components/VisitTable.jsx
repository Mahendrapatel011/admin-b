import React from 'react';
import { MapPin, Clock, ChevronRight, UserCheck } from 'lucide-react';
import { cn } from '../../../lib/utils';

const VisitTable = ({ visits, onSelectVisit, showEmployee = true, showManager = true }) => {
    return (
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-muted/30 border-b border-border">
                            <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-muted-foreground">Visit ID</th>
                            {showEmployee && <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-muted-foreground">Employee</th>}
                            {showManager && <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-muted-foreground">Manager</th>}
                            <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-muted-foreground">Location</th>
                            <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-muted-foreground">Timings start / end</th>
                            <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-muted-foreground">Farmers count</th>
                            <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-muted-foreground">Status</th>
                            <th className="px-6 py-4 text-right"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {visits.map((visit) => (
                            <tr key={visit.id} className="hover:bg-muted/10 transition-colors group">
                                <td className="px-6 py-4">
                                    <span className="text-xs font-black tracking-tighter text-foreground group-hover:text-primary transition-colors">
                                        {visit.id}
                                    </span>
                                </td>
                                {showEmployee && (
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs ring-4 ring-background">
                                                {visit.visitBy.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-foreground leading-none">{visit.visitBy}</p>
                                                <p className="text-[10px] text-muted-foreground mt-1 font-medium italic">{visit.officerId}</p>
                                            </div>
                                        </div>
                                    </td>
                                )}
                                {showManager && (
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                                            <UserCheck size={14} className="text-muted-foreground" />
                                            {visit.manager}
                                        </div>
                                    </td>
                                )}
                                <td className="px-6 py-4">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-1.5 text-xs font-bold text-foreground">
                                            <span>{visit.tehsil}</span>
                                            <span className="text-muted-foreground">/</span>
                                            <span className="text-muted-foreground font-medium">{visit.village || 'N/A'}</span>
                                            {visit.location && (
                                                <a
                                                    href={`https://www.google.com/maps?q=${visit.location.lat},${visit.location.lng}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="ml-1 hover:text-blue-600 transition-colors group/map"
                                                    title="View on Google Maps"
                                                    onClick={(e) => e.stopPropagation()} // Prevent row click
                                                >
                                                    <MapPin size={14} className="text-primary group-hover/map:text-blue-600 group-hover/map:scale-125 transition-transform" />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="space-y-1 text-[11px] font-bold">
                                        <div className="flex items-center gap-1.5 text-emerald-600">
                                            <Clock size={12} />
                                            {visit.startTime}
                                        </div>
                                        {visit.endTime && (
                                            <div className="flex items-center gap-1.5 text-rose-500">
                                                <Clock size={12} />
                                                {visit.endTime}
                                            </div>
                                        )}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                            <span className="text-sm font-black text-primary">{visit.farmersMet}</span>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={cn(
                                        "px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider",
                                        visit.status === 'Completed' ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700 animate-pulse"
                                    )}>
                                        {visit.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button
                                        onClick={() => onSelectVisit(visit)}
                                        className="p-2 rounded-lg hover:bg-primary/10 text-muted-foreground hover:text-primary transition-all"
                                    >
                                        <ChevronRight size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default VisitTable;
