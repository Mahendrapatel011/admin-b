import React from 'react';
import { BarChart3 } from 'lucide-react';
import Card from '../../../components/ui/Card';

const InventoryGrowthChart = ({ data }) => {
    return (
        <Card className="lg:col-span-2 p-6">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
                        <BarChart3 size={20} className="text-primary" />
                        Inventory Growth
                    </h2>
                    <p className="text-sm text-muted-foreground">Monthly product addition trend</p>
                </div>
            </div>
            <div className="flex items-end justify-between gap-2 h-56 px-4">
                {data.map((item, idx) => {
                    const maxVal = Math.max(...data.map(s => s.value)) || 1;
                    const height = (item.value / maxVal) * 100;
                    return (
                        <div key={idx} className="flex-1 flex flex-col items-center gap-2 group/bar">
                            <div className="relative w-full flex justify-center group">
                                <div className="absolute -top-8 px-2 py-1 bg-primary text-primary-foreground text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                                    {item.value} units
                                    <div className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 border-l-4 border-l-transparent border-r-4 border-r-transparent border-t-4 border-t-primary" />
                                </div>

                                <div
                                    className="w-full max-w-[32px] bg-primary/10 rounded-t-lg transition-all duration-500 relative overflow-hidden"
                                    style={{ height: `${height * 1.8}px` }}
                                >
                                    <div
                                        className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary to-primary/80 rounded-t-lg transition-all duration-500 group-hover:from-primary/90 group-hover:to-primary"
                                        style={{ height: '100%' }}
                                    />
                                    <div className="absolute top-0 left-0 right-0 h-full w-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                                </div>
                            </div>
                            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-tighter">{item.month}</span>
                        </div>
                    );
                })}
            </div>
        </Card>
    );
};

export default InventoryGrowthChart;
