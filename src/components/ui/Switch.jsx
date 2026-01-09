import React from 'react';
import { cn } from '../../lib/utils';

const Switch = ({ checked, onCheckedChange, disabled = false, size = 'default' }) => {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={checked}
            disabled={disabled}
            onClick={(e) => {
                e.stopPropagation();
                if (!disabled) onCheckedChange(!checked);
            }}
            className={cn(
                "relative inline-flex shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
                checked ? "bg-primary" : "bg-input",
                size === 'sm' ? "h-5 w-9" : "h-6 w-11"
            )}
        >
            <span
                className={cn(
                    "pointer-events-none block rounded-full bg-background shadow-lg ring-0 transition-transform duration-200 ease-in-out",
                    checked
                        ? (size === 'sm' ? "translate-x-4" : "translate-x-5")
                        : "translate-x-0",
                    size === 'sm' ? "h-4 w-4" : "h-5 w-5"
                )}
            />
        </button>
    );
};

export default Switch;
