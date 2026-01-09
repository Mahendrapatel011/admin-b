import React from 'react';
import { History, Calendar, Clock, User } from 'lucide-react';

const VisitStats = ({ visits }) => {
    const totalVisits = visits.length;
    const completedVisits = visits.filter(v => v.status === 'Completed').length;
    const inProgressVisits = visits.filter(v => v.status === 'In Progress').length;
    const totalFarmers = visits.reduce((sum, v) => sum + (v.farmersMet || 0), 0);

    const stats = [
        { label: 'Total Visits', value: totalVisits, icon: History, color: 'text-primary', bg: 'bg-primary/10', sub: 'All time visits' },
        { label: 'Completed', value: completedVisits, icon: Calendar, color: 'text-emerald-600', bg: 'bg-emerald-50', sub: 'Successfully closed' },
        { label: 'In Progress', value: inProgressVisits, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', sub: 'Active right now' },
        { label: 'Farmers', value: totalFarmers, icon: User, color: 'text-primary', bg: 'bg-primary/10', sub: 'Total interactions' },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, idx) => (
                <div key={idx} className="bg-card border border-border rounded-2xl p-5 shadow-sm hover:shadow-md transition-all">
                    <div className="flex items-center justify-between mb-3">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg}`}>
                            <stat.icon size={24} className={stat.color} />
                        </div>
                        <span className="text-xs font-bold text-muted-foreground uppercase">{stat.label}</span>
                    </div>
                    <p className={`text-3xl font-black ${stat.color === 'text-primary' ? 'text-foreground' : stat.color}`}>{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-1 font-medium">{stat.sub}</p>
                </div>
            ))}
        </div>
    );
};

export default VisitStats;
