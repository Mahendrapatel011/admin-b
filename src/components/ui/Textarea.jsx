import React from 'react';
import { cn } from '../../lib/utils';

/**
 * Textarea - Reusable multi-line text input component
 * 
 * A styled textarea with support for:
 * - Optional label
 * - Required field indicator
 * - Error state and message display
 * - Minimum height of 100px
 * - Custom styling via className props
 * 
 * @component
 * @param {Object} props
 * @param {string} [props.label] - Label text displayed above textarea
 * @param {boolean} [props.required] - Shows asterisk (*) if true
 * @param {string} [props.error] - Error message to display below textarea
 * @param {string} [props.className] - Additional classes for textarea element
 * @param {string} [props.containerClassName] - Additional classes for container div
 * @param {Object} props...props - All other HTML textarea attributes
 * @returns {JSX.Element} Styled textarea component
 * 
 * @example
 * <Textarea
 *   label="Description"
 *   required
 *   placeholder="Enter description..."
 *   value={formData.description}
 *   onChange={handleChange}
 *   error={errors.description}
 * />
 */
const Textarea = ({ label, required, error, className, containerClassName, ...props }) => (
    <div className={cn("space-y-1.5 text-left w-full", containerClassName)}>
        {label && (
            <label className="text-sm font-bold text-foreground/80 flex items-center gap-2 uppercase tracking-tight">
                {label} {required && <span className="text-destructive">*</span>}
            </label>
        )}
        <textarea
            className={cn(
                "w-full bg-background border rounded-xl px-4 py-2 text-sm transition-all focus:outline-none focus:ring-2 min-h-[100px] group-hover:border-primary/50",
                error
                    ? "border-destructive focus:ring-destructive/20 focus:border-destructive"
                    : "border-border focus:ring-primary/20 focus:border-primary placeholder:text-muted-foreground/30",
                className
            )}
            {...props}
        />
        {error && <p className="text-xs text-destructive font-medium mt-1">{error}</p>}
    </div>
);

export default Textarea;
