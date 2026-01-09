import React from 'react';
import { FlaskConical, Calendar, Clock, User, Package } from 'lucide-react';

const DemoStats = ({ demos }) => {
    const totalDemos = demos.length;
    const completedDemos = demos.filter(d => d.status === 'Completed').length;
    const inProgressDemos = demos.filter(d => d.status === 'In Progress').length;
    const totalFarmers = demos.reduce((sum, d) => sum + (d.farmersMet || 0), 0);
    const uniqueProducts = new Set(demos.map(d => d.product)).size;

    const stats = [
        { label: 'Total Demos', value: totalDemos, icon: FlaskConical, color: 'text-primary', bg: 'bg-primary/10', sub: 'All time demos' },
        { label: 'Completed', value: completedDemos, icon: Calendar, color: 'text-emerald-600', bg: 'bg-emerald-50', sub: 'Successfully done' },
        { label: 'In Progress', value: inProgressDemos, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', sub: 'Active now' },
        { label: 'Farmers', value: totalFarmers, icon: User, color: 'text-primary', bg: 'bg-primary/10', sub: 'Total reached' },
        { label: 'Products', value: uniqueProducts, icon: Package, color: 'text-primary', bg: 'bg-primary/10', sub: 'Unique demonstrated' },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {stats.map((stat, idx) => (
                <div key={idx} className="bg-card border border-border rounded-2xl p-5 shadow-sm hover:shadow-md transition-all">
                    <div className="flex items-center justify-between mb-3">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg}`}>
                            <stat.icon size={24} className={stat.color} />
                        </div>
                        <span className="text-xs font-black text-muted-foreground uppercase">{stat.label}</span>
                    </div>
                    <p className={`text-3xl font-black ${stat.color === 'text-primary' ? 'text-foreground' : stat.color}`}>{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-1 font-medium">{stat.sub}</p>
                </div>
            ))}
        </div>
    );
};

export default DemoStats;
