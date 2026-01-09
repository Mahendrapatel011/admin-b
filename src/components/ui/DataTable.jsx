import React from 'react';
import { cn } from '../../lib/utils';
import SearchFilterBar from './SearchFilterBar';
import Pagination from './Pagination';
import EmptyState from './EmptyState';

/**
 * DataTable - Reusable data table component with integrated search and pagination
 * 
 * A comprehensive table solution that includes:
 * - Search and filter bar in header
 * - Responsive table layout
 * - Configurable columns with custom cell rendering
 * - Integrated pagination controls
 * - Empty state handling
 * - Row click handling
 * 
 * @component
 * @param {Object} props
 * @param {string} [props.title] - Table title displayed in header
 * @param {string} [props.searchValue] - Current search input value
 * @param {Function} [props.onSearchChange] - Callback for search input changes
 * @param {string} [props.searchPlaceholder] - Placeholder for search input
 * @param {React.ReactNode} [props.filters] - Additional filter components to render in header
 * @param {React.ReactNode} [props.actions] - Action buttons to render in header
 * @param {Array<Object>} props.columns - Column definitions
 * @param {string} props.columns[].header - Column header text
 * @param {string|Function} props.columns[].accessor - Property path or function to get data
 * @param {Function} [props.columns[].cell] - Custom renderer for cell content (receives row object)
 * @param {string} [props.columns[].className] - CSS classes for header cell
 * @param {string} [props.columns[].cellClassName] - CSS classes for body cell
 * @param {Array<Object>} props.data - Data array to display
 * @param {boolean} [props.isLoading=false] - Loading state (TODO: Implement loading skeleton)
 * @param {React.ComponentType} [props.emptyIcon] - Icon for empty state
 * @param {string} [props.emptyTitle] - Title for empty state
 * @param {string} [props.emptyDescription] - Description for empty state
 * @param {Object} [props.pagination] - Pagination props to pass to Pagination component
 * @param {Function} [props.onRowClick] - Callback when a row is clicked (receives row object)
 * @param {string} [props.className] - Additional CSS classes for main container
 * @param {string} [props.tableClassName] - Additional CSS classes for table element
 * @returns {JSX.Element} DataTable component
 * 
 * @example
 * <DataTable
 *   title="Users"
 *   data={users}
 *   columns={[
 *     { header: 'Name', accessor: 'name' },
 *     { header: 'Status', cell: (row) => <StatusBadge status={row.status} /> }
 *   ]}
 *   onRowClick={handleRowClick}
 *   pagination={{ currentPage: 1, totalPages: 5, ... }}
 * />
 */
const DataTable = ({
    title,
    searchValue,
    onSearchChange,
    searchPlaceholder,
    filters,
    columns = [],
    data = [],
    emptyIcon,
    emptyTitle,
    emptyDescription,
    pagination,
    onRowClick,
    actions,
    className,
    tableClassName
}) => {
    return (
        <div className={cn("bg-card border border-border rounded-xl shadow-sm overflow-hidden flex flex-col", className)}>
            <SearchFilterBar
                title={title}
                searchValue={searchValue}
                onSearchChange={onSearchChange}
                searchPlaceholder={searchPlaceholder}
            >
                {filters}
                {actions}
            </SearchFilterBar>

            <div className="overflow-x-auto flex-1">
                <table className={cn("w-full text-left border-collapse", tableClassName)}>
                    <thead>
                        <tr className="bg-muted/30 text-xs uppercase tracking-wider text-muted-foreground border-b border-border">
                            {columns.map((col, idx) => (
                                <th
                                    key={idx}
                                    className={cn("px-6 py-4 font-semibold", col.className)}
                                >
                                    {col.header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border text-sm">
                        {data.length > 0 ? (
                            data.map((row, rowIdx) => (
                                <tr
                                    key={row.id || rowIdx}
                                    onClick={() => onRowClick && onRowClick(row)}
                                    className={cn(
                                        "hover:bg-muted/20 transition-colors group",
                                        onRowClick && "cursor-pointer"
                                    )}
                                >
                                    {columns.map((col, colIdx) => (
                                        <td
                                            key={colIdx}
                                            className={cn("px-6 py-4", col.cellClassName)}
                                        >
                                            {col.cell ? col.cell(row) : row[col.accessor]}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={columns.length} className="px-6 py-12">
                                    <EmptyState
                                        icon={emptyIcon}
                                        title={emptyTitle || `No ${title?.toLowerCase() || 'records'} found`}
                                        description={emptyDescription || "Try adjusting your search or filters."}
                                        variant="compact"
                                    />
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {pagination && (
                <Pagination
                    {...pagination}
                />
            )}
        </div>
    );
};

export default DataTable;
