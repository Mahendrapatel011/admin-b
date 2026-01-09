import React from 'react';
import { Users, UserCheck, UserX, Clock } from 'lucide-react';
import StatCard from '../../../components/ui/StatCard';

/**
 * EmployeeStats - Renders statistics cards for the employee list
 * 
 * @component
 */
const EmployeeStats = ({ role, employees }) => {
    const stats = [
        {
            label: `Total ${role}s`,
            value: employees.length,
            icon: Users,
            color: 'text-blue-600',
            bg: 'bg-blue-50'
        },
        {
            label: `Active ${role}s`,
            value: employees.filter(e => e.status === 'Active').length,
            icon: UserCheck,
            color: 'text-emerald-600',
            bg: 'bg-emerald-50'
        },
        {
            label: `Inactive ${role}s`,
            value: employees.filter(e => e.status !== 'Active').length,
            icon: UserX,
            color: 'text-rose-600',
            bg: 'bg-rose-50'
        },
        {
            label: 'Recently Added',
            value: employees.filter(e => parseInt(e.id) > 103).length,
            icon: Clock,
            color: 'text-amber-600',
            bg: 'bg-amber-50'
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
                <StatCard
                    key={idx}
                    label={stat.label}
                    value={stat.value}
                    icon={stat.icon}
                    color={stat.color}
                    bg={stat.bg}
                />
            ))}
        </div>
    );
};

export default EmployeeStats;
