import React from 'react';
import {
    Users, UserCheck, UserX, Clock,
    Calendar, FlaskConical, BarChart3, PieChart
} from 'lucide-react';
import { cn } from '../../../lib/utils';
import MetricsGrid from '../../../components/ui/MetricsGrid';
import PieChartMetric from '../../../components/ui/PieChartMetric';

const FarmerListAnalytics = ({
    totalFarmers,
    activeFarmers,
    inactiveFarmers,
    onStatusFilterChange,
    onVisitsClick,
    onDemosClick,
    monthlyGrowth,
    typeDistribution
}) => {
    const currentMonthValue = monthlyGrowth && monthlyGrowth.length > 0 ? monthlyGrowth[monthlyGrowth.length - 1].value : 0;
    const previousMonthValue = monthlyGrowth && monthlyGrowth.length > 1 ? monthlyGrowth[monthlyGrowth.length - 2].value : 0;
    const monthlyTrend = previousMonthValue > 0 ? `${((currentMonthValue - previousMonthValue) / previousMonthValue * 100).toFixed(0)}%` : '0%';

    return (
        <div className="space-y-8">
            {/* Main Stats - Single Row */}
            <MetricsGrid
                stats={[
                    { label: "Total Farmers", value: totalFarmers.toString(), icon: Users, trend: "up", trendValue: monthlyTrend, color: "text-blue-600", bg: "bg-blue-50", filter: 'All' },
                    { label: "Active Farmers", value: activeFarmers.toString(), icon: UserCheck, trend: "up", trendValue: "", color: "text-emerald-600", bg: "bg-emerald-50", filter: 'Active' },
                    { label: "Blocked Farmers", value: inactiveFarmers.toString(), icon: UserX, trend: "down", trendValue: "", color: "text-rose-600", bg: "bg-rose-50", filter: 'Blocked' },
                    { label: "New (This Month)", value: currentMonthValue.toString(), icon: Clock, trend: "up", trendValue: "", color: "text-amber-600", bg: "bg-amber-50", filter: 'All' },
                    { label: "Visits Attended", value: "0", icon: Calendar, trend: "up", trendValue: "", color: "text-cyan-600", bg: "bg-cyan-50", onClick: onVisitsClick },
                    { label: "Demos Attended", value: "0", icon: FlaskConical, trend: "up", trendValue: "", color: "text-orange-600", bg: "bg-orange-50", onClick: onDemosClick }
                ]}
                onStatClick={onStatusFilterChange}
                cols={6}
            />

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Monthly Growth Chart */}
                <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
                                <BarChart3 size={20} className="text-primary" />
                                Monthly Farmer Growth
                            </h2>
                            <p className="text-sm text-muted-foreground">New farmer registrations per month</p>
                        </div>
                    </div>

                    <div className="flex items-end justify-between gap-2 h-42 px-4">
                        {monthlyGrowth && monthlyGrowth.length > 0 ? monthlyGrowth.map((item, idx) => {
                            const maxValue = Math.max(...monthlyGrowth.map(i => i.value), 1);
                            const height = (item.value / maxValue) * 160;
                            const isMax = item.value === maxValue;
                            return (
                                <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                                    <div className="relative w-full flex justify-center">
                                        <div
                                            className={cn(
                                                "w-full max-w-[20px] rounded-t-lg transition-all relative group",
                                                isMax ? "bg-orange-200 hover:bg-orange-300" : "bg-primary/20 hover:bg-primary/30"
                                            )}
                                            style={{ height: `${Math.max(height, 10)}px` }}
                                        >
                                            <div
                                                className={cn(
                                                    "absolute bottom-0 left-0 right-0 rounded-t-lg transition-all",
                                                    isMax ? "bg-orange-400" : "bg-primary"
                                                )}
                                                style={{ height: `${Math.max(height, 10)}px` }}
                                            />
                                            <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-foreground text-background px-2 py-1 rounded text-xs font-bold whitespace-nowrap">
                                                {item.value} farmers
                                            </div>
                                        </div>
                                    </div>
                                    <span className="text-xs font-bold text-muted-foreground -rotate-90 mt-2 block">{item.month}</span>
                                </div>
                            );
                        }) : (
                            <div className="w-full text-center text-muted-foreground py-8">No data available</div>
                        )}
                    </div>
                </div>

                {/* Farmer Type Distribution */}
                <PieChartMetric
                    title="Type Distribution"
                    description="Portfolio split by farmer profile"
                    data={typeDistribution && typeDistribution.length > 0 ? typeDistribution.map(item => ({
                        name: item.label,
                        value: item.count,
                        color: item.color.replace('text-', 'bg-').split(' ')[0] || '#6366f1'
                    })) : [{ name: 'No Data', value: 1, color: '#ccc' }]}
                    className="lg:col-span-1"
                />
            </div>
        </div>
    );
};

export default FarmerListAnalytics;
