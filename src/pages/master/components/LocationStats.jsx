import React from 'react';
import { cn } from '../../../lib/utils';

const LocationStats = ({ stats }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, idx) => (
                <div key={idx} className="bg-card border border-border p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all border-l-4 group" style={{ borderLeftColor: 'currentColor' }}>
                    <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform", stat.bg, stat.color)}>
                        <stat.icon size={24} />
                    </div>
                    <h3 className="text-xs font-black text-muted-foreground mb-1 uppercase tracking-widest">{stat.label}</h3>
                    <p className={cn("text-3xl font-black", stat.color)}>{stat.value}</p>
                </div>
            ))}
        </div>
    );
};

export default LocationStats;
