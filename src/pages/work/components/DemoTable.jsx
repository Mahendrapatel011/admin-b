import React from 'react';
import { Package, Wheat, MapPin, ChevronRight } from 'lucide-react';
import { cn } from '../../../lib/utils';

const DemoTable = ({ demos, onSelectDemo, showEmployee = true, showManager = true }) => {
    return (
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-muted/30 border-b border-border">
                            <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-muted-foreground">Demo ID</th>
                            {showEmployee && <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-muted-foreground">Employee</th>}
                            {showManager && <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-muted-foreground">Manager</th>}
                            <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-muted-foreground">Location</th>
                            <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-muted-foreground">Timings start / end</th>
                            <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-muted-foreground">Farmers count</th>
                            <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-muted-foreground">Product count</th>
                            <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-muted-foreground">Crop count</th>
                            <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-muted-foreground">Status</th>
                            <th className="px-6 py-4 text-right"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {demos.map((demo) => (
                            <tr key={demo.id} className="hover:bg-muted/10 transition-colors group">
                                {/* Demo ID */}
                                <td className="px-6 py-4">
                                    <span className="text-xs font-black tracking-tighter text-foreground group-hover:text-primary transition-colors">
                                        {demo.id}
                                    </span>
                                </td>

                                {/* Officer Details */}
                                {/* Officer Details */}
                                {showEmployee && (
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs ring-4 ring-background">
                                                {demo.visitBy.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-foreground leading-none">{demo.visitBy}</p>
                                                <p className="text-[10px] text-muted-foreground mt-1 font-medium italic">{demo.officerId}</p>
                                            </div>
                                        </div>
                                    </td>
                                )}

                                {/* Manager */}
                                {showManager && (
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                                            <svg className="w-3.5 h-3.5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                            </svg>
                                            <span>{demo.manager || 'N/A'}</span>
                                        </div>
                                    </td>
                                )}

                                {/* Location */}
                                <td className="px-6 py-4">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-1.5 text-xs font-bold text-foreground">
                                            <span>{demo.tehsil}</span>
                                            <span className="text-muted-foreground">/</span>
                                            <span className="text-muted-foreground font-medium">{demo.village || 'N/A'}</span>
                                            {demo.location && (
                                                <a
                                                    href={`https://www.google.com/maps?q=${demo.location.lat},${demo.location.lng}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="ml-1 hover:text-purple-600 transition-colors group/map"
                                                    title="View on Google Maps"
                                                    onClick={(e) => e.stopPropagation()}
                                                >
                                                    <MapPin size={14} className="text-primary group-hover/map:text-purple-600 group-hover/map:scale-125 transition-transform" />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </td>

                                {/* Timings */}
                                <td className="px-6 py-4">
                                    <div className="space-y-1">
                                        <div className="text-xs font-bold text-emerald-600">{demo.startTime}</div>
                                        {demo.endTime && (
                                            <div className="text-xs font-bold text-rose-500">{demo.endTime}</div>
                                        )}
                                    </div>
                                </td>

                                {/* Farmers count */}
                                <td className="px-6 py-4">
                                    <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-black">
                                        {demo.farmersMet || 0}
                                    </span>
                                </td>

                                {/* Product count */}
                                <td className="px-6 py-4">
                                    <span className="px-2.5 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-black">
                                        {demo.productCount || 0}
                                    </span>
                                </td>

                                {/* Crop count */}
                                <td className="px-6 py-4">
                                    <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-black">
                                        {demo.cropCount || 0}
                                    </span>
                                </td>

                                {/* Status */}
                                <td className="px-6 py-4">
                                    <span className={cn(
                                        "px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider",
                                        demo.status === 'Completed' ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700 animate-pulse"
                                    )}>
                                        {demo.status}
                                    </span>
                                </td>

                                {/* Action */}
                                <td className="px-6 py-4 text-right">
                                    <button
                                        onClick={() => onSelectDemo(demo)}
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

export default DemoTable;
