import React from 'react';
import { Clock, TrendingUp } from 'lucide-react';
import { cn } from '../../../lib/utils';

/**
 * StockProtTable - Handles Stock Requests and Inward Shipments
 * 
 * @component
 */
const StockProtTable = ({ requests, shipments, onConfirmReceipt }) => {
    return (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            {/* Stock Requests */}
            <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-border pb-3">
                    <h4 className="text-sm font-black text-foreground uppercase tracking-widest flex items-center gap-2">
                        <Clock size={16} className="text-indigo-500" />
                        Stock Requests
                    </h4>
                    <button className="text-[10px] font-black bg-primary/10 text-primary px-3 py-1 rounded-full uppercase tracking-wider hover:bg-primary/20 transition-all">New Request</button>
                </div>
                <div className="border border-border rounded-2xl overflow-hidden shadow-sm bg-muted/5">
                    <table className="w-full text-left text-xs">
                        <thead className="bg-muted/30">
                            <tr>
                                <th className="px-5 py-4 font-black uppercase text-muted-foreground/70 tracking-tighter">Request ID / Date</th>
                                <th className="px-5 py-4 font-black uppercase text-muted-foreground/70 tracking-tighter">Product</th>
                                <th className="px-5 py-4 font-black uppercase text-muted-foreground/70 tracking-tighter">Qty</th>
                                <th className="px-5 py-4 font-black uppercase text-muted-foreground/70 tracking-tighter text-right">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {requests.map(req => (
                                <tr key={req.id} className="hover:bg-background transition-colors group">
                                    <td className="px-5 py-4">
                                        <div className="font-black text-foreground">{req.id}</div>
                                        <div className="text-[10px] text-muted-foreground font-bold">{req.date}</div>
                                    </td>
                                    <td className="px-5 py-4 font-bold text-foreground/80">{req.product}</td>
                                    <td className="px-5 py-4 font-black text-foreground">{req.quantity}</td>
                                    <td className="px-5 py-4 text-right">
                                        <span className={cn(
                                            "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter shadow-sm",
                                            req.status === 'Approved' ? "bg-emerald-50 text-emerald-600 border border-emerald-100" :
                                                req.status === 'Rejected' ? "bg-rose-50 text-rose-600 border border-rose-100" :
                                                    "bg-amber-50 text-amber-600 border border-amber-100"
                                        )}>{req.status}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Inward Shipments */}
            <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-border pb-3">
                    <h4 className="text-sm font-black text-foreground uppercase tracking-widest flex items-center gap-2">
                        <TrendingUp size={16} className="text-indigo-500" />
                        Inward Shipments
                    </h4>
                </div>
                <div className="border border-border rounded-2xl overflow-hidden shadow-sm bg-muted/5">
                    <table className="w-full text-left text-xs">
                        <thead className="bg-muted/30">
                            <tr>
                                <th className="px-5 py-4 font-black uppercase text-muted-foreground/70 tracking-tighter">Shipment Info</th>
                                <th className="px-5 py-4 font-black uppercase text-muted-foreground/70 tracking-tighter">Source</th>
                                <th className="px-5 py-4 font-black uppercase text-muted-foreground/70 tracking-tighter">Qty</th>
                                <th className="px-5 py-4 font-black uppercase text-muted-foreground/70 tracking-widest text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {shipments.map(ship => (
                                <tr key={ship.id} className="hover:bg-background transition-colors">
                                    <td className="px-5 py-4">
                                        <div className="font-black text-foreground underline decoration-indigo-200 underline-offset-2">{ship.id}</div>
                                        <div className="text-[10px] text-muted-foreground font-bold truncate max-w-[120px]">{ship.product}</div>
                                    </td>
                                    <td className="px-5 py-4 font-black text-muted-foreground/50 italic">{ship.from}</td>
                                    <td className="px-5 py-4 font-black text-indigo-600">{ship.quantity}</td>
                                    <td className="px-5 py-4 text-right">
                                        <button
                                            onClick={() => onConfirmReceipt(ship.id)}
                                            className="px-4 py-2 bg-emerald-500 text-white text-[10px] font-black uppercase tracking-widest rounded-xl shadow-lg shadow-emerald-200 hover:bg-emerald-600 hover:translate-y-[-2px] active:translate-y-[0px] transition-all"
                                        >
                                            Confirm Receipt
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default StockProtTable;
