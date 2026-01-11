import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';
import { cn } from '../../../lib/utils';
import Pagination from '../../../components/ui/Pagination';

/**
 * MetaTable - Renders a dynamic data table for product metadata
 * 
 * @component
 */
const MetaTable = ({
    type,
    data,
    currentPage,
    pageSize,
    onPageChange,
    onPageSizeChange,
    onEdit,
    onDelete,
    config
}) => {
    return (
        <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden flex flex-col">
            <div className="overflow-x-auto flex-1">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-muted/30 text-xs uppercase tracking-wider text-muted-foreground">
                            <th className="px-6 py-4 font-semibold w-20">S.N.</th>
                            {type === 'sub-category' && <th className="px-6 py-4 font-semibold">Category</th>}
                            {type === 'sku' ? (
                                <>
                                    <th className="px-6 py-4 font-semibold">Amount</th>
                                    <th className="px-6 py-4 font-semibold">Unit</th>
                                    <th className="px-6 py-4 font-semibold">Packing</th>
                                </>
                            ) : type === 'schemas' ? (
                                <>
                                    <th className="px-6 py-4 font-semibold">Product</th>
                                    <th className="px-6 py-4 font-semibold">SKU</th>
                                    <th className="px-6 py-4 font-semibold">Purchase Qty</th>
                                    <th className="px-6 py-4 font-semibold">Free Qty</th>
                                    <th className="px-6 py-4 font-semibold">Period</th>
                                </>
                            ) : (
                                <th className="px-6 py-4 font-semibold">{config.title} Name</th>
                            )}
                            <th className="px-6 py-4 font-semibold">Status</th>
                            <th className="px-6 py-4 font-semibold text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {data.map((item, index) => (
                            <tr key={item.id} className="hover:bg-muted/20 transition-colors group">
                                <td className="px-6 py-4 font-semibold text-foreground">
                                    {(currentPage - 1) * pageSize + index + 1}
                                </td>
                                {type === 'sub-category' && <td className="px-6 py-4 text-foreground">{item.category}</td>}
                                {type === 'sku' ? (
                                    <>
                                        <td className="px-6 py-4 font-semibold text-foreground">{item.amount}</td>
                                        <td className="px-6 py-4 text-foreground capitalize">{item.unit}</td>
                                        <td className="px-6 py-4 text-foreground capitalize">{item.packing}</td>
                                    </>
                                ) : type === 'schemas' ? (
                                    <>
                                        <td className="px-6 py-4 font-semibold text-foreground">
                                            {item.product?.productName || 'Unknown Product'}
                                        </td>
                                        <td className="px-6 py-4 text-foreground">
                                            {item.sku ? `${item.sku.amount} ${item.sku.unit} - ${item.sku.packing}` : 'Unknown SKU'}
                                        </td>
                                        <td className="px-6 py-4 text-foreground">{item.purchaseCount}</td>
                                        <td className="px-6 py-4 text-emerald-600 font-semibold">+{item.freeCount}</td>
                                        <td className="px-6 py-4 text-xs text-muted-foreground">
                                            <div>{item.startTime && new Date(item.startTime).toLocaleDateString()}</div>
                                            <div>to {item.endTime && new Date(item.endTime).toLocaleDateString()}</div>
                                        </td>
                                    </>
                                ) : (
                                    <td className="px-6 py-4 font-semibold text-foreground">{item.name}</td>
                                )}
                                <td className="px-6 py-4">
                                    <span className={cn(
                                        "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold",
                                        item.status === 'Active' ? "bg-emerald-100 text-emerald-700" : "bg-muted text-muted-foreground"
                                    )}>
                                        <span className={cn("w-1.5 h-1.5 rounded-full", item.status === 'Active' ? "bg-emerald-600" : "bg-muted-foreground")}></span>
                                        {item.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button
                                            onClick={() => onEdit(item)}
                                            className="p-2 rounded-lg hover:bg-primary/10 text-primary transition-colors"
                                        >
                                            <Edit2 size={16} />
                                        </button>
                                        <button
                                            onClick={() => onDelete(item.id)}
                                            className="p-2 rounded-lg hover:bg-destructive/10 text-destructive transition-colors"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Pagination
                currentPage={currentPage}
                totalPages={1}
                pageSize={pageSize}
                onPageChange={onPageChange}
                onPageSizeChange={onPageSizeChange}
                totalEntries={data.length}
                startEntry={data.length > 0 ? 1 : 0}
                endEntry={data.length}
            />
        </div>
    );
};

export default MetaTable;
