import React, { useState, useMemo } from 'react';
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
import { MOCK_ORDERS, ORDER_LIST_STATS, getDate } from './orderMockData';

/**
 * FarmerOrderList - Management of orders placed directly by farmers
 * Orchestrates reused components for metrics, listing, and auditing.
 * 
 * @component
 * @returns {JSX.Element} FarmerOrderList page component
 */
const FarmerOrderList = () => {
    const [orders, setOrders] = useState(MOCK_ORDERS.filter(o => o.farmerHandlerDesignation === 'Self'));
    const [selectedStatus, setSelectedStatus] = useState('All Order');
    const [searchTerm, setSearchTerm] = useState('');
    const [dateFilter, setDateFilter] = useState('All Time');
    const [customStartDate, setCustomStartDate] = useState('');
    const [customEndDate, setCustomEndDate] = useState('');
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);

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

    const handleConfirmPayment = (id) => {
        setOrders(prev => prev.map(o => o.id === id ? {
            ...o,
            status: 'New Order',
            statusColor: 'bg-amber-100 text-amber-700',
            timeline: [...o.timeline, {
                date: getDate(0) + ' ' + new Date().toLocaleTimeString(),
                event: 'Payment Confirmed',
                remark: 'Admin confirmed payment receipt.'
            }]
        } : o));
        setIsViewModalOpen(false);
    };

    // Payment Modal Logic
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
    const [orderToPay, setOrderToPay] = useState(null);

    const handleOpenPayment = (order) => {
        setOrderToPay(order);
        setIsPaymentModalOpen(true);
    };

    const handleProcessPayment = (orderId, paymentDetails) => {
        setOrders(prev => prev.map(o => {
            if (o.id === orderId) {
                const newPaid = (o.paid || 0) + paymentDetails.amount;
                const newRemaining = Math.max(0, o.remaining - paymentDetails.amount);
                return {
                    ...o,
                    paid: newPaid,
                    remaining: newRemaining,
                    advance: (o.advance || 0) + paymentDetails.amount, // Updating advance as total paid
                    timeline: [...o.timeline, {
                        date: getDate(0) + ' ' + new Date().toLocaleTimeString(),
                        event: 'Payment Received',
                        remark: `Payment of ₹${paymentDetails.amount} received via ${paymentDetails.mode}. Notes: ${paymentDetails.notes}`
                    }]
                };
            }
            return o;
        }));
        // Here you would typically determine if status needs update (e.g., if remaining becomes 0)
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8 pb-8">
            <PageHeader
                title="Farmer Direct Sales"
                description="Consolidated stream of commerce initiated directly by the agricultural community."
                actions={[
                    { icon: Download, label: "Export Portal Data", variant: "outline", onClick: () => { } }
                ]}
            />

            {/* Lifecycle Status Metrics */}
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
                    searchPlaceholder="Audit by ID, Farmer, or Region..."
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
                            Refine Results
                        </button>
                    </div>
                </SearchFilterBar>

                <OrderTable
                    orders={filteredOrders}
                    onOpenView={(o) => { setSelectedOrder(o); setIsViewModalOpen(true); }}
                    onPay={handleOpenPayment}
                    type="farmer"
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

export default FarmerOrderList;
