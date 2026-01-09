import React from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../../lib/utils';

export const Input = ({ label, required, error, ...props }) => (
    <div className="space-y-1.5 text-left">
        <label className="text-sm font-semibold text-foreground/80">
            {label} {required && <span className="text-destructive">*</span>}
        </label>
        <input
            className={cn(
                "w-full bg-background border rounded-lg px-3 py-2 text-sm transition-all focus:outline-none focus:ring-2 appearance-none",
                error
                    ? "border-destructive focus:ring-destructive/20 focus:border-destructive"
                    : "border-border focus:ring-primary/20 focus:border-primary",
                "placeholder:text-muted-foreground/50 hover:border-primary/50"
            )}
            {...props}
        />
        {error && <p className="text-[10px] text-destructive font-bold uppercase tracking-wider">{error}</p>}
    </div>
);

export const Select = ({ label, required, error, options = [], ...props }) => (
    <div className="space-y-1.5 text-left">
        <label className="text-sm font-semibold text-foreground/80">
            {label} {required && <span className="text-destructive">*</span>}
        </label>
        <div className="relative">
            <select
                className={cn(
                    "w-full bg-background border rounded-lg px-3 py-2 text-sm transition-all focus:outline-none focus:ring-2 appearance-none cursor-pointer",
                    error
                        ? "border-destructive focus:ring-destructive/20 focus:border-destructive"
                        : "border-border focus:ring-primary/20 focus:border-primary",
                    "placeholder:text-muted-foreground/50 hover:border-primary/50"
                )}
                {...props}
            >
                <option value="">Select {label}</option>
                {options.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground/50">
                <ChevronDown size={16} />
            </div>
        </div>
        {error && <p className="text-[10px] text-destructive font-bold uppercase tracking-wider">{error}</p>}
    </div>
);

export const Textarea = ({ label, required, error, ...props }) => (
    <div className="space-y-1.5 text-left">
        <label className="text-sm font-semibold text-foreground/80">
            {label} {required && <span className="text-destructive">*</span>}
        </label>
        <textarea
            className={cn(
                "w-full bg-background border rounded-lg px-3 py-2 text-sm transition-all focus:outline-none focus:ring-2 min-h-[100px]",
                error
                    ? "border-destructive focus:ring-destructive/20 focus:border-destructive"
                    : "border-border focus:ring-primary/20 focus:border-primary",
                "placeholder:text-muted-foreground/50 hover:border-primary/50"
            )}
            {...props}
        />
        {error && <p className="text-[10px] text-destructive font-bold uppercase tracking-wider">{error}</p>}
    </div>
);
