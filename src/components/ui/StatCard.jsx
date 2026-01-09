import React from 'react';
import { cn } from '../../lib/utils';
import { ArrowUpRight, ArrowDownRight, CheckCircle2 } from 'lucide-react';
import Card from './Card';

/**
 * StatCard - Statistics display card component
 * 
 * Displays a metric with icon, optional trend indicator, and active state.
 * Commonly used in dashboards to show KPIs and statistics.
 * 
 * Features:
 * - Icon with customizable color and background
 * - Trend indicator (up/down) with percentage
 * - Active state with checkmark
 * - Hover animation on icon
 * - Optional click handler
 * 
 * @component
 * @param {Object} props
 * @param {string} props.label - Stat label (e.g., "Total Users")
 * @param {string|number} props.value - Stat value to display
 * @param {React.ComponentType} [props.icon] - Lucide icon component
 * @param {'up'|'down'} [props.trend] - Trend direction
 * @param {string} [props.trendValue] - Trend percentage (e.g., "+12%")
 * @param {string} [props.color='text-primary'] - Icon and value color class
 * @param {string} [props.bg='bg-primary/10'] - Icon background color class
 * @param {string} [props.borderColor] - Custom border color class
 * @param {Function} [props.onClick] - Click handler
 * @param {boolean} [props.isActive] - Shows active state with checkmark
 * @param {string} [props.className] - Additional CSS classes
 * @returns {JSX.Element} StatCard component
 * 
 * @example
 * <StatCard
 *   label="Total Farmers"
 *   value="1,234"
 *   icon={Users}
 *   trend="up"
 *   trendValue="+12%"
 *   color="text-emerald-600"
 *   bg="bg-emerald-100"
 * />
 */
const StatCard = ({
    label,
    value,
    icon: Icon,
    trend,
    trendValue,
    color = "text-primary",
    bg = "bg-primary/10",
    borderColor,
    onClick,
    isActive,
    className
}) => {
    return (
        <Card
            onClick={onClick}
            className={cn(
                "p-6 relative overflow-hidden group",
                borderColor,
                isActive && "ring-2 ring-primary ring-offset-2",
                className
            )}
        >
            <div className="flex items-start justify-between mb-4">
                <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110",
                    bg,
                    color
                )}>
                    {Icon && <Icon size={24} />}
                </div>
                {trend && (
                    <div className={cn(
                        "flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium",
                        trend === 'up' ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"
                    )}>
                        {trend === 'up' ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                        {trendValue}
                    </div>
                )}
                {isActive && (
                    <div className="absolute top-2 right-2 text-primary">
                        <CheckCircle2 size={16} className="fill-primary text-primary-foreground" />
                    </div>
                )}
            </div>
            <h3 className="text-sm font-semibold text-muted-foreground mb-1 uppercase tracking-wider">{label}</h3>
            <p className={cn("text-3xl font-bold tracking-tight", color)}>{value}</p>
        </Card>
    );
};

export default StatCard;
