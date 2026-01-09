import React from 'react';
import { cn } from '../../../lib/utils';

/**
 * MetaStats - Renders a grid of statistics cards for product metadata
 * 
 * @component
 * @param {Object} props
 * @param {Array} props.stats - Array of statistic objects { label, value, icon, color, bg }
 */
const MetaStats = ({ stats }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, idx) => (
                <div key={idx} className="bg-card border border-border p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center mb-4", stat.bg, stat.color)}>
                        <stat.icon size={24} />
                    </div>
                    <h3 className="text-sm font-semibold text-muted-foreground mb-1 uppercase tracking-wider">{stat.label}</h3>
                    <p className={cn("text-3xl font-bold", stat.color)}>{stat.value}</p>
                </div>
            ))}
        </div>
    );
};

export default MetaStats;
