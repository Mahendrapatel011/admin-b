import React from 'react';
import { BarChart3, TrendingUp } from 'lucide-react';

/**
 * HiringGrowthChart - Visualizes employee hiring trends using a bar chart
 * 
 * @component
 */
const HiringGrowthChart = ({ data }) => {
    return (
        <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
                        <BarChart3 size={20} className="text-primary" />
                        Hiring & Growth
                    </h2>
                    <p className="text-sm text-muted-foreground font-medium">New employee onboarding trend</p>
                </div>
                <select className="bg-background border border-border rounded-lg px-3 py-1.5 text-xs font-black uppercase tracking-wider focus:ring-2 focus:ring-primary/20 transition-all">
                    <option>Last 6 Months</option>
                    <option>Last Year</option>
                </select>
            </div>

            {/* Simple Bar Chart */}
            <div className="flex items-end justify-between gap-2 h-48 px-4">
                {data.map((item, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                        <div className="relative w-full flex justify-center group">
                            <div
                                className="w-full max-w-[40px] bg-primary/10 rounded-t-lg transition-all group-hover:bg-primary/20 relative"
                                style={{ height: `${(item.value / 30) * 180}px` }}
                            >
                                <div
                                    className="absolute bottom-0 left-0 right-0 bg-primary/60 rounded-t-lg group-hover:bg-primary transition-all shadow-lg shadow-primary/20"
                                    style={{ height: `${(item.value / 30) * 180}px` }}
                                />
                                <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all scale-95 group-hover:scale-100 bg-foreground text-background px-3 py-1.5 rounded-lg text-[10px] font-black whitespace-nowrap z-10 shadow-xl">
                                    {item.value} HIRED
                                </div>
                            </div>
                        </div>
                        <span className="text-[10px] font-black text-muted-foreground uppercase tracking-wider">{item.month}</span>
                    </div>
                ))}
            </div>

            <div className="mt-6 p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center shadow-inner">
                    <TrendingUp size={24} className="text-emerald-600" />
                </div>
                <div>
                    <p className="text-sm font-black text-emerald-800 uppercase tracking-tight">Team expansion on track!</p>
                    <p className="text-xs text-emerald-600/80 font-bold">24 new members joined in Q4, meeting 95% of target.</p>
                </div>
            </div>
        </div>
    );
};

export default HiringGrowthChart;
