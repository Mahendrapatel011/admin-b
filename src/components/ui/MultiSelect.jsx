import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, X, Check } from 'lucide-react';
import { cn } from '../../lib/utils';

/**
 * MultiSelect - Multi-selection dropdown component
 * 
 * Allows users to select multiple options from a searchable dropdown.
 * 
 * Features:
 * - Search/filter options
 * - Selected items displayed as removable chips
 * - Click outside to close
 * - Keyboard navigation support
 * - Error state handling
 * - Disabled state
 * 
 * @component
 * @param {Object} props
 * @param {string} [props.label] - Label text
 * @param {string[]} [props.options=[]] - Array of available options
 * @param {string[]} [props.value=[]] - Array of selected values
 * @param {Function} props.onChange - Callback when selection changes
 * @param {string} [props.placeholder='Select options...'] - Placeholder text
 * @param {boolean} [props.required] - Mark as required field
 * @param {string} [props.error] - Error message to display
 * @param {boolean} [props.disabled] - Disable the component
 * @returns {JSX.Element} MultiSelect component
 * 
 * @example
 * <MultiSelect
 *   label="Select Products"
 *   options={['Product A', 'Product B', 'Product C']}
 *   value={selectedProducts}
 *   onChange={setSelectedProducts}
 *   placeholder="Choose products..."
 *   required
 * />
 */
const MultiSelect = ({ label, options = [], value = [], onChange, placeholder = "Select options...", required, error, disabled }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const containerRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const toggleOption = (option) => {
        if (disabled) return;
        const newValue = value.includes(option)
            ? value.filter(v => v !== option)
            : [...value, option];
        onChange(newValue);
    };

    const removeOption = (e, option) => {
        e.stopPropagation();
        if (disabled) return;
        onChange(value.filter(v => v !== option));
    };

    const filteredOptions = options.filter(opt =>
        opt.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-1.5 text-left" ref={containerRef}>
            <label className="text-sm font-semibold text-foreground/80">
                {label} {required && <span className="text-destructive">*</span>}
            </label>
            <div className="relative">
                <div
                    onClick={() => !disabled && setIsOpen(!isOpen)}
                    className={cn(
                        "min-h-[42px] w-full bg-background border rounded-lg px-3 py-2 text-sm transition-all flex flex-wrap gap-2 items-center",
                        disabled ? "cursor-not-allowed opacity-50 bg-muted/30" : "cursor-pointer",
                        error
                            ? "border-destructive focus-within:ring-destructive/20 focus-within:border-destructive"
                            : "border-border hover:border-primary/50 focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary",
                        isOpen && (error ? "border-destructive ring-2 ring-destructive/20" : "border-primary ring-2 ring-primary/20")
                    )}
                >
                    {value.length > 0 ? (
                        value.map(val => (
                            <span
                                key={val}
                                className="inline-flex items-center gap-1 px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded-md"
                            >
                                {val}
                                <button
                                    type="button"
                                    onClick={(e) => removeOption(e, val)}
                                    className={cn("hover:text-primary/70 transition-colors", disabled && "cursor-not-allowed")}
                                >
                                    <X size={12} />
                                </button>
                            </span>
                        ))
                    ) : (
                        <span className="text-muted-foreground/50">{placeholder}</span>
                    )}
                    <div className="ml-auto text-muted-foreground/50">
                        <ChevronDown size={16} className={cn("transition-transform duration-200", isOpen && "rotate-180")} />
                    </div>
                </div>

                {isOpen && !disabled && (
                    <div className="absolute top-full left-0 w-full mt-2 bg-card border border-border rounded-xl shadow-xl z-[100] animate-in fade-in zoom-in-95 duration-200">
                        <div className="p-2 border-b border-border">
                            <input
                                autoFocus
                                type="text"
                                placeholder="Search..."
                                className="w-full bg-muted/50 border-none rounded-md px-3 py-1.5 text-sm focus:ring-0"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                onClick={(e) => e.stopPropagation()}
                            />
                        </div>
                        <div className="max-h-60 overflow-y-auto p-1 py-2 custom-scrollbar">
                            {filteredOptions.length > 0 ? (
                                filteredOptions.map(option => {
                                    const isSelected = value.includes(option);
                                    return (
                                        <div
                                            key={option}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                toggleOption(option);
                                            }}
                                            className={cn(
                                                "flex items-center justify-between px-3 py-2 rounded-lg text-sm cursor-pointer transition-colors m-1",
                                                isSelected ? "bg-primary/10 text-primary font-medium" : "hover:bg-muted text-foreground/70"
                                            )}
                                        >
                                            {option}
                                            {isSelected && <Check size={14} />}
                                        </div>
                                    );
                                })
                            ) : (
                                <div className="p-3 text-center text-xs text-muted-foreground italic">
                                    No options found
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
            {error && <p className="text-xs text-destructive font-medium ml-1">{error}</p>}
        </div>
    );
};

export default MultiSelect;
