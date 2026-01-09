import React, { useState, useMemo, useEffect } from 'react';
import { Download, ChevronDown, Filter } from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import SearchFilterBar from '../../components/ui/SearchFilterBar';
import MetricsGrid from '../../components/ui/MetricsGrid';
import OrderTable from './components/OrderTable';
import OrderDetailModal from './components/OrderDetailModal';
import OrderPaymentModal from './components/OrderPaymentModal';
import { MOCK_ORDERS, ORDER_LIST_STATS, getDate } from './orderMockData';
import { orderAPI } from '../../services/api';

const SalesOrderList = () => {
    const [orders, setOrders] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedStatus, setSelectedStatus] = useState('All Order');
    const [searchTerm, setSearchTerm] = useState('');
    const [dateFilter, setDateFilter] = useState('All Time');
    const [customStartDate, setCustomStartDate] = useState('');
    const [customEndDate, setCustomEndDate] = useState('');
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
    const [orderToPay, setOrderToPay] = useState(null);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            setIsLoading(true);
            const data = await orderAPI.getAll();
            
            const ordersArray = data?.response || data?.data || (Array.isArray(data) ? data : []);
            
            if (ordersArray.length > 0) {
                const mappedOrders = ordersArray.map(order => ({
                    id: order.orderId || order._id,
                    farmer: order.farmerId?.farmerName || order.farmerName || 'Unknown Farmer',
                    farmerId: order.farmerId?._id || order.farmerId,
                    farmerHandlerDesignation: 'Sales Officer',
                    officer: order.salesOfficerId?.name || order.salesOfficer || 'Unknown Officer',
                    district: order.farmerId?.address?.district || order.location || 'Unknown',
                    date: order.createdAt ? order.createdAt.split('T')[0] : new Date().toISOString().split('T')[0],
                    amount: order.totalAmount || 0,
                    paid: order.paidAmount || 0,
                    remaining: (order.totalAmount || 0) - (order.paidAmount || 0),
                    advance: order.advanceAmount || 0,
                    status: order.status || 'pending',
                    statusColor: getStatusColor(order.status),
                    paymentMethod: order.paymentMethod || 'N/A',
                    utrId: order.utrId || '',
                    products: order.products || order.selectedProductIds || [],
                    timeline: order.timeline || [
                        {
                            date: order.createdAt || new Date().toISOString(),
                            event: 'Order Created',
                            remark: 'Order placed successfully'
                        }
                    ],
                    ...order
                }));
                setOrders(mappedOrders);
                console.log("✅ Orders loaded:", mappedOrders.length);
            } else {
                console.log("ℹ️ No orders found, using mock data");
                setOrders(MOCK_ORDERS.filter(o => o.farmerHandlerDesignation === 'Sales Officer'));
            }
        } catch (error) {
            console.error("❌ Failed to fetch orders:", error);
            setOrders(MOCK_ORDERS.filter(o => o.farmerHandlerDesignation === 'Sales Officer'));
        } finally {
            setIsLoading(false);
        }
    };

    const getStatusColor = (status) => {
        const statusLower = (status || '').toLowerCase();
        switch (statusLower) {
            case 'delivered': return 'bg-emerald-100 text-emerald-700';
            case 'confirmed': return 'bg-blue-100 text-blue-700';
            case 'pending': return 'bg-amber-100 text-amber-700';
            case 'cancelled': return 'bg-red-100 text-red-700';
            case 'returned': return 'bg-purple-100 text-purple-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    const filteredOrders = useMemo(() => {
        return orders.filter(order => {
            const orderStatus = (order.status || '').toLowerCase();
            const matchesStatus = selectedStatus === 'All Order' ||
                (selectedStatus === 'Payment Confirmation' && orderStatus === 'payment confirmation') ||
                (selectedStatus === 'New Order' && (orderStatus === 'new order' || orderStatus === 'pending')) ||
                (selectedStatus === 'Delivered Order' && orderStatus === 'delivered') ||
                (selectedStatus === 'Cancel Order' && orderStatus === 'cancelled') ||
                (selectedStatus === 'Return Order' && orderStatus === 'returned');

            const matchesSearch = 
                (order.id || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                (order.farmer || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                (order.officer || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                (order.district || '').toLowerCase().includes(searchTerm.toLowerCase());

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
                statusColor: 'bg-blue-100 text-blue-700',
                timeline: [...(o.timeline || []), {
                    date: new Date().toISOString(),
                    event: 'Payment Confirmed',
                    remark: 'Admin confirmed payment receipt for officer order.'
                }]
            } : o));
            setIsViewModalOpen(false);
        } catch (error) {
            console.error("Failed to confirm payment:", error);
            alert("Failed to update order status");
        }
    };

    const handleOpenPayment = (order) => {
        setOrderToPay(order);
        setIsPaymentModalOpen(true);
    };

    const handleProcessPayment = (orderId, paymentDetails) => {
        setOrders(prev => prev.map(o => {
            if (o.id === orderId) {
                const newPaid = (o.paid || 0) + paymentDetails.amount;
                const newRemaining = Math.max(0, (o.remaining || o.amount) - paymentDetails.amount);
                return {
                    ...o,
                    paid: newPaid,
                    remaining: newRemaining,
                    advance: (o.advance || 0) + paymentDetails.amount,
                    timeline: [...(o.timeline || []), {
                        date: new Date().toISOString(),
                        event: 'Payment Received',
                        remark: `Payment of ₹${paymentDetails.amount} received via ${paymentDetails.mode}. Notes: ${paymentDetails.notes || 'N/A'}`
                    }]
                };
            }
            return o;
        }));
        setIsPaymentModalOpen(false);
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8 pb-8">
            <PageHeader
                title="Personnel Generated Sales"
                description="Holistic tracking of commerce registered via Sales Officers and field teams."
                actions={[
                    { icon: Download, label: "Export Field Metrics", variant: "outline", onClick: () => {} }
                ]}
            />

            <MetricsGrid
                stats={ORDER_LIST_STATS}
                activeFilter={selectedStatus}
                onStatClick={setSelectedStatus}
                cols={6}
            />

            <Card className="p-0 border-border/60 shadow-xl shadow-primary/[0.02] overflow-hidden">
                <SearchFilterBar
                    searchValue={searchTerm}
                    onSearchChange={setSearchTerm}
                    searchPlaceholder="Audit by ID, Officer, Farmer, or Region..."
                >
                    <div className="flex items-center gap-3">
                        {dateFilter === 'Select Duration' && (
                            <div className="flex items-center gap-2 bg-background border border-border rounded-xl px-3 py-1.5 animate-in zoom-in-95 duration-300">
                                <input 
                                    type="date" 
                                    className="text-[10px] font-black uppercase bg-transparent focus:outline-none" 
                                    value={customStartDate} 
                                    onChange={(e) => setCustomStartDate(e.target.value)} 
                                />
                                <span className="text-[10px] font-black text-muted-foreground uppercase">to</span>
                                <input 
                                    type="date" 
                                    className="text-[10px] font-black uppercase bg-transparent focus:outline-none" 
                                    value={customEndDate} 
                                    onChange={(e) => setCustomEndDate(e.target.value)} 
                                />
                            </div>
                        )}
                        <div className="relative group">
                            <select
                                className="appearance-none bg-background border border-border rounded-xl pl-4 pr-10 py-2 text-[10px] font-black uppercase tracking-widest focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
                                value={dateFilter}
                                onChange={(e) => setDateFilter(e.target.value)}
                            >
                                {['All Time', 'Today', 'Weekly', 'Monthly', 'Select Duration'].map(opt => (
                                    <option key={opt} value={opt}>{opt}</option>
                                ))}
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" size={12} />
                        </div>
                        <button className="flex items-center gap-2 px-4 py-2 bg-muted/20 border border-border/50 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-muted/40 transition-all">
                            <Filter size={14} />
                            Refine Portal
                        </button>
                    </div>
                </SearchFilterBar>

                <OrderTable
                    orders={filteredOrders}
                    onOpenView={(o) => { setSelectedOrder(o); setIsViewModalOpen(true); }}
                    onPay={handleOpenPayment}
                    type="sales"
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

export default SalesOrderList;