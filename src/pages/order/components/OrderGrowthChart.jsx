import React from 'react';
import { BarChart3 } from 'lucide-react';
import Card from '../../../components/ui/Card';

/**
 * OrderGrowthChart - Visualizes 12-month order and revenue trends
 * 
 * @component
 */
const OrderGrowthChart = ({ data }) => {
    return (
        <Card className="lg:col-span-2 p-6 border-border/60 shadow-xl shadow-primary/[0.02]">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h2 className="text-lg font-black flex items-center gap-2 uppercase tracking-tight">
                        <BarChart3 size={20} className="text-primary" />
                        Growth & Sales Analytics
                    </h2>
                    <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest mt-0.5">12 months performance trend</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <span className="w-3 h-3 bg-primary rounded-sm shadow-sm"></span>
                        <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Orders</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-3 h-3 bg-blue-500 rounded-sm shadow-sm"></span>
                        <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Sales (₹)</span>
                    </div>
                </div>
            </div>

            <div className="h-64 flex items-end justify-between gap-1 px-2 relative pt-12">
                {data.map((item, idx) => {
                    const maxSales = Math.max(...data.map(m => m.sales || 1));
                    const height = ((item.sales || 0) / maxSales) * 100;
                    return (
                        <div key={idx} className="flex-1 flex flex-col items-center gap-2 group/bar">
                            <div className="relative w-full flex justify-center items-end group">
                                <div className="absolute -top-16 px-3 py-2 bg-slate-900 text-white text-[10px] font-black rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap z-20 shadow-2xl scale-50 group-hover:scale-100 uppercase tracking-tighter">
                                    <div className="flex flex-col gap-0.5">
                                        <span className="text-primary">{item.orders} Orders</span>
                                        <span className="text-blue-400">₹{item.sales}L Revenue</span>
                                    </div>
                                    <div className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 border-l-4 border-l-transparent border-r-4 border-r-transparent border-t-4 border-t-slate-900" />
                                </div>
                                <div
                                    className="w-full max-w-[20px] bg-primary/20 rounded-t-lg transition-all duration-700 relative overflow-hidden group-hover:bg-primary/30 shadow-inner"
                                    style={{ height: `${height * 1.8}px` }}
                                >
                                    <div
                                        className="absolute bottom-0 left-0 right-0 bg-primary rounded-t-lg transition-all duration-1000 group-hover:scale-y-105 origin-bottom shadow-[0_0_15px_rgba(var(--primary-rgb),0.3)]"
                                        style={{ height: `${(item.orders / Math.max(...data.map(d => d.orders))) * 100}%` }}
                                    />
                                </div>
                                <div
                                    className="w-full max-w-[8px] bg-blue-500/40 rounded-t-md transition-all duration-500 ml-1 group-hover:bg-blue-500/60 shadow-inner"
                                    style={{ height: `${height * 1.5}px` }}
                                />
                            </div>
                            <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{item.month}</span>
                        </div>
                    );
                })}
            </div>
        </Card>
    );
};

export default OrderGrowthChart;
