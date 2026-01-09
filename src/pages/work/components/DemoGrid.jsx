import React from 'react';
import { UserCheck, Package, Wheat, User, ChevronRight } from 'lucide-react';
import { cn } from '../../../lib/utils';

const DemoGrid = ({ demos, onSelectDemo }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {demos.map((demo) => (
                <div key={demo.id} className="bg-card border border-border rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-primary/30 transition-all group">
                    <div className="flex justify-between items-start mb-4">
                        <span className="text-[10px] font-black text-primary px-2 py-0.5 bg-primary/10 rounded-md">
                            {demo.id}
                        </span>
                        <span className={cn(
                            "px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider",
                            demo.status === 'Completed' ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                        )}>
                            {demo.status}
                        </span>
                    </div>

                    <div className="flex items-center gap-3 mb-5">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold ring-4 ring-background">
                            {demo.visitBy.charAt(0)}
                        </div>
                        <div className="min-w-0">
                            <p className="text-sm font-bold truncate">{demo.visitBy}</p>
                            <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-bold mt-0.5">
                                <UserCheck size={10} /> {demo.manager}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-border/50">
                        <div className="flex items-center justify-between text-[11px]">
                            <div className="flex items-center gap-2 text-muted-foreground font-bold">
                                <Package size={14} className="text-primary/60" />
                                Product
                            </div>
                            <span className="font-bold truncate max-w-[100px]">{demo.product}</span>
                        </div>
                        <div className="flex items-center justify-between text-[11px]">
                            <div className="flex items-center gap-2 text-muted-foreground font-bold">
                                <Wheat size={14} className="text-primary/60" />
                                Crop
                            </div>
                            <span className="font-bold">{demo.crop}</span>
                        </div>
                        <div className="flex items-center justify-between text-[11px]">
                            <div className="flex items-center gap-2 text-muted-foreground font-bold">
                                <User size={14} className="text-primary/60" />
                                Farmers
                            </div>
                            <span className="font-bold">{demo.farmersMet}</span>
                        </div>
                    </div>

                    <button
                        onClick={() => onSelectDemo(demo)}
                        className="w-full mt-5 py-2.5 bg-muted/50 hover:bg-primary hover:text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2"
                    >
                        View Details
                        <ChevronRight size={14} />
                    </button>
                </div>
            ))}
        </div>
    );
};

export default DemoGrid;
