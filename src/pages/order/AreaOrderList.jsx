import React, { useState, useMemo, useEffect } from 'react';
import { Download, ChevronDown, Filter } from 'lucide-react';


// Components
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import SearchFilterBar from '../../components/ui/SearchFilterBar';
import MetricsGrid from '../../components/ui/MetricsGrid';
import OrderTable from './components/OrderTable';
import OrderDetailModal from './components/OrderDetailModal';
import OrderPaymentModal from './components/OrderPaymentModal';

// Mock Data
import { ShoppingCart, ShieldAlert, Clock, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { orderAPI } from '../../services/api';

const ORDER_LIST_STATS = [
    { label: 'All Order', value: '0', icon: ShoppingCart, color: 'text-primary', bg: 'bg-primary/10', borderColor: 'border-primary/20' },
    { label: 'Payment Confirmation', value: '0', icon: ShieldAlert, color: 'text-violet-600', bg: 'bg-violet-50', borderColor: 'border-violet-100' },
    { label: 'New Order', value: '0', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', borderColor: 'border-amber-100' },
    { label: 'Delivered Order', value: '0', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50', borderColor: 'border-emerald-100' },
    { label: 'Cancel Order', value: '0', icon: XCircle, color: 'text-rose-600', bg: 'bg-rose-50', borderColor: 'border-rose-100' },
    { label: 'Return Order', value: '0', icon: RotateCcw, color: 'text-blue-600', bg: 'bg-blue-50', borderColor: 'border-blue-100' },
];

/**
 * AreaOrderList - Order management for Area Managers and Team
 * Orchestrates reused components for metrics, listing, and auditing.
 * 
 * @component
 * @returns {JSX.Element} AreaOrderList page component
 */
const AreaOrderList = () => {
    const [orders, setOrders] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedStatus, setSelectedStatus] = useState('All Order');
    const [searchTerm, setSearchTerm] = useState('');
    const [dateFilter, setDateFilter] = useState('All Time');
    const [customStartDate, setCustomStartDate] = useState('');
    const [customEndDate, setCustomEndDate] = useState('');
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            setIsLoading(true);
            const data = await orderAPI.getAll();
            const ordersArray = data?.response || data?.data || (Array.isArray(data) ? data : []);
            
            const mappedOrders = ordersArray
                .filter(o => o.salesOfficerId && o.salesOfficerId?.designation === 'Area Manager')
                .map(order => {
                    const totalPrice = Number(order.totalPrice) || Number(order.totalAmount) || 0;
                    const paidAmount = Number(order.paidAmount) || Number(order.advancePayment) || 0;
                    const remaining = Math.max(0, totalPrice - paidAmount);
                    
                    let locationStr = order.location || '';
                    if (!locationStr && order.farmerId?.address) {
                        const addr = order.farmerId.address;
                        const parts = [
                            addr.village || addr.city,
                            addr.tehsil,
                            addr.district,
                            addr.state
                        ].filter(Boolean);
                        locationStr = parts.length > 0 ? parts.join(', ') : 'Unknown';
                    }
                    if (!locationStr) {
                        locationStr = order.farmerId?.address?.district || 'Unknown';
                    }
                    
                    return {
                        id: order.orderId || order._id,
                        _id: order._id || order.orderId,
                        farmer: order.farmerId?.farmerName || 'Unknown Farmer',
                        farmerName: order.farmerId?.farmerName || 'Unknown Farmer',
                        farmerId: order.farmerId?._id || order.farmerId,
                        farmerPhone: order.farmerId?.mobileNumber || 'N/A',
                        farmerHandlerDesignation: 'Area Manager',
                        officer: order.salesOfficerId?.name || 'Unknown Officer',
                        salesOfficer: order.salesOfficerId,
                        officerId: order.salesOfficerId?._id || order.salesOfficerId,
                        officerDesignation: order.salesOfficerId?.designation || 'Area Manager',
                        location: locationStr,
                        district: order.farmerId?.address?.district || locationStr || 'Unknown',
                        date: order.createdAt ? new Date(order.createdAt).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
                        createdAt: order.createdAt,
                        amount: totalPrice,
                        totalAmount: totalPrice,
                        total: totalPrice,
                        paid: paidAmount,
                        paidAmount: paidAmount,
                        remaining: remaining,
                        remainingAmount: remaining,
                        advance: paidAmount,
                        advancePayment: paidAmount,
                        status: order.orderStatus || order.status || 'placed',
                        orderStatus: order.orderStatus || order.status || 'placed',
                        statusColor: getStatusColor(order.orderStatus || order.status),
                        paymentMethod: order.paymentMethod || 'cash',
                        utrId: order.utrId || '',
                        products: order.items?.length || order.totalItems || 0,
                        items: order.items || [],
                        timeline: order.timeline || [
                            {
                                date: order.createdAt ? new Date(order.createdAt).toLocaleString() : new Date().toLocaleString(),
                                event: 'Order Created',
                                remark: 'Order placed by Area Manager'
                            }
                        ],
                        ...order
                    };
                });
            setOrders(mappedOrders);
            console.log("✅ Area orders loaded:", mappedOrders.length);
        } catch (error) {
            console.error("❌ Failed to fetch orders:", error);
            setOrders([]);
        } finally {
            setIsLoading(false);
        }
    };

    const getStatusColor = (status) => {
        const statusLower = (status || '').toLowerCase();
        switch (statusLower) {
            case 'placed': return 'bg-yellow-100 text-yellow-700';
            case 'pending': return 'bg-yellow-100 text-yellow-700';
            case 'confirmed': return 'bg-amber-100 text-amber-700';
            case 'delivered': return 'bg-emerald-100 text-emerald-700';
            case 'cancelled': return 'bg-red-100 text-red-700';
            case 'returned': return 'bg-purple-100 text-purple-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    // Filtering logic
    const filteredOrders = useMemo(() => {
        return orders.filter(order => {
            const matchesStatus = selectedStatus === 'All Order' ||
                (selectedStatus === 'Payment Confirmation' && order.status === 'Payment Confirmation') ||
                (selectedStatus === 'New Order' && order.status === 'New Order') ||
                (selectedStatus === 'Delivered Order' && order.status === 'Delivered') ||
                (selectedStatus === 'Cancel Order' && order.status === 'Cancelled') ||
                (selectedStatus === 'Return Order' && order.status === 'Returned');

            const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                order.farmer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (order.officer && order.officer.toLowerCase().includes(searchTerm.toLowerCase())) ||
                order.district.toLowerCase().includes(searchTerm.toLowerCase());

            const orderDate = new Date(order.date);
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            let matchesDate = true;
            if (dateFilter === 'Today') {
                matchesDate = order.date === today.toISOString().split('T')[0];
            } else if (dateFilter === 'Weekly') {
                const weekAgo = new Date(today);
                weekAgo.setDate(today.getDate() - 7);
                matchesDate = orderDate >= weekAgo;
            } else if (dateFilter === 'Select Duration' && customStartDate && customEndDate) {
                const start = new Date(customStartDate);
                const end = new Date(customEndDate);
                end.setHours(23, 59, 59, 999);
                matchesDate = orderDate >= start && orderDate <= end;
            }

            return matchesStatus && matchesSearch && matchesDate;
        });
    }, [orders, selectedStatus, searchTerm, dateFilter, customStartDate, customEndDate]);

    const handleConfirmPayment = async (id) => {
        try {
            await orderAPI.updateStatus(id, 'confirmed');
            setOrders(prev => prev.map(o => o.id === id ? {
                ...o,
                status: 'confirmed',
                statusColor: 'bg-amber-100 text-amber-700',
                timeline: [...(o.timeline || []), {
                    date: new Date().toISOString().split('T')[0] + ' ' + new Date().toLocaleTimeString(),
                    event: 'Payment Confirmed',
                    remark: 'Admin confirmed payment receipt for team order.'
                }]
            } : o));
            setIsViewModalOpen(false);
        } catch (error) {
            console.error("Failed to confirm payment:", error);
            alert("Failed to update order status");
        }
    };

    // Payment Modal Logic
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
    const [orderToPay, setOrderToPay] = useState(null);

    const handleOpenPayment = (order) => {
        setOrderToPay(order);
        setIsPaymentModalOpen(true);
    };

    const handleProcessPayment = async (orderId, paymentDetails) => {
        try {
            await orderAPI.addPayment(orderId, paymentDetails.amount);
            
            setOrders(prev => prev.map(o => {
                if (o.id === orderId) {
                    const currentPaid = o.paidAmount || o.paid || o.advance || 0;
                    const newPaid = currentPaid + paymentDetails.amount;
                    const totalAmount = o.totalPrice || o.totalAmount || o.total || o.amount || 0;
                    const newRemaining = Math.max(0, totalAmount - newPaid);
                    
                    return {
                        ...o,
                        paid: newPaid,
                        paidAmount: newPaid,
                        remaining: newRemaining,
                        remainingAmount: newRemaining,
                        advance: newPaid,
                        advancePayment: newPaid,
                        timeline: [...(o.timeline || []), {
                            date: new Date().toISOString().split('T')[0] + ' ' + new Date().toLocaleTimeString(),
                            event: 'Payment Received',
                            remark: `Payment of ₹${paymentDetails.amount} received via ${paymentDetails.mode}. Notes: ${paymentDetails.notes || ''}`
                        }]
                    };
                }
                return o;
            }));
            
            await fetchOrders();
            setIsPaymentModalOpen(false);
            alert(`✅ Payment of ₹${paymentDetails.amount} added successfully!`);
        } catch (error) {
            console.error("❌ Failed to add payment:", error);
            alert(error.response?.data?.message || 'Failed to add payment. Please try again.');
        }
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8 pb-8">
            <PageHeader
                title="Area Manager"
                description="Unified oversight of your personal sales and team-generated order throughput."
                actions={[
                    { icon: Download, label: "Export Region Audit", variant: "outline", onClick: () => { } }
                ]}
            />

            {/* Lifecycle Status Metrics */}
            <MetricsGrid
                stats={useMemo(() => {
                    const total = orders.length;
                    const paymentConfirmation = orders.filter(o => (o.status || '').toLowerCase() === 'placed' || (o.status || '').toLowerCase() === 'pending').length;
                    const newOrders = orders.filter(o => (o.status || '').toLowerCase() === 'confirmed').length;
                    const delivered = orders.filter(o => (o.status || '').toLowerCase() === 'delivered').length;
                    const cancelled = orders.filter(o => (o.status || '').toLowerCase() === 'cancelled').length;
                    const returned = orders.filter(o => (o.status || '').toLowerCase() === 'returned').length;

                    return [
                        { ...ORDER_LIST_STATS[0], value: total.toString() },
                        { ...ORDER_LIST_STATS[1], value: paymentConfirmation.toString() },
                        { ...ORDER_LIST_STATS[2], value: newOrders.toString() },
                        { ...ORDER_LIST_STATS[3], value: delivered.toString() },
                        { ...ORDER_LIST_STATS[4], value: cancelled.toString() },
                        { ...ORDER_LIST_STATS[5], value: returned.toString() },
                    ];
                }, [orders])}
                activeFilter={selectedStatus}
                onStatClick={setSelectedStatus}
                cols={6}
            />

            <Card className="p-0 border-border/60 shadow-xl shadow-primary/[0.02] overflow-hidden">

                <SearchFilterBar
                    searchValue={searchTerm}
                    onSearchChange={setSearchTerm}
                    searchPlaceholder="Audit by ID, Team Member, Farmer..."
                >
                    <div className="flex items-center gap-3">
                        {dateFilter === 'Select Duration' && (
                            <div className="flex items-center gap-2 bg-background border border-border rounded-xl px-3 py-1.5 animate-in zoom-in-95 duration-300">
                                <input type="date" className="text-[10px] font-black uppercase bg-transparent focus:outline-none" value={customStartDate} onChange={(e) => setCustomStartDate(e.target.value)} />
                                <span className="text-[10px] font-black text-muted-foreground uppercase">to</span>
                                <input type="date" className="text-[10px] font-black uppercase bg-transparent focus:outline-none" value={customEndDate} onChange={(e) => setCustomEndDate(e.target.value)} />
                            </div>
                        )}
                        <div className="relative group">
                            <select
                                className="appearance-none bg-background border border-border rounded-xl pl-4 pr-10 py-2 text-[10px] font-black uppercase tracking-widest focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
                                value={dateFilter}
                                onChange={(e) => setDateFilter(e.target.value)}
                            >
                                {['All Time', 'Today', 'Weekly', 'Monthly', 'Select Duration'].map(opt => <option key={opt} value={opt}>{opt}</option>)}
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" size={12} />
                        </div>
                        <button className="flex items-center gap-2 px-4 py-2 bg-muted/20 border border-border/50 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-muted/40 transition-all">
                            <Filter size={14} />
                            Refine Data
                        </button>
                    </div>
                </SearchFilterBar>

                <OrderTable
                    orders={filteredOrders}
                    onOpenView={(o) => { setSelectedOrder(o); setIsViewModalOpen(true); }}
                    onPay={handleOpenPayment}
                    type="area"
                    isLoading={isLoading}
                />
            </Card>

            <OrderDetailModal
                isOpen={isViewModalOpen}
                onClose={() => setIsViewModalOpen(false)}
                order={selectedOrder}
                onConfirmPayment={handleConfirmPayment}
            />

            <OrderPaymentModal
                isOpen={isPaymentModalOpen}
                onClose={() => setIsPaymentModalOpen(false)}
                order={orderToPay}
                onConfirm={handleProcessPayment}
            />
        </div>
    );
};

export default AreaOrderList;
