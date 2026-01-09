import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, Filter, Plus, ShoppingCart, IndianRupee, Clock, CheckCircle, Truck } from 'lucide-react';

import PageHeader from '../../components/ui/PageHeader';
import ActionButton from '../../components/ui/ActionButton';
import DatePickerRange from '../../components/ui/DatePickerRange';
import MetricsGrid from '../../components/ui/MetricsGrid';
import PieChartMetric from '../../components/ui/PieChartMetric';
import OrderGrowthChart from './components/OrderGrowthChart';

import { ORDER_GROWTH_DATA, ORDER_SOURCE_MIX } from './orderMockData';
import { orderAPI } from '../../services/api';

const OrderDashboard = () => {
    const navigate = useNavigate();
    const [dateFilter, setDateFilter] = useState('All Time');
    const [customStartDate, setCustomStartDate] = useState('');
    const [customEndDate, setCustomEndDate] = useState('');
    const [orders, setOrders] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            setIsLoading(true);
            const data = await orderAPI.getAll();
            const ordersList = data?.response || data?.data || data?.orders || (Array.isArray(data) ? data : []);
            setOrders(ordersList);
            console.log("✅ Orders loaded:", ordersList.length);
        } catch (error) {
            console.error("❌ Failed to fetch orders:", error);
            setOrders([]);
        } finally {
            setIsLoading(false);
        }
    };

    const filteredOrders = useMemo(() => {
        if (dateFilter === 'All Time') return orders;

        const now = new Date();
        let startDate = new Date();

        switch (dateFilter) {
            case 'Today':
                startDate.setHours(0, 0, 0, 0);
                break;
            case 'Weekly':
                startDate.setDate(now.getDate() - 7);
                break;
            case 'Monthly':
                startDate.setMonth(now.getMonth() - 1);
                break;
            case 'Select Duration':
                if (customStartDate && customEndDate) {
                    startDate = new Date(customStartDate);
                    const endDate = new Date(customEndDate);
                    endDate.setHours(23, 59, 59, 999);
                    return orders.filter(o => {
                        const orderDate = new Date(o.createdAt || o.orderDate);
                        return orderDate >= startDate && orderDate <= endDate;
                    });
                }
                return orders;
            default:
                return orders;
        }

        return orders.filter(o => {
            const orderDate = new Date(o.createdAt || o.orderDate);
            return orderDate >= startDate;
        });
    }, [orders, dateFilter, customStartDate, customEndDate]);

    const dashboardStats = useMemo(() => {
        const totalOrders = filteredOrders.length;
        const totalRevenue = filteredOrders.reduce((sum, o) => sum + Number(o.totalAmount || o.amount || 0), 0);
        const pendingOrders = filteredOrders.filter(o => (o.status || '').toLowerCase() === 'pending').length;
        const confirmedOrders = filteredOrders.filter(o => (o.status || '').toLowerCase() === 'confirmed').length;
        const deliveredOrders = filteredOrders.filter(o => (o.status || '').toLowerCase() === 'delivered').length;

        return [
            { label: 'Total Orders', value: totalOrders.toString(), icon: ShoppingCart, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString('en-IN')}`, icon: IndianRupee, color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Pending', value: pendingOrders.toString(), icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
            { label: 'Confirmed', value: confirmedOrders.toString(), icon: CheckCircle, color: 'text-teal-600', bg: 'bg-teal-50' },
            { label: 'Delivered', value: deliveredOrders.toString(), icon: Truck, color: 'text-green-600', bg: 'bg-green-50' },
        ];
    }, [filteredOrders]);

    const orderStatusData = useMemo(() => {
        const statusCounts = { pending: 0, confirmed: 0, delivered: 0, cancelled: 0 };

        filteredOrders.forEach(order => {
            const status = (order.status || 'pending').toLowerCase();
            if (statusCounts.hasOwnProperty(status)) {
                statusCounts[status]++;
            }
        });

        const result = [
            { name: 'Pending', value: statusCounts.pending, color: '#f59e0b' },
            { name: 'Confirmed', value: statusCounts.confirmed, color: '#3b82f6' },
            { name: 'Delivered', value: statusCounts.delivered, color: '#10b981' },
            { name: 'Cancelled', value: statusCounts.cancelled, color: '#ef4444' },
        ].filter(item => item.value > 0);

        return result.length > 0 ? result : ORDER_SOURCE_MIX;
    }, [filteredOrders]);

    const orderGrowthData = useMemo(() => {
        if (filteredOrders.length === 0) return ORDER_GROWTH_DATA;

        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const monthlyData = {};

        filteredOrders.forEach(order => {
            try {
                const date = new Date(order.createdAt || order.orderDate);
                if (isNaN(date.getTime())) return;
                const monthName = months[date.getMonth()];
                const amount = Number(order.totalAmount || order.amount || 0);
                
                if (!monthlyData[monthName]) {
                    monthlyData[monthName] = { orders: 0, revenue: 0 };
                }
                monthlyData[monthName].orders++;
                monthlyData[monthName].revenue += amount;
            } catch (e) {
                console.warn("Invalid order date:", order);
            }
        });

        const result = months
            .map(name => ({
                name,
                orders: monthlyData[name]?.orders || 0,
                revenue: monthlyData[name]?.revenue || 0
            }))
            .filter(m => m.orders > 0 || m.revenue > 0);

        return result.length > 0 ? result : ORDER_GROWTH_DATA;
    }, [filteredOrders]);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-primary mx-auto"></div>
                    <p className="mt-4 text-lg font-medium text-foreground">Loading Orders...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8 pb-8">
            <PageHeader
                title="Order Strategic Overview"
                description="Holistic auditing of order throughput, revenue velocity, and fulfillment efficiency across the ecosystem."
                actions={[
                    {
                        icon: Plus,
                        label: "Initiate New Order",
                        variant: "primary",
                        onClick: () => navigate('/order/create')
                    }
                ]}
            />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-card/40 p-4 rounded-2xl border border-border/40 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                    <div className="relative group">
                        <select
                            className="appearance-none bg-background border border-border rounded-xl pl-4 pr-10 py-2.5 text-[10px] font-black uppercase tracking-widest focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary cursor-pointer transition-all hover:border-primary/40 group-hover:shadow-lg group-hover:shadow-primary/5"
                            value={dateFilter}
                            onChange={(e) => setDateFilter(e.target.value)}
                        >
                            {['All Time', 'Today', 'Weekly', 'Monthly', 'Select Duration'].map(opt => <option key={opt} value={opt}>{opt}</option>)}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none group-hover:text-primary transition-colors" size={14} />
                    </div>
                    {dateFilter === 'Select Duration' && (
                        <DatePickerRange
                            start={customStartDate}
                            end={customEndDate}
                            onStartChange={setCustomStartDate}
                            onEndChange={setCustomEndDate}
                            onClear={() => {
                                setCustomStartDate('');
                                setCustomEndDate('');
                            }}
                        />
                    )}
                </div>
                <ActionButton icon={Filter} label="Advanced Filters" className="text-[10px] font-black uppercase tracking-widest px-6" />
            </div>

            <MetricsGrid stats={dashboardStats} cols={5} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <OrderGrowthChart data={orderGrowthData} />
                <PieChartMetric
                    title="Order Status Distribution"
                    description="Distribution by order status"
                    data={orderStatusData}
                    className="lg:col-span-1"
                />
            </div>
        </div>
    );
};

export default OrderDashboard;