import React from 'react';
import { cn } from '../../lib/utils';

/**
 * EmptyState - Component for displaying empty states
 * 
 * Shows a message when there's no data to display, with optional
 * icon, description, and action button.
 * 
 * @component
 * @param {Object} props
 * @param {React.ComponentType} [props.icon] - Lucide icon component
 * @param {string} [props.title] - Empty state title
 * @param {string} [props.description] - Empty state description
 * @param {React.ReactNode} [props.action] - Action button or element
 * @param {'default'|'compact'} [props.variant='default'] - Display variant
 * @param {string} [props.className] - Additional CSS classes
 * @returns {JSX.Element} EmptyState component
 * 
 * @example
 * <EmptyState
 *   icon={Users}
 *   title="No farmers found"
 *   description="Get started by adding your first farmer"
 *   action={<ActionButton label="Add Farmer" variant="primary" />}
 * />
 */
const EmptyState = ({
    icon: Icon,
    title,
    description,
    action,
    className,
    variant = 'default' // 'default' or 'compact'
}) => {
    return (
        <div className={cn(
            "flex flex-col items-center justify-center text-center",
            variant === 'default' ? "py-20 bg-card border border-border rounded-2xl border-dashed" : "p-12",
            className
        )}>
            {Icon && (
                <div className={cn(
                    "rounded-full flex items-center justify-center mb-4",
                    variant === 'default'
                        ? "w-16 h-16 bg-muted text-muted-foreground"
                        : "w-12 h-12 text-muted-foreground/30"
                )}>
                    <Icon size={variant === 'default' ? 32 : 48} />
                </div>
            )}

            {title && (
                <h3 className={cn(
                    "font-bold text-foreground",
                    variant === 'default' ? "text-xl" : "text-base"
                )}>
                    {title}
                </h3>
            )}

            {description && (
                <p className={cn(
                    "text-muted-foreground mt-2",
                    variant === 'default' ? "max-w-sm" : "text-sm mt-1"
                )}>
                    {description}
                </p>
            )}

            {action && (
                <div className="mt-6">
                    {action}
                </div>
            )}
        </div>
    );
};

export default EmptyState;
