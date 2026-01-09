import React from 'react';
import { cn } from '../../lib/utils';

/**
 * ActionButton - Reusable button component with icon support
 * 
 * A styled button with multiple variant styles and optional icon.
 * Includes active state animation (scale down on click).
 * 
 * @component
 * @param {Object} props
 * @param {React.ComponentType} [props.icon] - Lucide icon component
 * @param {string} props.label - Button text
 * @param {Function} [props.onClick] - Click handler
 * @param {'default'|'primary'|'outline'|'ghost'} [props.variant='default'] - Button style variant
 * @param {string} [props.className] - Additional CSS classes
 * @param {Object} props...props - Additional HTML button attributes
 * @returns {JSX.Element} ActionButton component
 * 
 * @example
 * <ActionButton
 *   icon={Plus}
 *   label="Add New"
 *   variant="primary"
 *   onClick={handleAdd}
 * />
 */
const ActionButton = ({
    icon: Icon,
    label,
    onClick,
    variant = 'default',
    className,
    ...props
}) => {
    // Button style variants
    const variants = {
        default: "bg-card border border-border hover:border-primary/50 text-foreground",
        primary: "bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/90",
        outline: "bg-transparent border border-border hover:bg-muted text-foreground",
        ghost: "bg-transparent hover:bg-muted text-foreground"
    };

    return (
        <button
            onClick={onClick}
            className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all active:scale-95",
                variants[variant],
                className
            )}
            {...props}
        >
            {Icon && <Icon size={18} />}
            {label}
        </button>
    );
};

export default ActionButton;
