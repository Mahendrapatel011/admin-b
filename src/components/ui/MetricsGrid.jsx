import React from 'react';
import StatCard from './StatCard';
import { cn } from '../../lib/utils';

/**
 * MetricsGrid - Standardized container for StatCard arrays
 * 
 * @component
 * @param {Object} props
 * @param {Array<Object>} props.stats - Array of stat definitions
 * @param {number} [props.cols=4] - Number of columns on large screens (1-6)
 * @param {Function} [props.onStatClick] - Global callback for stat clicking
 * @param {string} [props.className] - Additional grid styles
 */
const MetricsGrid = ({ stats, cols = 4, onStatClick, className }) => {
    if (!stats?.length) return null;

    const gridCols = {
        1: 'lg:grid-cols-1',
        2: 'lg:grid-cols-2',
        3: 'lg:grid-cols-3',
        4: 'lg:grid-cols-4',
        5: 'lg:grid-cols-5',
        6: 'lg:grid-cols-6',
    }[cols] || 'lg:grid-cols-4';

    return (
        <div className={cn(
            "grid grid-cols-1 md:grid-cols-2 gap-6",
            gridCols,
            className
        )}>
            {stats.map((stat, idx) => (
                <StatCard
                    key={idx}
                    {...stat}
                    onClick={() => {
                        if (stat.onClick) stat.onClick(stat.filter);
                        else if (onStatClick) onStatClick(stat.filter);
                    }}
                    className={cn(
                        stat.className,
                        (stat.onClick || onStatClick) && "cursor-pointer hover:shadow-lg transition-all duration-300"
                    )}
                />
            ))}
        </div>
    );
};

export default MetricsGrid;
