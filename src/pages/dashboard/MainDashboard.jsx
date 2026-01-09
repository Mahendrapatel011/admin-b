import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
    IndianRupee, Wallet, AlertTriangle, Users, UserCheck,
    PlayCircle, MapPin, ShoppingCart, Clock, Truck,
    TrendingUp, Calendar, Filter, BarChart3, LineChart as LucideLineChart,
    Package, CreditCard, UserPlus
} from 'lucide-react';
import {
    ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
    BarChart, Bar, Legend
} from 'recharts';
import PageHeader from '../../components/ui/PageHeader';
import MetricsGrid from '../../components/ui/MetricsGrid';
import PieChartMetric from '../../components/ui/PieChartMetric';
import Card from '../../components/ui/Card';

// Mock Data (Fallback)
import {
    DASHBOARD_REVENUE_DATA,
    DASHBOARD_VISIT_DATA,
    DASHBOARD_ORDER_STATUS_DATA,
    DASHBOARD_STATS
} from './mockData';

import { orderAPI, farmerAPI, productAPI, visitAPI, demoAPI } from '../../services/api';

const MainDashboard = () => {
    const [isLoading, setIsLoading] = useState(true);
    const hasFetched = useRef(false);
    
    const [apiData, setApiData] = useState({
        orders: [],
        farmers: [],
        products: [],
        visits: null,
        demos: null
    });

    useEffect(() => {
        if (hasFetched.current) return;
        hasFetched.current = true;
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            console.log("🚀 Starting Dashboard Data Fetch...");
            setIsLoading(true);

            const [ordersRes, farmersRes, productsRes, visitsRes, demosRes] = await Promise.allSettled([
                orderAPI.getAll(),
                farmerAPI.getAll(),
                productAPI.getAll(),
                visitAPI.getFarmerVisitCount(),
                demoAPI.getFarmerCount()
            ]);

            const newData = { orders: [], farmers: [], products: [], visits: null, demos: null };

            if (ordersRes.status === 'fulfilled') {
                const res = ordersRes.value;
                newData.orders = res?.response || res?.data || res?.orders || (Array.isArray(res) ? res : []);
                console.log("📦 Orders:", newData.orders.length);
            }

            if (farmersRes.status === 'fulfilled') {
                const res = farmersRes.value;
                newData.farmers = res?.data || res?.farmers || (Array.isArray(res) ? res : []);
                console.log("👨‍🌾 Farmers:", newData.farmers.length);
            }

            if (productsRes.status === 'fulfilled') {
                const res = productsRes.value;
                newData.products = res?.data || res?.products || (Array.isArray(res) ? res : []);
                console.log("🌾 Products:", newData.products.length);
            }

            if (visitsRes.status === 'fulfilled') {
                newData.visits = visitsRes.value;
                console.log("🏃 Visits:", visitsRes.value);
            }

            if (demosRes.status === 'fulfilled') {
                newData.demos = demosRes.value;
                console.log("🧪 Demos:", demosRes.value);
            }

            setApiData(newData);
        } catch (error) {
            console.error("🔥 Dashboard Fetch Error:", error);
        } finally {
            setIsLoading(false);
        }
    };

    // ============ STATS CARDS ============
    const dashboardStats = useMemo(() => {
        const { orders, farmers, products, visits, demos } = apiData;

        const totalRevenue = orders.reduce((sum, o) => sum + Number(o.totalAmount || o.amount || 0), 0);
        const remainingPayment = orders.reduce((sum, o) => {
            const total = Number(o.totalAmount || o.amount || 0);
            const paid = Number(o.paidAmount || o.paid || 0);
            return sum + (total - paid);
        }, 0);
        
        const pendingOrders = orders.filter(o => (o.status || '').toLowerCase() === 'pending').length;
        const confirmedOrders = orders.filter(o => (o.status || '').toLowerCase() === 'confirmed').length;
        const deliveredOrders = orders.filter(o => (o.status || '').toLowerCase() === 'delivered').length;
        const activeFarmers = farmers.filter(f => (f.status || 'Active').toLowerCase() === 'active').length;

        // Safe access for visits and demos count
        const visitCount = Array.isArray(visits?.data) ? visits.data.length : (visits?.count || 0);
        const demoCount = Array.isArray(demos?.data) ? demos.data.length : (demos?.count || 0);

        return [
            [
                { label: 'Total Sales', value: `₹${totalRevenue.toLocaleString('en-IN')}`, icon: IndianRupee, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                { label: 'Remaining Payment', value: `₹${remainingPayment.toLocaleString('en-IN')}`, icon: CreditCard, color: 'text-blue-600', bg: 'bg-blue-50' },
                { label: 'Over Due', value: '₹0', icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-50' },
                { label: 'Total Products', value: products.length.toString(), icon: Package, color: 'text-purple-600', bg: 'bg-purple-50' },
            ],
            [
                { label: 'Confirmed Orders', value: confirmedOrders.toString(), icon: UserCheck, color: 'text-teal-600', bg: 'bg-teal-50' },
                { label: 'Total Demo', value: demoCount.toString(), icon: PlayCircle, color: 'text-pink-600', bg: 'bg-pink-50' },
                { label: 'Total Visit', value: visitCount.toString(), icon: MapPin, color: 'text-cyan-600', bg: 'bg-cyan-50' },
                { label: 'Total Farmer', value: farmers.length.toString(), icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-50' },
            ],
            [
                { label: 'Active Farmer', value: activeFarmers.toString(), icon: UserPlus, color: 'text-green-600', bg: 'bg-green-50' },
                { label: 'Total Order', value: orders.length.toString(), icon: ShoppingCart, color: 'text-blue-600', bg: 'bg-blue-50' },
                { label: 'Pending Orders', value: pendingOrders.toString(), icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
                { label: 'Delivered', value: deliveredOrders.toString(), icon: Truck, color: 'text-emerald-600', bg: 'bg-emerald-50' },
            ]
        ];
    }, [apiData]);

    // ============ REVENUE CHART DATA ============
    const revenueData = useMemo(() => {
        const { orders } = apiData;
        
        if (!orders || orders.length === 0) {
            return DASHBOARD_REVENUE_DATA;
        }

        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const monthlyRevenue = {};

        orders.forEach(order => {
            try {
                const date = new Date(order.createdAt || order.orderDate || Date.now());
                if (isNaN(date.getTime())) return; // Skip invalid dates
                
                const monthName = months[date.getMonth()];
                const amount = Number(order.totalAmount || order.amount || 0);
                monthlyRevenue[monthName] = (monthlyRevenue[monthName] || 0) + amount;
            } catch (e) {
                console.warn("Invalid order date:", order);
            }
        });

        const result = months
            .map(name => ({ name, revenue: monthlyRevenue[name] || 0 }))
            .filter(m => m.revenue > 0);

        return result.length > 0 ? result : DASHBOARD_REVENUE_DATA;
    }, [apiData.orders]);

    // ============ VISIT/DEMO BAR CHART DATA (FIXED) ============
    const visitDemoData = useMemo(() => {
        const { visits, demos } = apiData;
        
        // Safe array extraction
        const visitList = Array.isArray(visits?.data) ? visits.data : 
                          Array.isArray(visits) ? visits : [];
        const demoList = Array.isArray(demos?.data) ? demos.data : 
                         Array.isArray(demos) ? demos : [];

        // If no real data, use mock
        if (visitList.length === 0 && demoList.length === 0) {
            return DASHBOARD_VISIT_DATA;
        }

        // Create day data structure
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const dayData = days.map(name => ({ name, visits: 0, demos: 0 }));

        // Process visits safely
        visitList.forEach(v => {
            try {
                if (!v) return;
                const date = new Date(v.date || v.createdAt || Date.now());
                if (isNaN(date.getTime())) return; // Skip invalid dates
                
                const dayIndex = date.getDay();
                if (dayIndex >= 0 && dayIndex < 7 && dayData[dayIndex]) {
                    dayData[dayIndex].visits++;
                }
            } catch (e) {
                console.warn("Invalid visit data:", v);
            }
        });

        // Process demos safely
        demoList.forEach(d => {
            try {
                if (!d) return;
                const date = new Date(d.date || d.createdAt || Date.now());
                if (isNaN(date.getTime())) return; // Skip invalid dates
                
                const dayIndex = date.getDay();
                if (dayIndex >= 0 && dayIndex < 7 && dayData[dayIndex]) {
                    dayData[dayIndex].demos++;
                }
            } catch (e) {
                console.warn("Invalid demo data:", d);
            }
        });

        return dayData;
    }, [apiData.visits, apiData.demos]);

    // ============ ORDER STATUS PIE CHART DATA ============
    const orderStatusData = useMemo(() => {
        const { orders } = apiData;
        
        if (!orders || orders.length === 0) {
            return DASHBOARD_ORDER_STATUS_DATA;
        }

        const statusCounts = { pending: 0, confirmed: 0, delivered: 0, cancelled: 0 };

        orders.forEach(order => {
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

        return result.length > 0 ? result : DASHBOARD_ORDER_STATUS_DATA;
    }, [apiData.orders]);

    // ============ LOADING STATE ============
    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-primary mx-auto"></div>
                    <p className="mt-4 text-lg font-medium text-foreground">Loading Dashboard...</p>
                    <p className="text-sm text-muted-foreground">Fetching latest data from server</p>
                </div>
            </div>
        );
    }

    // ============ RENDER ============
    return (
        <div className="space-y-8 pb-8">
            <PageHeader
                title="Welcome to KBC!"
                description="Your central command for agriculture management and operations."
                actions={[
                    { icon: Filter, label: "Global Filter", variant: "outline" },
                    { icon: Calendar, label: "Jan 2026", variant: "secondary" }
                ]}
            />

            {/* Stat Cards Grid */}
            <div className="space-y-6">
                {dashboardStats.map((row, idx) => (
                    <MetricsGrid key={idx} stats={row} cols={4} />
                ))}
            </div>

            {/* Graphs Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Revenue Area Chart */}
                <Card className="p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="text-lg font-bold flex items-center gap-2">
                                <LucideLineChart size={20} className="text-primary" />
                                Revenue & Growth Trend
                            </h2>
                            <p className="text-sm text-muted-foreground">Monthly revenue performance</p>
                        </div>
                        <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                            <TrendingUp size={16} />
                            <span className="text-xs font-bold">+18.5% YoY</span>
                        </div>
                    </div>
                    <div className="h-[300px] w-full min-w-0">
                        <ResponsiveContainer width="99%" height="100%">
                            <AreaChart data={revenueData}>
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} tickFormatter={(value) => `₹${value / 1000}k`} />
                                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} formatter={(value) => [`₹${value.toLocaleString()}`, 'Revenue']} />
                                <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* Visit/Demo Bar Chart */}
                <Card className="p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="text-lg font-bold flex items-center gap-2">
                                <BarChart3 size={20} className="text-primary" />
                                Activity Analysis (Pole Graph)
                            </h2>
                            <p className="text-sm text-muted-foreground">Daily visits and product demos</p>
                        </div>
                    </div>
                    <div className="h-[300px] w-full min-w-0">
                        <ResponsiveContainer width="99%" height="100%">
                            <BarChart data={visitDemoData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                                <Legend iconType="circle" />
                                <Bar dataKey="visits" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={20} />
                                <Bar dataKey="demos" fill="#fbbf24" radius={[4, 4, 0, 0]} barSize={20} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* Order Status Pie Chart */}
                <PieChartMetric
                    title="Order Status Distribution"
                    description="Breakdown of current fulfillment lifecycle"
                    data={orderStatusData}
                    className="lg:col-span-2"
                />
            </div>
        </div>
    );
};

export default MainDashboard;