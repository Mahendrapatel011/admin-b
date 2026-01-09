import React from 'react';
import { Zap, Eye, MapPin, Briefcase, Smartphone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

/**
 * RecentJoinersList - Renders a list of newly onboarded employees with quick actions
 * 
 * @component
 */
const RecentJoinersList = ({ joiners }) => {
    const navigate = useNavigate();

    return (
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col h-full">
            <div className="p-6 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shadow-inner">
                        <Zap size={22} className="text-primary" />
                    </div>
                    <div>
                        <h2 className="text-lg font-black text-foreground uppercase tracking-tight">New Joiners</h2>
                        <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">Recently onboarded staff members</p>
                    </div>
                </div>
                <button
                    onClick={() => navigate('/sales-officer')}
                    className="text-[10px] font-black text-primary hover:underline uppercase tracking-widest transition-colors"
                >
                    View All
                </button>
            </div>
            <div className="divide-y divide-border overflow-y-auto flex-1">
                {joiners.map((employee) => (
                    <div key={employee.id} className="p-4 hover:bg-muted/10 transition-colors flex items-center gap-4 group">
                        <div className="relative">
                            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-black text-lg ring-2 ring-background ring-offset-2 shadow-sm group-hover:scale-105 transition-transform">
                                {employee.name.charAt(0)}
                            </div>
                            <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-background shadow-sm" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                                <p className="font-bold text-foreground truncate group-hover:text-primary transition-colors">{employee.name}</p>
                                <span className="px-1.5 py-0.5 rounded text-[8px] font-black uppercase bg-muted text-muted-foreground tracking-tighter shrink-0">
                                    {employee.role}
                                </span>
                            </div>
                            <div className="flex items-center gap-3 mt-1 text-[10px] font-bold text-muted-foreground uppercase tracking-tight">
                                <span className="flex items-center gap-1"><Smartphone size={12} className="text-muted-foreground/50" /> {employee.mobile}</span>
                                <span className="flex items-center gap-1"><MapPin size={12} className="text-muted-foreground/50" /> {employee.location}</span>
                            </div>

                            {/* Quick Onboarding Actions */}
                            <div className="flex gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-all scale-95 group-hover:scale-100 origin-left">
                                <button
                                    onClick={() => navigate(`/employee/profile/${employee.id}`)}
                                    className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-all text-[9px] font-black uppercase tracking-widest shadow-sm"
                                    title="View Dashboard"
                                >
                                    <Eye size={12} />
                                    Profile
                                </button>
                                <button className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition-all text-[9px] font-black uppercase tracking-widest shadow-sm">
                                    <MapPin size={12} />
                                    Area
                                </button>
                                <button className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg bg-purple-50 text-purple-600 hover:bg-purple-100 transition-all text-[9px] font-black uppercase tracking-widest shadow-sm">
                                    <Briefcase size={12} />
                                    Role
                                </button>
                            </div>
                        </div>
                        <div className="text-right flex flex-col items-end gap-1">
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest bg-emerald-100 text-emerald-800 shadow-sm border border-emerald-200">
                                Active
                            </span>
                            <p className="text-[10px] font-bold text-muted-foreground mt-1 uppercase tracking-tighter opacity-70">{employee.date}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RecentJoinersList;
