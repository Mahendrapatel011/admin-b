import React from 'react';
import { Eye, Edit2, Trash2, Tag, Layers, Image as ImageIcon } from 'lucide-react';
import DataTable from '../../../components/ui/DataTable';
import StatusBadge from '../../../components/ui/StatusBadge';

const ProductListTable = ({
    products,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    selectedStatus,
    setSelectedStatus,
    pagination,
    onView,
    onEdit,
    onDelete,
    onClearFilters,
    isLoading
}) => {
    const columns = [
        {
            header: 'Product',
            cell: (row) => (
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-primary/5 border border-primary/10 flex items-center justify-center text-primary overflow-hidden transition-transform group-hover:scale-105">
                        {row.image ? (
                            <img src={row.image} alt={row.name} className="w-full h-full object-cover" />
                        ) : (
                            <ImageIcon size={20} className="text-primary/40" />
                        )}
                    </div>
                    <div>
                        <div className="font-semibold text-foreground line-clamp-1">{row.name || 'N/A'}</div>
                        <div className="text-xs text-muted-foreground flex items-center gap-1">
                            <Tag size={10} /> {row.sku || 'N/A'}
                        </div>
                    </div>
                </div>
            )
        },
        {
            header: 'Technical / Category',
            cell: (row) => (
                <div className="space-y-1">
                    <div className="text-sm font-medium text-foreground">{row.technical || 'N/A'}</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-1">
                        <Layers size={10} /> {row.category || 'Uncategorized'}
                    </div>
                </div>
            )
        },
        {
            header: 'SubCategory',
            cell: (row) => {
                const subCat = row.subCategory;
                
                if (!subCat) {
                    return <span className="text-xs text-muted-foreground">N/A</span>;
                }
                
                if (Array.isArray(subCat)) {
                    return (
                        <div className="flex flex-wrap gap-1">
                            {subCat.map((sub, idx) => (
                                <span key={idx} className="px-2 py-0.5 bg-muted rounded text-[10px] font-medium text-muted-foreground">
                                    {sub}
                                </span>
                            ))}
                        </div>
                    );
                }
                
                return (
                    <span className="px-2 py-0.5 bg-muted rounded text-[10px] font-medium text-muted-foreground">
                        {subCat}
                    </span>
                );
            }
        },
        {
            header: 'Sku / Price',
            cell: (row) => {
                const skus = row.skus;
                
                if (!skus || !Array.isArray(skus) || skus.length === 0) {
                    return (
                        <div className="space-y-1">
                            <div className="flex items-center gap-2 whitespace-nowrap">
                                <span className="text-xs font-bold text-primary">₹{(row.price || 0).toLocaleString('en-IN')}</span>
                                {row.mrp && row.mrp !== row.price && (
                                    <span className="text-[10px] text-muted-foreground line-through">₹{row.mrp.toLocaleString('en-IN')}</span>
                                )}
                            </div>
                        </div>
                    );
                }
                
                return (
                    <div className="space-y-1">
                        {skus.slice(0, 3).map((sku, sIdx) => (
                            <div key={sIdx} className="flex items-center gap-2 whitespace-nowrap">
                                <span className="text-xs font-bold text-foreground min-w-[50px]">{sku.unit || sku.packingSize || 'N/A'}</span>
                                <span className="text-xs font-bold text-primary">₹{(sku.price || 0).toLocaleString('en-IN')}</span>
                                {sku.mrp && (
                                    <span className="text-[10px] text-muted-foreground line-through">₹{sku.mrp.toLocaleString('en-IN')}</span>
                                )}
                            </div>
                        ))}
                        {skus.length > 3 && (
                            <span className="text-[10px] text-muted-foreground">+{skus.length - 3} more</span>
                        )}
                    </div>
                );
            }
        },
        {
            header: 'Status',
            cell: (row) => (
                <StatusBadge
                    status={row.status || 'Active'}
                    variant={row.status === 'Active' ? 'success' : 'danger'}
                />
            )
        },
        {
            header: 'Actions',
            className: 'text-right',
            cell: (row) => (
                <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                        onClick={(e) => { e.stopPropagation(); onView && onView(row); }}
                        className="p-2 rounded-lg hover:bg-primary/10 text-primary transition-colors"
                        title="View Details"
                    >
                        <Eye size={16} />
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); onEdit && onEdit(row); }}
                        className="p-2 rounded-lg hover:bg-primary/10 text-primary transition-colors"
                        title="Edit"
                    >
                        <Edit2 size={16} />
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); onDelete && onDelete(row.id || row._id); }}
                        className="p-2 rounded-lg hover:bg-destructive/10 text-destructive transition-colors"
                        title="Delete"
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
            )
        }
    ];

    return (
        <DataTable
            columns={columns}
            data={products}
            searchValue={searchTerm}
            onSearchChange={setSearchTerm}
            searchPlaceholder="Search by name, technical, SKU..."
            isLoading={isLoading}
            filters={(
                <>
                    <select
                        className="bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                        <option value="All">All Categories</option>
                        <option value="Fertilizer">Fertilizer</option>
                        <option value="Pesticide">Pesticide</option>
                        <option value="Growth Promoter">Growth Promoter</option>
                    </select>
                    <select
                        className="bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                        value={selectedStatus}
                        onChange={(e) => setSelectedStatus(e.target.value)}
                    >
                        <option value="All">All Status</option>
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                    </select>
                    {(searchTerm || selectedCategory !== 'All' || selectedStatus !== 'All') && (
                        <button
                            onClick={onClearFilters}
                            className="text-xs font-semibold text-primary hover:underline px-2"
                        >
                            Clear
                        </button>
                    )}
                </>
            )}
            pagination={pagination}
        />
    );
};

export default ProductListTable;