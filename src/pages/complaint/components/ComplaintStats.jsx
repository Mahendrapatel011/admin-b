import React from 'react';
import { AlertCircle, Clock, CheckCircle2 } from 'lucide-react';
import StatCard from '../../../components/ui/StatCard';

const ComplaintStats = ({ total, pending, resolved, statusFilter, onFilterChange }) => {
    const stats = [
        { label: 'Total Complaints', value: total, icon: AlertCircle, color: 'text-primary', bg: 'bg-primary/10', filter: 'All' },
        { label: 'Pending', value: pending, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', filter: 'Pending' },
        { label: 'Resolved', value: resolved, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50', filter: 'Resolved' },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, idx) => (
                <StatCard
                    key={idx}
                    label={stat.label}
                    value={stat.value}
                    icon={stat.icon}
                    color={stat.color}
                    bg={stat.bg}
                    isActive={statusFilter === stat.filter}
                    onClick={() => onFilterChange(stat.filter)}
                    className="cursor-pointer"
                />
            ))}
        </div>
    );
};

export default ComplaintStats;
