import React from 'react';
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import { cn } from '../../lib/utils';

/**
 * Pagination - Table pagination component
 * 
 * Provides pagination controls with:
 * - Page size selector (rows per page)
 * - Entry count display
 * - Page navigation buttons
 * - Smart page number display (shows ellipsis for large page counts)
 * 
 * @component
 * @param {Object} props
 * @param {number} props.currentPage - Current active page (1-indexed)
 * @param {number} props.totalPages - Total number of pages
 * @param {number} props.pageSize - Current page size
 * @param {Function} props.onPageChange - Callback when page changes
 * @param {Function} props.onPageSizeChange - Callback when page size changes
 * @param {number} props.totalEntries - Total number of entries
 * @param {number} props.startEntry - First entry number on current page
 * @param {number} props.endEntry - Last entry number on current page
 * @returns {JSX.Element} Pagination component
 * 
 * @example
 * <Pagination
 *   currentPage={1}
 *   totalPages={10}
 *   pageSize={50}
 *   onPageChange={setCurrentPage}
 *   onPageSizeChange={setPageSize}
 *   totalEntries={500}
 *   startEntry={1}
 *   endEntry={50}
 * />
 */
const Pagination = ({
    currentPage,
    totalPages,
    pageSize,
    onPageChange,
    onPageSizeChange,
    totalEntries,
    startEntry,
    endEntry,
    pageSizeOptions = [10, 20, 50, 100]
}) => {

    return (
        <div className="px-6 py-4 border-t border-border bg-muted/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground whitespace-nowrap">Rows per page:</span>
                    <div className="relative">
                        <select
                            value={pageSize}
                            onChange={(e) => onPageSizeChange(Number(e.target.value))}
                            className="appearance-none bg-background border border-border rounded-lg px-3 py-1.5 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary cursor-pointer hover:border-primary/50 transition-colors font-medium"
                        >
                            {pageSizeOptions.map(size => (
                                <option key={size} value={size}>{size}</option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" size={14} />
                    </div>
                </div>
                <div className="text-sm text-muted-foreground">
                    Showing <span className="font-semibold text-foreground">{startEntry}-{endEntry}</span> of <span className="font-semibold text-foreground">{totalEntries}</span> entries
                </div>
            </div>

            <div className="flex items-center gap-2">
                <button
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="p-2 rounded-lg border border-border hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    <ChevronLeft size={18} />
                </button>

                <div className="flex items-center gap-1">
                    {[...Array(totalPages)].map((_, i) => {
                        const page = i + 1;
                        // Simple pagination logic for now (showing all if totalPages is small, or just neighbors)
                        if (totalPages <= 5 || (page >= currentPage - 1 && page <= currentPage + 1) || page === 1 || page === totalPages) {
                            return (
                                <button
                                    key={page}
                                    onClick={() => onPageChange(page)}
                                    className={cn(
                                        "w-9 h-9 rounded-lg text-sm font-semibold transition-all",
                                        currentPage === page
                                            ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                                            : "hover:bg-muted text-muted-foreground"
                                    )}
                                >
                                    {page}
                                </button>
                            );
                        }
                        if (page === 2 || page === totalPages - 1) {
                            return <span key={page} className="px-1 text-muted-foreground">...</span>;
                        }
                        return null;
                    })}
                </div>

                <button
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="p-2 rounded-lg border border-border hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    <ChevronRight size={18} />
                </button>
            </div>
        </div>
    );
};

export default Pagination;
