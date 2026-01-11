import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Users, UserCheck, UserX, Clock, TrendingUp, ShoppingCart, IndianRupee, Eye,
    Plus, Download, Calendar, FlaskConical, BarChart3
} from 'lucide-react';
import MetricsGrid from '../../components/ui/MetricsGrid';
import PieChartMetric from '../../components/ui/PieChartMetric';
import QuickActionButton from '../../components/ui/QuickActionButton';
import { farmerAPI, orderAPI, visitAPI, demoAPI } from '../../services/api';

const ICON_MAP = {
    Users, UserCheck, UserX, Clock, TrendingUp, ShoppingCart, IndianRupee, Eye,
    Plus, Download, Calendar, FlaskConical
};

const FarmerDashboard = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(true);
    const [stats, setStats] = useState({
        totalFarmers: 0,
        activeFarmers: 0,
        inactiveFarmers: 0,
        totalOrders: 0,
        totalVisits: 0,
        totalDemos: 0,
        totalPurchases: 0
    });
    const [farmers, setFarmers] = useState([]);
    const [monthlyGrowth, setMonthlyGrowth] = useState([]);
    const [typeDistribution, setTypeDistribution] = useState([]);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        setIsLoading(true);
        try {
            const farmersRes = await farmerAPI.getAll();
            const farmersData = Array.isArray(farmersRes) ? farmersRes : farmersRes?.data || [];
            setFarmers(farmersData);

            const activeFarmers = farmersData.filter(f => f.status !== 'Block' && f.status !== 'Inactive').length;
            const inactiveFarmers = farmersData.filter(f => f.status === 'Block' || f.status === 'Inactive').length;

            const monthlyData = {};
            farmersData.forEach(f => {
                if (f.createdAt) {
                    const date = new Date(f.createdAt);
                    const monthKey = date.toLocaleString('default', { month: 'short' });
                    monthlyData[monthKey] = (monthlyData[monthKey] || 0) + 1;
                }
            });

            const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            const currentMonth = new Date().getMonth();
            const last6Months = [];
            for (let i = 5; i >= 0; i--) {
                const monthIndex = (currentMonth - i + 12) % 12;
                const monthName = months[monthIndex];
                last6Months.push({
                    month: monthName,
                    value: monthlyData[monthName] || 0
                });
            }
            setMonthlyGrowth(last6Months);

            const stateCount = {};
            farmersData.forEach(f => {
                const state = f.address?.state || 'Unknown';
                stateCount[state] = (stateCount[state] || 0) + 1;
            });

            const colors = ['#6366f1', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];
            const distribution = Object.entries(stateCount)
                .slice(0, 6)
                .map(([name, value], index) => ({
                    name,
                    value,
                    color: colors[index % colors.length]
                }));
            setTypeDistribution(distribution);

            let totalOrders = 0;
            let totalPurchases = 0;
            try {
                const ordersRes = await orderAPI.getAll();
                const ordersData = Array.isArray(ordersRes) ? ordersRes : ordersRes?.response || ordersRes?.data || [];
                totalOrders = ordersData.length;
                totalPurchases = ordersData.reduce((sum, o) => sum + (o.totalPrice || o.totalAmount || 0), 0);
            } catch (e) {
                console.warn("Could not fetch orders:", e);
            }

            let totalVisits = 0;
            try {
                const visitsRes = await visitAPI.getAll();
                const visitsData = Array.isArray(visitsRes) ? visitsRes : visitsRes?.data || [];
                totalVisits = visitsData.length;
            } catch (e) {
                console.warn("Could not fetch visits:", e);
            }

            let totalDemos = 0;
            try {
                const demosRes = await demoAPI.getAll();
                const demosData = Array.isArray(demosRes) ? demosRes : demosRes?.data || [];
                totalDemos = demosData.length;
            } catch (e) {
                console.warn("Could not fetch demos:", e);
            }

            setStats({
                totalFarmers: farmersData.length,
                activeFarmers,
                inactiveFarmers,
                totalOrders,
                totalVisits,
                totalDemos,
                totalPurchases
            });

            console.log("✅ Dashboard data loaded");
        } catch (error) {
            console.error("❌ Failed to fetch dashboard data:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const calculateTrend = (current, previous) => {
        if (!previous || previous === 0) return current > 0 ? '+100%' : '0%';
        const change = ((current - previous) / previous) * 100;
        return `${change >= 0 ? '+' : ''}${change.toFixed(0)}%`;
    };

    const previousMonthFarmers = monthlyGrowth.length > 1 ? monthlyGrowth[monthlyGrowth.length - 2].value : 0;
    const currentMonthFarmers = monthlyGrowth.length > 0 ? monthlyGrowth[monthlyGrowth.length - 1].value : 0;
    const farmerTrend = calculateTrend(currentMonthFarmers, previousMonthFarmers);

    const dashboardStats = [
        [
            { label: 'Total Farmers', value: stats.totalFarmers.toString(), icon: Users, trend: farmerTrend, trendUp: currentMonthFarmers >= previousMonthFarmers, color: 'text-primary', bg: 'bg-primary/10' },
            { label: 'Active Farmers', value: stats.activeFarmers.toString(), icon: UserCheck, trend: '', trendUp: true, color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Inactive', value: stats.inactiveFarmers.toString(), icon: UserX, trend: '', color: 'text-rose-600', bg: 'bg-rose-50' },
            { label: 'This Month', value: currentMonthFarmers.toString(), icon: Calendar, trend: '', color: 'text-blue-600', bg: 'bg-blue-50' }
        ],
        [
            { label: 'Total Orders', value: stats.totalOrders.toString(), icon: ShoppingCart, trend: '', color: 'text-violet-600', bg: 'bg-violet-50' },
            { label: 'Total Purchases', value: `₹${stats.totalPurchases.toLocaleString()}`, icon: IndianRupee, trend: '', color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Total Visits', value: stats.totalVisits.toString(), icon: Eye, trend: '', color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Total Demos', value: stats.totalDemos.toString(), icon: FlaskConical, trend: '', color: 'text-cyan-600', bg: 'bg-cyan-50' }
        ]
    ];

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                <span className="ml-3">Loading dashboard...</span>
            </div>
        );
    }

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8 pb-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">Farmer Report</h1>
                    <p className="text-muted-foreground text-lg">Complete overview of your farmer network and activities.</p>
                </div>
                <div className="flex flex-wrap gap-3">
                    <QuickActionButton
                        icon={Plus}
                        label="Add Farmer"
                        variant="primary"
                        onClick={() => navigate('/farmer/list', { state: { openAddModal: true } })}
                    />
                    <QuickActionButton
                        icon={Download}
                        label="Export Data"
                    />
                    <QuickActionButton
                        icon={Eye}
                        label="View All"
                        onClick={() => navigate('/farmer/list')}
                    />
                </div>
            </div>

            <div className="space-y-6">
                {dashboardStats.map((row, idx) => (
                    <MetricsGrid key={idx} stats={row} cols={4} />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
                                <BarChart3 size={20} className="text-primary" />
                                Monthly Farmer Growth
                            </h2>
                            <p className="text-sm text-muted-foreground">New farmer registrations per month</p>
                        </div>
                        <select className="bg-background border border-border rounded-lg px-3 py-1.5 text-sm font-medium">
                            <option>Last 6 Months</option>
                            <option>Last Year</option>
                        </select>
                    </div>

                    <div className="flex items-end justify-between gap-2 h-48 px-4">
                        {monthlyGrowth.map((item, idx) => {
                            const maxValue = Math.max(...monthlyGrowth.map(m => m.value), 1);
                            const height = (item.value / maxValue) * 180;
                            return (
                                <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                                    <div className="relative w-full flex justify-center">
                                        <div
                                            className="w-full max-w-[40px] bg-primary/20 rounded-t-lg transition-all hover:bg-primary/30 relative group"
                                            style={{ height: `${Math.max(height, 10)}px` }}
                                        >
                                            <div
                                                className="absolute bottom-0 left-0 right-0 bg-primary rounded-t-lg transition-all"
                                                style={{ height: `${Math.max(height, 10)}px` }}
                                            />
                                            <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-foreground text-background px-2 py-1 rounded text-xs font-bold whitespace-nowrap">
                                                {item.value} farmers
                                            </div>
                                        </div>
                                    </div>
                                    <span className="text-xs font-bold text-muted-foreground">{item.month}</span>
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-6 p-4 bg-emerald-50 rounded-xl border border-emerald-100 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                            <TrendingUp size={20} className="text-emerald-600" />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-emerald-800">Growth trajectory looking strong!</p>
                            <p className="text-xs text-emerald-600">
                                Total {stats.totalFarmers} farmers registered. {monthlyGrowth.length > 0 ? monthlyGrowth[monthlyGrowth.length - 1].value : 0} new this month.
                            </p>
                        </div>
                    </div>
                </div>

                <PieChartMetric
                    title="State Distribution"
                    description="Farmers by state"
                    data={typeDistribution.length > 0 ? typeDistribution : [{ name: 'No Data', value: 1, color: '#ccc' }]}
                    className="lg:col-span-1"
                />
            </div>
        </div>
    );
};

export default FarmerDashboard;