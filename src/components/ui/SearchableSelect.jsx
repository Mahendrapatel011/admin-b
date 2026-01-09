import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Search, Check, X } from 'lucide-react';
import { cn } from '../../lib/utils';

/**
 * SearchableSelect - Single-selection dropdown with search
 * 
 * A searchable dropdown for selecting a single option from a list.
 * 
 * Features:
 * - Search/filter options
 * - Clear selection button
 * - Click outside to close
 * - Selected value display
 * - Error state handling
 * - Optional icon in label
 * - Disabled state
 * 
 * @component
 * @param {Object} props
 * @param {string} [props.label] - Label text
 * @param {string[]} [props.options=[]] - Array of available options
 * @param {string} props.value - Selected value
 * @param {Function} props.onChange - Callback when selection changes (receives event object)
 * @param {string} [props.placeholder='Select option...'] - Placeholder text
 * @param {boolean} [props.required] - Mark as required field
 * @param {boolean} [props.disabled] - Disable the component
 * @param {string} [props.name] - Input name attribute
 * @param {React.ComponentType} [props.icon] - Lucide icon for label
 * @param {string} [props.error] - Error message to display
 * @returns {JSX.Element} SearchableSelect component
 * 
 * @example
 * <SearchableSelect
 *   label="Select State"
 *   icon={MapPin}
 *   options={['Rajasthan', 'Gujarat', 'Maharashtra']}
 *   value={formData.state}
 *   onChange={(e) => setFormData({...formData, state: e.target.value})}
 *   required
 *   error={errors.state}
 * />
 */
const SearchableSelect = ({
    label,
    options = [],
    value,
    onChange,
    placeholder = "Select option...",
    required,
    disabled,
    name,
    icon: Icon,
    error
}) => {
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

    const filteredOptions = options.filter(opt =>
        opt.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSelect = (option) => {
        onChange({ target: { name, value: option } });
        setIsOpen(false);
        setSearchTerm('');
    };

    const clearSelection = (e) => {
        e.stopPropagation();
        onChange({ target: { name, value: '' } });
    };

    return (
        <div className="space-y-1.5 text-left" ref={containerRef}>
            <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                {Icon && <Icon size={12} className="text-primary/70" />}
                {label} {required && <span className="text-destructive">*</span>}
            </label>
            <div className="relative">
                <div
                    onClick={() => !disabled && setIsOpen(!isOpen)}
                    className={cn(
                        "h-[42px] w-full bg-background border rounded-xl px-4 py-2.5 text-sm transition-all flex items-center gap-2",
                        !disabled ? "cursor-pointer" : "cursor-not-allowed opacity-50 bg-muted/30",
                        error
                            ? "border-destructive ring-destructive/20"
                            : "border-border hover:border-primary/40",
                        isOpen && (error ? "ring-2 ring-destructive/20 border-destructive" : "ring-2 ring-primary/20 border-primary shadow-sm")
                    )}
                >
                    <span className={cn(
                        "flex-1 truncate",
                        !value && "text-muted-foreground/40"
                    )}>
                        {value || placeholder}
                    </span>

                    {value && !disabled && (
                        <button
                            type="button"
                            onClick={clearSelection}
                            className="hover:text-rose-500 text-muted-foreground/30 transition-colors"
                        >
                            <X size={14} />
                        </button>
                    )}

                    <div className="text-muted-foreground/50">
                        <ChevronDown size={16} className={cn("transition-transform duration-200", isOpen && "rotate-180")} />
                    </div>
                </div>

                {isOpen && (
                    <div className="absolute top-full left-0 w-full mt-2 bg-card border border-border rounded-2xl shadow-2xl z-[100] animate-in fade-in zoom-in-95 duration-200 overflow-hidden">
                        <div className="p-2 border-b border-border bg-muted/30 flex items-center gap-2">
                            <Search size={14} className="text-muted-foreground/50 ml-1" />
                            <input
                                autoFocus
                                type="text"
                                placeholder="Search..."
                                className="w-full bg-transparent border-none p-1.5 text-sm focus:ring-0 placeholder:text-muted-foreground/40"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                onClick={(e) => e.stopPropagation()}
                            />
                        </div>
                        <div className="max-h-60 overflow-y-auto p-1.5 custom-scrollbar">
                            {filteredOptions.length > 0 ? (
                                filteredOptions.map(option => {
                                    const isSelected = value === option;
                                    return (
                                        <div
                                            key={option}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleSelect(option);
                                            }}
                                            className={cn(
                                                "flex items-center justify-between px-3 py-2.5 rounded-xl text-sm cursor-pointer transition-all m-0.5",
                                                isSelected
                                                    ? "bg-primary text-white font-bold shadow-md shadow-primary/20"
                                                    : "hover:bg-primary/5 text-foreground/70 hover:text-primary"
                                            )}
                                        >
                                            {option}
                                            {isSelected && <Check size={14} />}
                                        </div>
                                    );
                                })
                            ) : (
                                <div className="p-4 text-center text-xs text-muted-foreground italic">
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

export default SearchableSelect;
