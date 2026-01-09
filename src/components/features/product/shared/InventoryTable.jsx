import React from 'react';
import { Package } from 'lucide-react';
import DataTable from '../../../ui/DataTable';
import StatusBadge from '../../../ui/StatusBadge';

/**
 * InventoryTable - Standardized stock display for Godown and Possession views
 * 
 * @component
 * @param {Object} props
 * @param {Array<Object>} props.data - Inventory records
 * @param {Array<Object>} [props.extraColumns] - Additional columns (e.g., actions)
 * @param {string} [props.title] - Table title
 * @param {Object} [props.pagination] - Pagination props
 * @param {string} [props.searchTerm] - Filter term
 * @param {Function} [props.onSearchChange] - Search handler
 * @param {string} [props.activeFilter] - Current status filter
 */
const InventoryTable = ({
    data,
    extraColumns = [],
    title = "Inventory",
    pagination,
    searchTerm,
    onSearchChange,
    activeFilter
}) => {
    const baseColumns = [
        {
            header: 'Product Details',
            cell: (row) => (
                <div>
                    <div className="font-black text-foreground text-sm tracking-tight">{row.product}</div>
                    <div className="text-[10px] font-bold text-muted-foreground uppercase mt-0.5">{row.sku}</div>
                </div>
            )
        },
        { header: 'Category', accessor: 'category', className: 'hidden md:table-cell', cellClassName: 'hidden md:table-cell' },
        {
            header: 'Quantity',
            cell: (row) => (
                <div className="flex items-baseline gap-1">
                    <span className="text-sm font-black text-foreground">{row.quantity}</span>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase">{row.unit}</span>
                </div>
            )
        },
        {
            header: 'Status',
            cell: (row) => (
                <StatusBadge
                    status={row.status === 'Out of Stock' ? 'Finish Stock' : row.status}
                    variant={
                        row.status === 'Available' ? 'success' :
                            row.status === 'Low Stock' ? 'warning' :
                                row.status === 'Expired' ? 'danger' :
                                    row.status === 'Damaged' ? 'orange' :
                                        row.status === 'Loss' ? 'purple' :
                                            row.status === 'Out of Stock' ? 'error' : 'error'
                    }
                />
            )
        }
    ];

    const allColumns = [...baseColumns, ...extraColumns];

    return (
        <DataTable
            title={title}
            columns={allColumns}
            data={data}
            searchPlaceholder="Search products or SKUs..."
            searchValue={searchTerm}
            onSearchChange={onSearchChange}
            pagination={pagination}
            emptyIcon={Package}
            emptyTitle={activeFilter ? `No ${activeFilter} stock found` : "Inventory is clear"}
            className="border-none shadow-none bg-transparent"
        />
    );
};

export default InventoryTable;
