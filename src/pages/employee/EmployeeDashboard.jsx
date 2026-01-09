import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Download, Eye } from 'lucide-react';

// Components
import QuickActionButton from '../../components/ui/QuickActionButton';
import MetricsGrid from '../../components/ui/MetricsGrid';
import PieChartMetric from '../../components/ui/PieChartMetric';
import HiringGrowthChart from './components/HiringGrowthChart';
import TopPerformersList from './components/TopPerformersList';
import RecentJoinersList from './components/RecentJoinersList';
import { Users, UserCheck, Calendar as CalendarIcon, UserX, Clock, MapPin, UserPlus, FlaskConical, Award } from 'lucide-react';

// Mock Data
import {
    ATTENDANCE_SUMMARY,
    HIRING_GROWTH_DATA,
    TOP_PERFORMERS,
    RECENT_EMPLOYEES
} from './mockData';

/**
 * EmployeeDashboard - Overview for employee management and performance
 * Orchestrates specialized widgets for workforce tracking.
 * 
 * @component
 * @returns {JSX.Element} EmployeeDashboard page component
 */
const EmployeeDashboard = () => {
    const navigate = useNavigate();

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8 pb-8">
            {/* Page Header & Primary Actions */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black tracking-tighter text-foreground uppercase italic border-l-8 border-primary pl-4">Workforce Command</h1>
                    <p className="text-muted-foreground text-base font-bold uppercase tracking-widest opacity-70">Strategic performance & personnel analytics.</p>
                </div>
                <div className="flex flex-wrap gap-3">
                    <QuickActionButton
                        icon={Plus}
                        label="Register Staff"
                        variant="primary"
                        onClick={() => navigate('/sales-officer')}
                    />
                    <QuickActionButton
                        icon={Download}
                        label="Export Payroll"
                    />
                    <QuickActionButton
                        icon={Eye}
                        label="Live Attendance"
                        onClick={() => navigate('/work/attendance')}
                    />
                </div>
            </div>

            {/* High-Level Metrics Summary */}
            <div className="space-y-8">
                <MetricsGrid
                    stats={[
                        { label: "Total Employees", value: "48", icon: Users, trend: "up", trendValue: "+4 this month", color: "text-blue-600", bg: "bg-blue-50" },
                        { label: "Present Today", value: "42", icon: UserCheck, trend: "up", trendValue: "88% Attendance", color: "text-emerald-600", bg: "bg-emerald-50" },
                        { label: "Paid Leave", value: "2", icon: CalendarIcon, trend: "neutral", trendValue: "Approved", color: "text-amber-600", bg: "bg-amber-50" },
                        { label: "Absent", value: "2", icon: UserX, trend: "down", trendValue: "-1 vs yesterday", color: "text-rose-600", bg: "bg-rose-50" },
                        { label: "On Leave", value: "2", icon: Clock, trend: "neutral", trendValue: "Unpaid", color: "text-slate-600", bg: "bg-slate-50" }
                    ]}
                    cols={5}
                />

                <MetricsGrid
                    stats={[
                        { label: "Today Visits", value: "84", icon: MapPin, trend: "up", trendValue: "+12% vs avg", color: "text-cyan-600", bg: "bg-cyan-50" },
                        { label: "New Farmers Added", value: "12", icon: UserPlus, trend: "up", trendValue: "+15% Growth", color: "text-orange-600", bg: "bg-orange-50" },
                        { label: "Product Demos", value: "8", icon: FlaskConical, trend: "up", trendValue: "+20%", color: "text-indigo-600", bg: "bg-indigo-50" },
                        { label: "Incentives Paid", value: "₹1.2L", icon: Award, trend: "up", trendValue: "+8%", color: "text-pink-600", bg: "bg-pink-50" }
                    ]}
                    cols={4}
                />
            </div>

            {/* Visual Analytics Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Growth Vectors */}
                <HiringGrowthChart data={HIRING_GROWTH_DATA} />

                {/* Status Breakdown */}
                <PieChartMetric
                    title="Attendance Today"
                    description="Daily workforce presence"
                    data={ATTENDANCE_SUMMARY.map(item => ({
                        name: item.label,
                        count: item.count,
                        percentage: item.percentage,
                        color: item.color.replace('bg-', '')
                    }))}
                    className="lg:col-span-1"
                />
            </div>

            {/* Operational Lists Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Leaderboard Card */}
                <TopPerformersList performers={TOP_PERFORMERS} />

                {/* New Talent Feed */}
                <RecentJoinersList joiners={RECENT_EMPLOYEES} />
            </div>
        </div>
    );
};

export default EmployeeDashboard;
