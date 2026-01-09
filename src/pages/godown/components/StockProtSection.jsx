import React from 'react';
import { ArrowRightLeft, Package } from 'lucide-react';

const StockProtSection = ({ inwardRequests, outwardShipments }) => {
    return (
        <div className="p-6 space-y-8 animate-in fade-in duration-500">
            {/* Inward Requests Table */}
            <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-border pb-3">
                    <h4 className="text-sm font-black text-foreground uppercase tracking-[0.2em] flex items-center gap-2">
                        <ArrowRightLeft size={16} className="text-indigo-500" />
                        Inward Stock Requests
                    </h4>
                    <div className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-wider">
                        {inwardRequests.length} Pending
                    </div>
                </div>
                <div className="border border-border rounded-2xl overflow-hidden shadow-sm">
                    <table className="w-full text-left text-xs">
                        <thead className="bg-muted/50">
                            <tr>
                                <th className="px-5 py-4 font-black uppercase text-muted-foreground tracking-tighter">Request ID / Date</th>
                                <th className="px-5 py-4 font-black uppercase text-muted-foreground tracking-tighter">Requested By</th>
                                <th className="px-5 py-4 font-black uppercase text-muted-foreground tracking-tighter">Product / Qty</th>
                                <th className="px-5 py-4 font-black uppercase text-muted-foreground tracking-widest text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {inwardRequests.map(req => (
                                <tr key={req.id} className="hover:bg-muted/5 transition-colors">
                                    <td className="px-5 py-4">
                                        <div className="font-black text-foreground">{req.id}</div>
                                        <div className="text-[10px] text-muted-foreground font-bold">{req.date}</div>
                                    </td>
                                    <td className="px-5 py-4">
                                        <div className="font-bold text-foreground/80">{req.from}</div>
                                    </td>
                                    <td className="px-5 py-4">
                                        <div className="font-bold text-foreground">{req.product}</div>
                                        <div className="text-[10px] font-black text-indigo-600 uppercase tracking-wider">{req.quantity}</div>
                                    </td>
                                    <td className="px-5 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => alert(`Approved ${req.id}`)}
                                                className="px-4 py-2 bg-emerald-500 text-white text-[10px] font-black uppercase tracking-widest rounded-xl shadow-lg shadow-emerald-200 hover:bg-emerald-600 transition-all"
                                            >
                                                Approve
                                            </button>
                                            <button
                                                onClick={() => alert(`Rejected ${req.id}`)}
                                                className="px-4 py-2 border border-border text-muted-foreground text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-muted transition-all"
                                            >
                                                Reject
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Outward Shipments Table */}
            <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-border pb-3">
                    <h4 className="text-sm font-black text-foreground uppercase tracking-[0.2em] flex items-center gap-2">
                        <Package size={16} className="text-emerald-500" />
                        Outward Shipments (In-Transit)
                    </h4>
                    <div className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-wider">
                        {outwardShipments.length} Active
                    </div>
                </div>
                <div className="border border-border rounded-2xl overflow-hidden shadow-sm">
                    <table className="w-full text-left text-xs">
                        <thead className="bg-muted/50">
                            <tr>
                                <th className="px-5 py-4 font-black uppercase text-muted-foreground tracking-tighter">Shipment ID / Date</th>
                                <th className="px-5 py-4 font-black uppercase text-muted-foreground tracking-tighter">Recipient</th>
                                <th className="px-5 py-4 font-black uppercase text-muted-foreground tracking-tighter">Product / Qty</th>
                                <th className="px-5 py-4 font-black uppercase text-muted-foreground tracking-widest text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {outwardShipments.map(ship => (
                                <tr key={ship.id} className="hover:bg-muted/5 transition-colors">
                                    <td className="px-5 py-4">
                                        <div className="font-black text-foreground underline decoration-indigo-200 underline-offset-2">{ship.id}</div>
                                        <div className="text-[10px] text-muted-foreground font-bold">{ship.date}</div>
                                    </td>
                                    <td className="px-5 py-4">
                                        <div className="font-bold text-foreground/80">{ship.to}</div>
                                    </td>
                                    <td className="px-5 py-4">
                                        <div className="font-bold text-foreground">{ship.product}</div>
                                        <div className="text-[10px] font-black text-emerald-600 uppercase tracking-wider">{ship.quantity}</div>
                                    </td>
                                    <td className="px-5 py-4 text-right">
                                        <button
                                            onClick={() => alert(`Tracking ${ship.id}`)}
                                            className="px-4 py-2 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-primary/20 transition-all"
                                        >
                                            Track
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

export default StockProtSection;
