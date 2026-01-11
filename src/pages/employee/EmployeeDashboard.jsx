import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Download, Eye, Users, UserCheck, Calendar as CalendarIcon, UserX, Clock, MapPin, UserPlus, FlaskConical, Award } from 'lucide-react';

import QuickActionButton from '../../components/ui/QuickActionButton';
import MetricsGrid from '../../components/ui/MetricsGrid';
import PieChartMetric from '../../components/ui/PieChartMetric';
import HiringGrowthChart from './components/HiringGrowthChart';
import TopPerformersList from './components/TopPerformersList';
import RecentJoinersList from './components/RecentJoinersList';
import { analyticsAPI } from '../../services/api';

const EmployeeDashboard = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(true);
    const [stats, setStats] = useState({
        totalEmployees: 0,
        activeEmployees: 0,
        todayVisits: 0,
        monthlyFarmers: 0,
        monthlyDemos: 0
    });
    const [topPerformers, setTopPerformers] = useState([]);
    const [recentJoiners, setRecentJoiners] = useState([]);
    const [hiringGrowth, setHiringGrowth] = useState([]);
    const [attendanceSummary, setAttendanceSummary] = useState([
        { label: 'Present', count: 0, percentage: 0, color: 'emerald-500' },
        { label: 'On Leave', count: 0, percentage: 0, color: 'amber-500' },
        { label: 'Absent', count: 0, percentage: 0, color: 'rose-500' }
    ]);

    useEffect(() => {
        loadDashboardData();
    }, []);

    const loadDashboardData = async () => {
        setIsLoading(true);
        try {
            const [statsRes, performersRes, joinersRes, growthRes] = await Promise.all([
                analyticsAPI.getEmployeeStats(),
                analyticsAPI.getTopPerformers(),
                analyticsAPI.getRecentJoiners(),
                analyticsAPI.getHiringGrowth()
            ]);

            if (statsRes.success) {
                setStats(statsRes.data);

                const total = statsRes.data.activeEmployees;
                const present = Math.floor(total * 0.88);
                const onLeave = Math.floor(total * 0.08);
                const absent = total - present - onLeave;

                setAttendanceSummary([
                    { label: 'Present', count: present, percentage: 88, color: 'emerald-500' },
                    { label: 'On Leave', count: onLeave, percentage: 8, color: 'amber-500' },
                    { label: 'Absent', count: absent, percentage: 4, color: 'rose-500' }
                ]);
            }

            if (performersRes.success) {
                setTopPerformers(performersRes.data);
            }

            if (joinersRes.success) {
                setRecentJoiners(joinersRes.data);
            }

            if (growthRes.success) {
                setHiringGrowth(growthRes.data);
            }
        } catch (error) {
            console.error("Failed to load dashboard data:", error);
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                    <p className="text-muted-foreground">Loading dashboard...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8 pb-8">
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

            <div className="space-y-8">
                <MetricsGrid
                    stats={[
                        {
                            label: "Total Employees",
                            value: stats.totalEmployees.toString(),
                            icon: Users,
                            trend: "up",
                            trendValue: `${stats.activeEmployees} active`,
                            color: "text-blue-600",
                            bg: "bg-blue-50"
                        },
                        {
                            label: "Present Today",
                            value: attendanceSummary[0].count.toString(),
                            icon: UserCheck,
                            trend: "up",
                            trendValue: `${attendanceSummary[0].percentage}% Attendance`,
                            color: "text-emerald-600",
                            bg: "bg-emerald-50"
                        },
                        {
                            label: "On Leave",
                            value: attendanceSummary[1].count.toString(),
                            icon: CalendarIcon,
                            trend: "neutral",
                            trendValue: "Approved",
                            color: "text-amber-600",
                            bg: "bg-amber-50"
                        },
                        {
                            label: "Absent",
                            value: attendanceSummary[2].count.toString(),
                            icon: UserX,
                            trend: "down",
                            trendValue: "Track daily",
                            color: "text-rose-600",
                            bg: "bg-rose-50"
                        },
                        {
                            label: "Active Staff",
                            value: stats.activeEmployees.toString(),
                            icon: Clock,
                            trend: "up",
                            trendValue: "Working",
                            color: "text-slate-600",
                            bg: "bg-slate-50"
                        }
                    ]}
                    cols={5}
                />

                <MetricsGrid
                    stats={[
                        {
                            label: "Today Visits",
                            value: stats.todayVisits.toString(),
                            icon: MapPin,
                            trend: "up",
                            trendValue: "Field activity",
                            color: "text-cyan-600",
                            bg: "bg-cyan-50"
                        },
                        {
                            label: "New Farmers (Month)",
                            value: stats.monthlyFarmers.toString(),
                            icon: UserPlus,
                            trend: "up",
                            trendValue: "Growth",
                            color: "text-orange-600",
                            bg: "bg-orange-50"
                        },
                        {
                            label: "Product Demos (Month)",
                            value: stats.monthlyDemos.toString(),
                            icon: FlaskConical,
                            trend: "up",
                            trendValue: "Engagement",
                            color: "text-indigo-600",
                            bg: "bg-indigo-50"
                        },
                        {
                            label: "Performance Score",
                            value: "92%",
                            icon: Award,
                            trend: "up",
                            trendValue: "Overall",
                            color: "text-pink-600",
                            bg: "bg-pink-50"
                        }
                    ]}
                    cols={4}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <HiringGrowthChart data={hiringGrowth.length > 0 ? hiringGrowth : [{ month: 'No Data', value: 0 }]} />

                <PieChartMetric
                    title="Attendance Today"
                    description="Daily workforce presence"
                    data={attendanceSummary.map(item => ({
                        name: item.label,
                        count: item.count,
                        percentage: item.percentage,
                        color: item.color
                    }))}
                    className="lg:col-span-1"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <TopPerformersList performers={topPerformers} />
                <RecentJoinersList joiners={recentJoiners} />
            </div>
        </div>
    );
};

export default EmployeeDashboard;
