import { Package, Plus, Eye, MoreVertical, Clock } from 'lucide-react';
import { cn } from '../../../lib/utils';
import InventoryTable from '../../../components/features/product/shared/InventoryTable';
import StatusBadge from '../../../components/ui/StatusBadge';
import Card from '../../../components/ui/Card';
import ActionButton from '../../../components/ui/ActionButton';

const InventoryTableSection = ({
    inventory,
    stockFilter,
    setStockFilter,
    stockFilters,
    searchTerm,
    setSearchTerm,
    pagination,
    onUpdateStock,
    onViewHistory,
    activeActionMenu,
    setActiveActionMenu
}) => {
    const columns = [
        {
            header: 'Product Details',
            accessor: 'product',
            cell: (row) => (
                <div className="flex flex-col">
                    <span className="font-semibold text-foreground">{row.product}</span>
                </div>
            )
        },
        { header: 'Category', accessor: 'category' },
        {
            header: 'SKU and Packing',
            cell: (row) => (
                <div className="flex flex-col">
                    <span className="font-semibold text-foreground">{row.sku}</span>
                    <span className="text-xs text-muted-foreground">{row.unit}</span>
                </div>
            )
        },
        { header: 'Quantity', cell: (row) => `${row.quantity}` },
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
                                            row.status === 'Order' ? 'cyan' :
                                                row.status === 'Out of Stock' ? 'error' : 'error'
                    }
                />
            )
        },
        {
            header: 'Actions',
            cell: (row) => (
                <div className="flex justify-end items-center gap-2 relative">
                    <button
                        onClick={() => onUpdateStock(row)}
                        className="p-1.5 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 rounded-md transition-all"
                        title="Update Stock"
                    >
                        <Plus size={16} />
                    </button>
                    <button
                        onClick={() => onViewHistory(row)}
                        className="p-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-md transition-all"
                        title="View History"
                    >
                        <Eye size={16} />
                    </button>

                    <div className="relative">
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                setActiveActionMenu(activeActionMenu === (row._id || row.id) ? null : (row._id || row.id));
                            }}
                            className={cn(
                                "p-1.5 rounded-md transition-all",
                                activeActionMenu === (row._id || row.id) ? "bg-primary text-white shadow-lg" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                            )}
                        >
                            <MoreVertical size={16} />
                        </button>

                        {activeActionMenu === (row._id || row.id) && (
                            <>
                                <div
                                    className="fixed inset-0 z-[40]"
                                    onClick={() => setActiveActionMenu(null)}
                                />
                                <div className="absolute right-0 top-full mt-2 w-48 bg-background border border-border rounded-xl shadow-xl shadow-foreground/5 z-[50] py-1 animate-in fade-in slide-in-from-top-2 duration-200">
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            alert('Download Label for ' + row.sku);
                                            setActiveActionMenu(null);
                                        }}
                                        className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-foreground hover:bg-primary/5 hover:text-primary transition-colors text-left"
                                    >
                                        <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
                                            <Package size={16} />
                                        </div>
                                        Download Label
                                    </button>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            alert('Detailed Audit for ' + (row._id || row.id));
                                            setActiveActionMenu(null);
                                        }}
                                        className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-foreground hover:bg-primary/5 hover:text-primary transition-colors text-left"
                                    >
                                        <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center text-orange-600">
                                            <Clock size={16} />
                                        </div>
                                        Detailed Audit
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )
        }
    ];

    return (
        <Card className="h-full flex flex-col">
            <div className="p-6 border-b border-border flex items-center justify-between">
                <div>
                    <h3 className="font-bold text-foreground flex items-center gap-2">
                        <Package size={20} className="text-primary" />
                        Current Inventory
                    </h3>
                    <p className="text-xs text-muted-foreground">Stock availability overview</p>
                </div>
            </div>
            <div className="p-0 border-b border-border">
                <div className="flex items-center gap-1 p-2 overflow-x-auto scrollbar-hide">
                    {stockFilters.map(filter => (
                        <button
                            key={filter.value}
                            onClick={() => setStockFilter(filter.value)}
                            className={`
                                relative flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold transition-all whitespace-nowrap
                                ${stockFilter === filter.value
                                    ? 'bg-primary/5 text-primary ring-1 ring-primary/20 shadow-sm'
                                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                                }
                            `}
                        >
                            <span className={`w-2 h-2 rounded-full ${filter.color}`} />
                            {filter.label}
                            {stockFilter === filter.value && (
                                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-0.5 bg-primary rounded-t-full" />
                            )}
                        </button>
                    ))}
                </div>
            </div>

            <div className="p-0 flex-1">
                <InventoryTable
                    data={inventory}
                    searchTerm={searchTerm}
                    onSearchChange={setSearchTerm}
                    pagination={pagination}
                    extraColumns={columns.filter(c => c.header === 'Actions')}
                    title="Warehouse Inventory"
                />
            </div>
        </Card>
    );
};

export default InventoryTableSection;
