import React from 'react';
import { cn } from '../../lib/utils';

/**
 * Input - Reusable text input component with label and error handling
 * 
 * A styled input field with support for:
 * - Optional label with icon
 * - Required field indicator
 * - Error state and message display
 * - Custom styling via className props
 * - All standard HTML input attributes
 * 
 * @component
 * @param {Object} props
 * @param {string} [props.label] - Label text displayed above input
 * @param {React.ComponentType} [props.icon] - Lucide icon component to display with label
 * @param {boolean} [props.required] - Shows asterisk (*) if true
 * @param {string} [props.error] - Error message to display below input
 * @param {string} [props.className] - Additional classes for input element
 * @param {string} [props.containerClassName] - Additional classes for container div
 * @param {Object} props...props - All other HTML input attributes (type, placeholder, value, onChange, etc.)
 * @returns {JSX.Element} Styled input component
 * 
 * @example
 * <Input
 *   label="Email"
 *   icon={Mail}
 *   type="email"
 *   required
 *   error={errors.email}
 *   value={formData.email}
 *   onChange={handleChange}
 * />
 */
const Input = ({
    label,
    icon: Icon,
    required,
    error,
    className,
    containerClassName,
    ...props
}) => {
    return (
        <div className={cn("space-y-1.5 w-full", containerClassName)}>
            {label && (
                <label className="text-sm font-bold text-foreground/80 flex items-center gap-2 uppercase tracking-tight">
                    {Icon && <Icon size={14} className="text-primary" />}
                    {label} {required && <span className="text-destructive">*</span>}
                </label>
            )}
            <div className="relative group">
                <input
                    className={cn(
                        "w-full h-12 bg-background border border-border rounded-xl px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all group-hover:border-primary/50",
                        error && "border-destructive focus:ring-destructive/20 focus:border-destructive",
                        className
                    )}
                    {...props}
                />
            </div>
            {error && <p className="text-xs text-destructive font-medium mt-1">{error}</p>}
        </div>
    );
};

export default Input;
