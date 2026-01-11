import React from 'react';
import { ShoppingCart, Eye, MapPin } from 'lucide-react';
import { cn } from '../../../lib/utils';
import EmptyState from '../../../components/ui/EmptyState';

const OrderTable = ({ orders = [], onOpenView, onPay, type = 'farmer' }) => {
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
                        orders.map((order) => {
                            const orderId = order.orderId || order._id || order.id || 'N/A';
                            const farmerName = order.farmerName || order.farmer?.name || order.farmer || 'N/A';
                            const phone = order.farmerPhone || order.farmer?.phone || order.phone || 'N/A';
                            const officerName = order.salesOfficer?.name || order.officer || 'N/A';
                            const officerDesignation = order.salesOfficer?.designation || order.officerDesignation || 'Sales Officer';
                            const managerName = order.areaManager?.name || order.manager || 'N/A';
                            let locationStr = '';
                            if (typeof order.location === 'string' && order.location) {
                                locationStr = order.location;
                            } else if (order.location?.address || order.location?.fullAddress) {
                                locationStr = order.location.address || order.location.fullAddress;
                            } else if (order.farmerId?.address) {
                                const addr = order.farmerId.address;
                                const parts = [
                                    addr.village || addr.city,
                                    addr.tehsil,
                                    addr.district,
                                    addr.state
                                ].filter(Boolean);
                                locationStr = parts.length > 0 ? parts.join(', ') : 'N/A';
                            } else {
                                locationStr = 'N/A';
                            }
                            const lat = order.location?.lat || order.lat;
                            const lng = order.location?.lng || order.lng;
                            const orderDate = order.createdAt ? new Date(order.createdAt).toLocaleDateString() : (order.date || 'N/A');
                            const deliveryDate = order.deliveryDate ? new Date(order.deliveryDate).toLocaleDateString() : null;
                            const itemCount = order.products || (Array.isArray(order.items) ? order.items.length : (order.items || 0));
                            const amount = Number(order.totalPrice || order.totalAmount || order.total || order.amount || 0);
                            const advance = Number(order.paidAmount || order.paid || order.advancePayment || order.advance || 0);
                            const remaining = Number(order.remainingAmount || order.remaining || Math.max(0, amount - advance));
                            const status = order.status || order.orderStatus || 'Pending';
                            const statusColor = order.statusColor || getStatusColor(status);

                            return (
                                <tr key={orderId} className="hover:bg-muted/10 transition-colors group">
                                    <td className="px-6 py-4 font-black text-primary text-xs tracking-tight">
                                        {orderId.slice(-8).toUpperCase()}
                                    </td>
                                    <td className="px-6 py-4">
                                        {type === 'area' ? (
                                            <>
                                                <div className="text-sm font-black text-foreground uppercase tracking-tight">{officerName}</div>
                                                <div className="text-[10px] text-muted-foreground font-mono uppercase italic">{officerDesignation}</div>
                                            </>
                                        ) : (
                                            <>
                                                <div className="text-sm font-black text-foreground uppercase tracking-tight">{farmerName}</div>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <div className="text-[10px] text-muted-foreground font-mono">{phone}</div>
                                                    <span className={cn(
                                                        "px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-tighter border",
                                                        order.farmerType === 'Self' ? "bg-blue-50 text-blue-600 border-blue-100" :
                                                            order.farmerType === 'Admin' ? "bg-amber-50 text-amber-600 border-amber-100" :
                                                                "bg-emerald-50 text-emerald-600 border-emerald-100"
                                                    )}>
                                                        Ref: {order.farmerType || 'Admin'}
                                                    </span>
                                                </div>
                                            </>
                                        )}
                                    </td>
                                    {type === 'sales' && (
                                        <td className="px-6 py-4">
                                            <div className="text-sm font-black text-foreground uppercase tracking-tight">{officerName}</div>
                                            <div className="text-[10px] text-muted-foreground font-mono uppercase italic">{managerName}</div>
                                        </td>
                                    )}
                                    <td className="px-6 py-4">
                                        {lat && lng ? (
                                            <a
                                                href={`https://www.google.com/maps?q=${lat},${lng}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/5 text-primary hover:bg-primary/10 rounded-lg border border-primary/20 transition-all font-bold text-[10px] uppercase tracking-widest group"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                <MapPin size={14} className="group-hover:scale-110 transition-transform" />
                                                View Map
                                            </a>
                                        ) : locationStr && locationStr !== 'N/A' ? (
                                            <span className="text-[10px] font-black text-foreground/70 uppercase tracking-widest max-w-[150px] truncate" title={locationStr}>
                                                {locationStr}
                                            </span>
                                        ) : (
                                            <span className="text-[10px] font-black text-muted-foreground/50 uppercase italic tracking-widest">N/A</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-xs font-bold text-foreground font-mono">{orderDate}</div>
                                        {deliveryDate && (
                                            <div className="text-[10px] text-emerald-600 font-black uppercase tracking-tighter">Del: {deliveryDate}</div>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 text-foreground font-black text-xs uppercase tracking-widest">
                                        {itemCount} {itemCount === 1 ? 'item' : 'items'}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm font-black text-foreground">₹{amount.toLocaleString('en-IN')}</div>
                                        <div className="text-[10px] text-emerald-600 font-black uppercase tracking-tighter">Adv: ₹{advance.toLocaleString('en-IN')}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className={cn(
                                            "text-sm font-black",
                                            remaining > 0 ? "text-rose-600" : "text-emerald-600"
                                        )}>
                                            ₹{remaining.toLocaleString('en-IN')}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={cn(
                                            "inline-flex items-center px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border shadow-sm",
                                            statusColor
                                        )}>
                                            {status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            {remaining > 0 && (
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); onPay && onPay(order); }}
                                                    className="px-3 py-1.5 bg-primary/10 hover:bg-primary text-primary hover:text-white rounded-lg text-xs font-bold transition-all border border-transparent hover:border-primary/20 shadow-sm"
                                                >
                                                    Pay Now
                                                </button>
                                            )}
                                            <button
                                                onClick={() => onOpenView && onOpenView(order)}
                                                className="p-2 rounded-xl hover:bg-primary/10 text-primary transition-all hover:scale-110 active:scale-95 border border-transparent hover:border-primary/20"
                                                title="View Details"
                                            >
                                                <Eye size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })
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

const getStatusColor = (status) => {
    const statusLower = (status || '').toLowerCase();
    const colors = {
        pending: "bg-amber-50 text-amber-700 border-amber-200",
        confirmed: "bg-blue-50 text-blue-700 border-blue-200",
        processing: "bg-purple-50 text-purple-700 border-purple-200",
        shipped: "bg-indigo-50 text-indigo-700 border-indigo-200",
        delivered: "bg-emerald-50 text-emerald-700 border-emerald-200",
        cancelled: "bg-rose-50 text-rose-700 border-rose-200",
    };
    return colors[statusLower] || "bg-muted text-muted-foreground border-border";
};

export default OrderTable;