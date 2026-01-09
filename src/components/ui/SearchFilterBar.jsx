import React from 'react';
import { Search } from 'lucide-react';
import { cn } from '../../lib/utils';

/**
 * SearchFilterBar - Search and filter toolbar component
 * 
 * Displays a search input with optional title and additional filter controls.
 * Responsive layout that stacks on mobile.
 * 
 * @component
 * @param {Object} props
 * @param {string} [props.title] - Optional title text
 * @param {string} props.searchValue - Current search value
 * @param {Function} props.onSearchChange - Callback when search changes
 * @param {string} [props.searchPlaceholder='Search...'] - Search input placeholder
 * @param {React.ReactNode} [props.children] - Additional filter controls
 * @param {string} [props.className] - Additional CSS classes
 * @returns {JSX.Element} SearchFilterBar component
 * 
 * @example
 * <SearchFilterBar
 *   title="Farmer List"
 *   searchValue={searchTerm}
 *   onSearchChange={setSearchTerm}
 *   searchPlaceholder="Search farmers..."
 * >
 *   <select>...</select>
 * </SearchFilterBar>
 */
const SearchFilterBar = ({
    title,
    searchValue,
    onSearchChange,
    searchPlaceholder = "Search...",
    children,
    className
}) => {
    return (
        <div className={cn(
            "p-4 border-b border-border bg-muted/30 flex flex-col md:flex-row items-center justify-between gap-4",
            className
        )}>
            {title && (
                <h2 className="text-lg font-bold text-foreground px-2 whitespace-nowrap">
                    {title}
                </h2>
            )}

            <div className="flex flex-col md:flex-row items-center gap-3 flex-1 w-full justify-end">
                <div className="relative flex-1 w-full md:max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    <input
                        type="text"
                        placeholder={searchPlaceholder}
                        className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                        value={searchValue}
                        onChange={(e) => onSearchChange(e.target.value)}
                    />
                </div>

                {children && (
                    <div className="flex items-center gap-2 w-full md:w-auto">
                        {children}
                    </div>
                )}
            </div>
        </div>
    );
};

export default SearchFilterBar;
