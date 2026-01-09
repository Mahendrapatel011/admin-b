import React from 'react';
import {
    IndianRupee, Wallet, AlertTriangle, Users, UserCheck,
    PlayCircle, MapPin, ShoppingCart, Clock, Truck,
    TrendingUp, Calendar, Filter, BarChart3, LineChart as LucideLineChart
} from 'lucide-react';
import {
    ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
    BarChart, Bar, Legend
} from 'recharts';
import PageHeader from '../../components/ui/PageHeader';
import MetricsGrid from '../../components/ui/MetricsGrid';
import PieChartMetric from '../../components/ui/PieChartMetric';
import Card from '../../components/ui/Card';

// Mock Data
import {
    DASHBOARD_REVENUE_DATA,
    DASHBOARD_VISIT_DATA,
    DASHBOARD_ORDER_STATUS_DATA,
    DASHBOARD_STATS
} from './mockData';
import API from '../../services/api';

const MainDashboard = () => {
    // Stage 1: Fetch Data & Log (Safe Transition)
    React.useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                console.log("🚀 Starting Dashboard Data Fetch...");

                const [orders, visits, demos] = await Promise.allSettled([
                    API.getAllOrders(),
                    API.getFarmerVisitCount(),
                    API.getDemoStats()
                ]);

                console.log("📦 Orders Data:", orders.status === 'fulfilled' ? orders.value : orders.reason);
                console.log("🏃 Visits Data:", visits.status === 'fulfilled' ? visits.value : visits.reason);
                console.log("🧪 Demos Data:", demos.status === 'fulfilled' ? demos.value : demos.reason);

            } catch (error) {
                console.error("🔥 Dashboard Fetch Error:", error);
            }
        };

        fetchDashboardData();
    }, []);
    const revenueData=[]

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

            {/* Stat Cards Grid - Unified Operational Pulse */}
            <div className="space-y-6">
                {DASHBOARD_STATS.map((row, idx) => (
                    <MetricsGrid key={idx} stats={row} cols={4} />
                ))}
            </div>

            {/* Graphs Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Line Graph (Revenue Trend) */}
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
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 12, fill: '#64748b' }}
                                    dy={10}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 12, fill: '#64748b' }}
                                    tickFormatter={(value) => `₹${value / 1000}k`}
                                />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                    formatter={(value) => [`₹${value.toLocaleString()}`, 'Revenue']}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="revenue"
                                    stroke="#10b981"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#colorRevenue)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* Pol (Bar) Graph (Visits vs Demos) */}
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
                            <BarChart data={DASHBOARD_VISIT_DATA}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 12, fill: '#64748b' }}
                                    dy={10}
                                />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                />
                                <Legend iconType="circle" />
                                <Bar dataKey="visits" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={20} />
                                <Bar dataKey="demos" fill="#fbbf24" radius={[4, 4, 0, 0]} barSize={20} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                <PieChartMetric
                    title="Order Status Distribution"
                    description="Breakdown of current fulfillment lifecycle"
                    data={DASHBOARD_ORDER_STATUS_DATA}
                    className="lg:col-span-2"
                />
            </div>
        </div>
    );
};

export default MainDashboard;
