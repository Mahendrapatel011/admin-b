import React from 'react';
import { cn } from '../../lib/utils';

/**
 * QuickActionButton - Large action button with icon
 * 
 * A prominent button with icon and label, featuring scale animations.
 * Used for primary dashboard actions.
 * 
 * @component
 * @param {Object} props
 * @param {React.ComponentType} props.icon - Lucide icon component
 * @param {string} props.label - Button label
 * @param {Function} [props.onClick] - Click handler
 * @param {'default'|'primary'} [props.variant='default'] - Button style
 * @param {string} [props.className] - Additional CSS classes
 * @returns {JSX.Element} QuickActionButton component
 * 
 * @example
 * <QuickActionButton
 *   icon={UserPlus}
 *   label="Add Farmer"
 *   variant="primary"
 *   onClick={handleAddFarmer}
 * />
 */
// eslint-disable-next-line no-unused-vars
const QuickActionButton = ({ icon: Icon, label, onClick, variant = 'default', className }) => {
    return (
        <button
            onClick={onClick}
            className={cn(
                "flex items-center gap-3 px-5 py-3 rounded-xl font-bold transition-all hover:scale-105 active:scale-95",
                variant === 'primary'
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                    : "bg-card border border-border hover:border-primary/50 text-foreground",
                className
            )}
        >
            <Icon size={20} />
            {label}
        </button>
    );
};

export default QuickActionButton;
