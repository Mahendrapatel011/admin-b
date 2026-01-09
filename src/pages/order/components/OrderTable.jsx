import React from 'react';
import { ShoppingCart, Eye, MapPin } from 'lucide-react';
import { cn } from '../../../lib/utils';
import EmptyState from '../../../components/ui/EmptyState';

/**
 * OrderTable - Standardized table for order listings
 * 
 * @component
 */
const OrderTable = ({ orders, onOpenView, onPay, type = 'farmer' }) => {
    return (
        <div className="overflow-x-auto flex-1">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-muted/30 text-xs uppercase tracking-wider text-muted-foreground border-b border-border">
                        <th className="px-6 py-4 font-black">Order ID</th>
                        <th className="px-6 py-4 font-black">
                            {type === 'area' ? 'Area Manager' : 'Farmer / Contact'}
                        </th>
                        {type === 'sales' && <th className="px-6 py-4 font-black">Officer / Area Manager</th>}
                        <th className="px-6 py-4 font-black">Location</th>
                        <th className="px-6 py-4 font-black">Date order - delivery</th>
                        <th className="px-6 py-4 font-black">Items</th>
                        <th className="px-6 py-4 font-black">Amount - advance</th>
                        <th className="px-6 py-4 font-black text-rose-600">remaining</th>
                        <th className="px-6 py-4 font-black">Status</th>
                        <th className="px-6 py-4 font-black text-right">Action</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-border">
                    {orders.length > 0 ? (
                        orders.map((order) => (
                            <tr key={order.id} className="hover:bg-muted/10 transition-colors group">
                                <td className="px-6 py-4 font-black text-primary text-xs tracking-tight">{order.id}</td>
                                <td className="px-6 py-4">
                                    {type === 'area' ? (
                                        <>
                                            <div className="text-sm font-black text-foreground uppercase tracking-tight">{order.officer}</div>
                                            <div className="text-[10px] text-muted-foreground font-mono uppercase italic">{order.officerDesignation}</div>
                                        </>
                                    ) : (
                                        <>
                                            <div className="text-sm font-black text-foreground uppercase tracking-tight">{order.farmer}</div>
                                            <div className="text-[10px] text-muted-foreground font-mono">{order.phone}</div>
                                        </>
                                    )}
                                </td>
                                {type === 'sales' && (
                                    <td className="px-6 py-4">
                                        <div className="text-sm font-black text-foreground uppercase tracking-tight">{order.officer}</div>
                                        <div className="text-[10px] text-muted-foreground font-mono uppercase italic">{order.manager}</div>
                                    </td>
                                )}
                                <td className="px-6 py-4">
                                    {order.lat && order.lng ? (
                                        <a
                                            href={`https://www.google.com/maps?q=${order.lat},${order.lng}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/5 text-primary hover:bg-primary/10 rounded-lg border border-primary/20 transition-all font-bold text-[10px] uppercase tracking-widest group"
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            <MapPin size={14} className="group-hover:scale-110 transition-transform" />
                                            View Map
                                        </a>
                                    ) : (
                                        <span className="text-[10px] font-black text-muted-foreground/50 uppercase italic tracking-widest">N/A</span>
                                    )}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="text-xs font-bold text-foreground font-mono">{order.date}</div>
                                    {order.deliveryDate && (
                                        <div className="text-[10px] text-emerald-600 font-black uppercase tracking-tighter">Del: {order.deliveryDate}</div>
                                    )}
                                </td>
                                <td className="px-6 py-4 text-foreground font-black text-xs uppercase tracking-widest">{order.items}</td>
                                <td className="px-6 py-4">
                                    <div className="text-sm font-black text-foreground">₹{order.amount.toLocaleString()}</div>
                                    <div className="text-[10px] text-emerald-600 font-black uppercase tracking-tighter">Adv: ₹{order.advance.toLocaleString()}</div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className={cn(
                                        "text-sm font-black",
                                        order.remaining > 0 ? "text-rose-600" : "text-emerald-600"
                                    )}>
                                        ₹{order.remaining.toLocaleString()}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={cn(
                                        "inline-flex items-center px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border shadow-sm",
                                        order.statusColor || "bg-muted text-muted-foreground border-border"
                                    )}>
                                        {order.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex justify-end gap-2">
                                        {order.remaining > 0 && (
                                            <button
                                                onClick={(e) => { e.stopPropagation(); onPay && onPay(order); }}
                                                className="px-3 py-1.5 bg-primary/10 hover:bg-primary text-primary hover:text-white rounded-lg text-xs font-bold transition-all border border-transparent hover:border-primary/20 shadow-sm"
                                            >
                                                Pay Now
                                            </button>
                                        )}
                                        <button
                                            onClick={() => onOpenView(order)}
                                            className="p-2 rounded-xl hover:bg-primary/10 text-primary transition-all hover:scale-110 active:scale-95 border border-transparent hover:border-primary/20"
                                            title="View Details"
                                        >
                                            <Eye size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={type === 'sales' ? 10 : 9} className="px-6 py-12">
                                <EmptyState
                                    icon={ShoppingCart}
                                    title="No orders found"
                                    description="No records match your current filtering criteria."
                                    variant="compact"
                                />
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default OrderTable;
