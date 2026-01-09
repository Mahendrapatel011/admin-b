import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Users, UserCheck, UserX, Clock, TrendingUp, ShoppingCart, IndianRupee, Eye,
    Plus, Download, Calendar, FlaskConical, BarChart3
} from 'lucide-react';
import MetricsGrid from '../../components/ui/MetricsGrid';
import PieChartMetric from '../../components/ui/PieChartMetric';
import QuickActionButton from '../../components/ui/QuickActionButton';

import {
    FARMER_TYPE_DISTRIBUTION,
    FARMER_MONTHLY_GROWTH,
    FARMER_DASHBOARD_STATS
} from './farmerMockData';

// Map icon strings to components for MetricsGrid
const ICON_MAP = {
    Users, UserCheck, UserX, Clock, TrendingUp, ShoppingCart, IndianRupee, Eye,
    Plus, Download, Calendar, FlaskConical
};


/**
 * FarmerDashboard - High-level analytics for farmer management
 * 
 * Visualization:
 * - Stats cards for total, active, and blocked farmers
 * - Order and purchase summary (mock data integration)
 * - Monthly growth chart
 * - Farmer type distribution pie chart
 * 
 * @component
 * @returns {JSX.Element} FarmerDashboard page component
 */
const FarmerDashboard = () => {
    const navigate = useNavigate();

    const statsWithIcons = FARMER_DASHBOARD_STATS.map(row =>
        row.map(stat => ({
            ...stat,
            icon: ICON_MAP[stat.icon] || stat.icon
        }))
    );

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8 pb-8">
            {/* Header with Quick Actions */}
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
                        onClick={() => navigate('/farmer/list')}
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

            {/* Main Stats Rows */}
            <div className="space-y-6">
                {statsWithIcons.map((row, idx) => (
                    <MetricsGrid key={idx} stats={row} cols={4} />
                ))}
            </div>

            {/* Charts & Distribution Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Monthly Growth Chart */}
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

                    {/* Simple Bar Chart */}
                    <div className="flex items-end justify-between gap-2 h-48 px-4">
                        {FARMER_MONTHLY_GROWTH.map((item, idx) => (
                            <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                                <div className="relative w-full flex justify-center">
                                    <div
                                        className="w-full max-w-[40px] bg-primary/20 rounded-t-lg transition-all hover:bg-primary/30 relative group"
                                        style={{ height: `${(item.value / 160) * 180}px` }}
                                    >
                                        <div
                                            className="absolute bottom-0 left-0 right-0 bg-primary rounded-t-lg transition-all"
                                            style={{ height: `${(item.value / 160) * 180}px` }}
                                        />
                                        <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-foreground text-background px-2 py-1 rounded text-xs font-bold whitespace-nowrap">
                                            {item.value} farmers
                                        </div>
                                    </div>
                                </div>
                                <span className="text-xs font-bold text-muted-foreground">{item.month}</span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 p-4 bg-emerald-50 rounded-xl border border-emerald-100 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                            <TrendingUp size={20} className="text-emerald-600" />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-emerald-800">Growth trajectory looking strong!</p>
                            <p className="text-xs text-emerald-600">Farmer network expanded by 156 registrations in the last peak month.</p>
                        </div>
                    </div>
                </div>

                {/* Farmer Type Distribution */}
                <PieChartMetric
                    title="Type Distribution"
                    description="Portfolio split by farmer profile"
                    data={FARMER_TYPE_DISTRIBUTION}
                    className="lg:col-span-1"
                />
            </div>
        </div>
    );
};

export default FarmerDashboard;
