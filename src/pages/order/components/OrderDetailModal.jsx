import React from 'react';
import {
    Clock, CheckCircle2, User, Briefcase, MapPin,
    Package, CreditCard, Truck, Camera, Download,
    AlertCircle, Hash, QrCode, Phone
} from 'lucide-react';
import Modal from '../../../components/ui/Modal';
import ActionButton from '../../../components/ui/ActionButton';
import Timeline from '../../../components/ui/Timeline';
import { cn, formatPhone } from '../../../lib/utils';
import OrderInvoice from './OrderInvoice';

/**
 * OrderDetailModal - Comprehensive view of order status, items, and billing
 * 
 * @component
 */
const OrderDetailModal = ({ isOpen, onClose, order, onConfirmPayment }) => {
    const [showInvoice, setShowInvoice] = React.useState(false);

    if (!order) return null;

    // Simulate current user role/context (In a real app, this would come from an Auth Context)
    // For now, we simulate based on the page context or global mock
    const currentUser = {
        role: 'Admin', // Change to 'Sales Officer' or 'Area Manager' to test masking
        id: 'ADMIN001'
    };

    const isFarmerOrder = !order.officer;

    // Mask phone if:
    // 1. Not Admin or Sub-Admin
    // 2. AND Not the creator of the order (SO/AM)
    const shouldMaskPhone = currentUser.role !== 'Admin' &&
        currentUser.role !== 'Sub-Admin' &&
        order.officerId !== currentUser.id &&
        order.managerId !== currentUser.id;

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={`Order Details - ${order.id}`}
            maxWidth="max-w-4xl"
        >
            <div className="space-y-6">
                {/* Header Info */}
                <div className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-primary/5 rounded-2xl border border-primary/10 gap-4">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20">
                            {isFarmerOrder ? (
                                <User className="text-primary w-8 h-8" />
                            ) : (
                                <Briefcase className="text-primary w-8 h-8" />
                            )}
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <h4 className="font-bold text-lg">{order.farmer}</h4>
                                {order.isUrgent && (
                                    <span className="bg-rose-500 text-white text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider flex items-center gap-1">
                                        <AlertCircle size={10} />
                                        Urgent
                                    </span>
                                )}
                            </div>
                            <div className="flex items-center gap-2 mt-1">
                                <span className="text-xs font-bold px-2 py-0.5 bg-white border border-border rounded-lg text-muted-foreground uppercase">
                                    {isFarmerOrder ? 'Farmer Direct' : `Placed by: ${order.officer}`}
                                </span>
                                <span className="text-sm text-muted-foreground">| {formatPhone(order.phone, shouldMaskPhone)}</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                        <span className={cn(
                            "px-3 py-1 rounded-full text-xs font-bold shadow-sm",
                            order.statusColor || "bg-muted text-muted-foreground"
                        )}>
                            {order.status} Status
                        </span>
                        <div className="text-right">
                            <span className="text-xs text-muted-foreground block italic text-right">Ordered on: {order.date}</span>
                            {order.deliveryDate && (
                                <span className={cn(
                                    "text-[10px] font-bold block text-right mt-1",
                                    order.isUrgent ? "text-rose-600" : "text-emerald-600"
                                )}>
                                    Expected Delivery: {order.deliveryDate}
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                {/* Creator Details Card (If placed by SO/AM) */}
                {!isFarmerOrder && order.officerId && (
                    <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                                <User size={20} />
                            </div>
                            <div>
                                <h5 className="text-sm font-bold text-emerald-900">{order.officer} <span className="text-[10px] font-medium px-1.5 py-0.5 bg-emerald-100 rounded text-emerald-700 ml-2">{order.officerDesignation || 'Field Officer'}</span></h5>
                                <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1">
                                    <span className="text-[10px] font-black text-emerald-700 uppercase tracking-tighter bg-emerald-100/50 px-2 py-0.5 rounded-full border border-emerald-100">Dist: {order.officerDistrict || 'N/A'}</span>
                                    <span className="text-[10px] font-black text-emerald-700 uppercase tracking-tighter bg-emerald-100/50 px-2 py-0.5 rounded-full border border-emerald-100">Tahasil: {order.officerTahasil || 'N/A'}</span>
                                    <span className="text-[10px] font-black text-emerald-700 uppercase tracking-tighter bg-emerald-100/50 px-2 py-0.5 rounded-full border border-emerald-100">Village: {order.officerVillage || 'N/A'}</span>
                                </div>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="flex items-center gap-1.5 text-emerald-700 font-bold mb-0.5">
                                <Phone size={12} />
                                <span className="text-xs">{order.officerPhone || 'N/A'}</span>
                            </div>
                            <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider">Contact Number</p>
                        </div>
                    </div>
                )}

                {/* Order Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Items Table */}
                    <div className="lg:col-span-2 space-y-4">
                        <div className="flex items-center gap-2 mb-2">
                            <Package size={18} className="text-primary" />
                            <h5 className="font-bold text-sm uppercase tracking-wider text-muted-foreground">Order Items</h5>
                        </div>
                        <div className="border border-border rounded-xl overflow-hidden shadow-sm">
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-muted/50 border-b border-border">
                                    <tr className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">
                                        <th className="px-4 py-3">Product Item</th>
                                        <th className="px-4 py-3">SKU</th>
                                        <th className="px-4 py-3 text-center">Qty</th>
                                        <th className="px-4 py-3 text-right">Price (Excl.)</th>
                                        <th className="px-4 py-3 text-right">GST</th>
                                        <th className="px-4 py-3 text-right">Total</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {order.itemsList?.map((item, idx) => (
                                        <tr key={idx} className="hover:bg-muted/30 text-sm">
                                            <td className="px-4 py-3 font-medium text-foreground">{item.name}</td>
                                            <td className="px-4 py-3">
                                                <span className="px-2 py-0.5 bg-muted rounded text-[10px] font-bold text-muted-foreground">{item.sku}</span>
                                            </td>
                                            <td className="px-4 py-3 text-center font-bold">{item.qty}</td>
                                            <td className="px-4 py-3 text-right text-muted-foreground">₹{item.price?.toLocaleString()}</td>
                                            <td className="px-4 py-3 text-right">
                                                <div className="text-[10px] font-bold text-primary">{item.gst}%</div>
                                            </td>
                                            <td className="px-4 py-3 text-right font-bold text-foreground">₹{item.total?.toLocaleString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Payment & Summary */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                            <div className="space-y-4">
                                <div>
                                    <div className="flex items-center gap-2 mb-2">
                                        <CreditCard size={16} className="text-primary" />
                                        <h6 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Payment Information</h6>
                                    </div>
                                    <div className="p-4 bg-muted/20 border border-border rounded-xl space-y-3">
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs text-muted-foreground">Mode:</span>
                                            <span className="text-sm font-bold px-2 py-0.5 bg-primary text-primary-foreground rounded uppercase text-[10px] tracking-wider">
                                                {order.paymentMethod}
                                            </span>
                                        </div>

                                        {order.paymentMethod === 'Online' && (
                                            <div className="space-y-3 pt-2 border-t border-border/50">
                                                {order.bankDetails && (
                                                    <div className="flex items-center gap-3 p-2 bg-white rounded-lg border border-border/50">
                                                        <div className="w-10 h-10 rounded border border-border p-1">
                                                            <img src={order.bankDetails.qrImage} alt="QR" className="w-full h-full object-contain" />
                                                        </div>
                                                        <div>
                                                            <div className="text-[10px] font-bold text-foreground">{order.bankDetails.bankName}</div>
                                                            <div className="text-[8px] text-muted-foreground">{order.bankDetails.accountHolder}</div>
                                                        </div>
                                                    </div>
                                                )}

                                                {order.trDetails && (
                                                    <div className="space-y-2">
                                                        <div className="flex items-center justify-between text-[10px]">
                                                            <span className="text-muted-foreground">TR ID:</span>
                                                            <span className="font-mono font-bold text-primary">{order.trDetails.id}</span>
                                                        </div>
                                                        <div className="flex items-center justify-between text-[10px]">
                                                            <span className="text-muted-foreground">Date:</span>
                                                            <span>{order.trDetails.dateTime}</span>
                                                        </div>
                                                        <div className="relative group rounded-lg overflow-hidden border border-border/50 aspect-video bg-muted/20">
                                                            <img src={order.trDetails.image} alt="TR Screenshot" className="w-full h-full object-cover" />
                                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                                                                <Camera className="text-white" size={20} />
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-2">
                                        <Truck size={16} className="text-primary" />
                                        <h6 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Delivery Address</h6>
                                    </div>
                                    <div className="p-4 bg-muted/20 border border-border rounded-xl flex gap-3">
                                        <MapPin size={16} className="text-primary mt-0.5 shrink-0" />
                                        <p className="text-xs text-muted-foreground leading-relaxed font-medium">{order.address}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="p-5 border border-border rounded-2xl flex flex-col gap-3 shadow-inner bg-muted/10">
                                <div className="flex justify-between text-xs items-center">
                                    <span className="text-muted-foreground font-bold uppercase tracking-wider">Subtotal (Excl. GST)</span>
                                    <span className="font-bold text-foreground">₹{order.subtotal?.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-xs items-center">
                                    <span className="text-muted-foreground font-bold uppercase tracking-wider">Estimated Tax</span>
                                    <span className="font-bold text-foreground">₹{order.tax?.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-xs items-center">
                                    <span className="text-muted-foreground font-bold uppercase tracking-wider">Discount</span>
                                    <span className="font-bold text-emerald-600">-{order.discount?.toLocaleString()}</span>
                                </div>
                                <div className="h-px bg-border/50 my-1" />
                                <div className="flex justify-between items-center bg-primary/5 p-3 rounded-xl border border-primary/10">
                                    <span className="font-black uppercase text-[10px] tracking-widest text-primary">Grand Total</span>
                                    <span className="text-2xl font-black text-primary">₹{order.grandTotal?.toLocaleString()}</span>
                                </div>
                                <div className="space-y-2 pt-2">
                                    <div className="flex justify-between text-xs items-center px-1">
                                        <span className="text-muted-foreground font-semibold">Advance Received</span>
                                        <span className="font-bold text-emerald-600">₹{order.advance?.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-sm items-center p-3 bg-rose-50 rounded-xl border border-rose-100">
                                        <span className="font-bold text-rose-600 text-xs uppercase tracking-wider">Remaining Balance</span>
                                        <span className="font-black text-rose-600">₹{order.remaining?.toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Order Timeline */}
                    <div className="space-y-4 border-l border-border pl-6">
                        <div className="flex items-center gap-2 mb-4">
                            <Clock size={18} className="text-primary" />
                            <h5 className="font-bold text-sm uppercase tracking-wider text-muted-foreground">Order Journey</h5>
                        </div>

                        <Timeline
                            events={[
                                ...order.timeline.map(t => ({
                                    event: t.event,
                                    date: t.date,
                                    remark: t.remark,
                                    color: t.event === 'Delivered' ? 'emerald' : 'primary'
                                })),
                                ...(order.status === 'Payment Confirmation' ? [{
                                    event: 'Waiting Confirmation',
                                    date: 'Now',
                                    remark: 'Payment verified but awaiting admin approval.',
                                    color: 'violet',
                                    icon: <Clock size={14} />
                                }] : []),
                                ...(order.status === 'New Order' ? [{
                                    event: 'In Processing',
                                    date: 'Now',
                                    remark: 'Awaiting confirmation from warehouse.',
                                    color: 'amber',
                                    icon: <Clock size={14} />
                                }] : [])
                            ]}
                        />

                        <div className="pt-8 space-y-3">
                            {order.status === 'Payment Confirmation' && (
                                <button
                                    onClick={() => onConfirmPayment?.(order.id)}
                                    className="w-full h-12 flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-bold rounded-xl shadow-lg shadow-violet-200 transition-all active:scale-[0.98]"
                                >
                                    <CheckCircle2 size={18} />
                                    Confirm Payment Received
                                </button>
                            )}
                            <ActionButton
                                label="Show Invoice"
                                icon={Download}
                                variant="outline"
                                className="w-full justify-between"
                                onClick={() => setShowInvoice(true)}
                            />
                            <ActionButton label="Track Order" icon={Truck} variant="primary" className="w-full justify-between" />
                            {(order.status === 'New Order' || order.status === 'Payment Confirmation') && (
                                <button className="w-full text-xs font-bold text-rose-600 hover:text-rose-700 py-2 border border-rose-100 bg-rose-50 rounded-lg transition-colors">
                                    Cancel This Order
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                <div className="flex gap-3 pt-4 border-t border-border">
                    <ActionButton label="Print Summary" icon={Download} variant="ghost" className="flex-1" />
                    <ActionButton label="Close View" onClick={onClose} variant="outline" className="flex-1" />
                </div>
            </div>

            {showInvoice && (
                <OrderInvoice
                    order={order}
                    onClose={() => setShowInvoice(false)}
                />
            )}
        </Modal>
    );
};

export default OrderDetailModal;
