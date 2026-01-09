import React from 'react';
import { cn } from '../../lib/utils';

/**
 * StatusBadge - Colored badge component for displaying status
 * 
 * Displays status text with color-coded background and optional icon.
 * Supports multiple predefined color variants.
 * 
 * @component
 * @param {Object} props
 * @param {string} props.status - Status text to display
 * @param {'default'|'primary'|'success'|'warning'|'danger'|'info'|'purple'|'cyan'|'orange'} [props.variant='default'] - Color variant
 * @param {React.ComponentType} [props.icon] - Optional Lucide icon
 * @param {string} [props.className] - Additional CSS classes
 * @returns {JSX.Element} StatusBadge component
 * 
 * @example
 * <StatusBadge status="Active" variant="success" />
 * <StatusBadge status="Pending" variant="warning" icon={Clock} />
 */
const StatusBadge = ({
    status,
    variant = 'default',
    icon: Icon,
    className
}) => {
    // Color variant mappings
    const variants = {
        default: 'bg-slate-100 text-slate-700',
        primary: 'bg-primary/10 text-primary',
        success: 'bg-emerald-100 text-emerald-700',
        warning: 'bg-amber-100 text-amber-700',
        danger: 'bg-rose-100 text-rose-700',
        info: 'bg-blue-100 text-blue-700',
        purple: 'bg-purple-100 text-purple-700',
        cyan: 'bg-cyan-100 text-cyan-700',
        orange: 'bg-orange-100 text-orange-700',
    };

    const variantClass = variants[variant.toLowerCase()] || variants.default;

    return (
        <span className={cn(
            "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider whitespace-nowrap",
            variantClass,
            className
        )}>
            {Icon && <Icon size={10} className={cn(variant === 'warning' && "fill-current")} />}
            {status}
        </span>
    );
};

export default StatusBadge;
