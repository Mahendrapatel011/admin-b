import React from 'react';
import { ShoppingCart, Plus, Trash2, Package } from 'lucide-react';
import Card from '../../../components/ui/Card';
import ActionButton from '../../../components/ui/ActionButton';

/**
 * ProductSelectionTable - Table for managing items in the current order
 * 
 * @component
 */
export const ProductSelectionTable = ({
    orderItems,
    calculatedItems,
    onOpenBrowse,
    onRemoveItem,
    onUpdateItem
}) => {
    return (
        <Card
            title="Product Selection"
            icon={ShoppingCart}
            actions={[
                { icon: Plus, label: "Add Product", variant: "primary", onClick: onOpenBrowse }
            ]}
        >
            <div className="overflow-x-auto min-h-[400px]">
                {orderItems.length > 0 ? (
                    <>
                        <table className="w-full text-left border-collapse min-w-[800px]">
                            <thead>
                                <tr className="bg-muted/30 text-[10px] uppercase font-bold tracking-widest text-muted-foreground border-b border-border">
                                    <th className="px-4 py-3 w-48">Product</th>
                                    <th className="px-4 py-3 w-32">SKU / Size</th>
                                    <th className="px-4 py-3 w-24 text-center">Qty</th>
                                    <th className="px-4 py-3 text-right">Price (Excl. GST)</th>
                                    <th className="px-4 py-3 text-right">GST %</th>
                                    <th className="px-4 py-3 text-right">Total</th>
                                    <th className="px-4 py-3 w-12"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {calculatedItems.map((item) => (
                                    <tr key={item.id} className="group hover:bg-muted/10 transition-colors">
                                        <td className="px-4 py-3">
                                            <div className="font-bold text-sm text-foreground">{item.productName}</div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className="text-xs font-bold px-2 py-0.5 bg-muted rounded-lg text-muted-foreground">{item.skuName}</span>
                                        </td>
                                        <td className="px-2 py-3">
                                            <input
                                                type="number"
                                                min="1"
                                                className="w-full bg-background border border-border rounded-lg px-2 py-1.5 text-sm text-center focus:outline-none focus:ring-2 focus:ring-primary/20 font-bold"
                                                value={item.quantity}
                                                onChange={(e) => onUpdateItem(item.id, 'quantity', parseInt(e.target.value) || 1)}
                                            />
                                        </td>
                                        <td className="px-4 py-3 text-right font-medium text-muted-foreground">
                                            ₹{item.priceNoGst.toLocaleString()}
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <div className="flex flex-col items-end">
                                                <span className="text-xs font-bold text-primary">{item.gstRate}%</span>
                                                <span className="text-[10px] text-muted-foreground">₹{item.gstAmount.toLocaleString()}</span>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-right font-bold text-foreground">
                                            ₹{item.total.toLocaleString()}
                                        </td>
                                        <td className="px-2 py-3">
                                            <button
                                                onClick={() => onRemoveItem(item.id)}
                                                className="p-1.5 text-muted-foreground hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <div className="p-4 border-t border-border bg-muted/5 flex justify-center">
                            <button
                                onClick={onOpenBrowse}
                                className="flex items-center gap-2 text-sm font-bold text-primary hover:text-primary/80 transition-colors uppercase tracking-widest group"
                            >
                                <Plus size={18} className="group-hover:rotate-90 transition-transform duration-300" />
                                Add More Product
                            </button>
                        </div>
                    </>
                ) : (
                    <div className="h-[300px] flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-border rounded-2xl mx-4 mt-4">
                        <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center mb-4 border border-primary/10">
                            <Package size={32} className="text-primary/40" />
                        </div>
                        <h5 className="font-bold text-foreground">No Products Added</h5>
                        <p className="text-sm text-muted-foreground mt-1 mb-4">Click the button below to browse and add products to your order.</p>
                        <ActionButton
                            label="Browse Products"
                            icon={Plus}
                            variant="primary"
                            onClick={onOpenBrowse}
                        />
                    </div>
                )}
            </div>
        </Card>
    );
};
