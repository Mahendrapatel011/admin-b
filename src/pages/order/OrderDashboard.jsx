import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, Filter, Plus } from 'lucide-react';

// Components
import PageHeader from '../../components/ui/PageHeader';
import ActionButton from '../../components/ui/ActionButton';
import DatePickerRange from '../../components/ui/DatePickerRange';
import MetricsGrid from '../../components/ui/MetricsGrid';
import PieChartMetric from '../../components/ui/PieChartMetric';
import OrderGrowthChart from './components/OrderGrowthChart';

// Mock Data
import { ORDER_DASHBOARD_STATS, ORDER_GROWTH_DATA, ORDER_SOURCE_MIX } from './orderMockData';

/**
 * OrderDashboard - Central analytics for order processing
 * Orchestrates sub-components for order trends, revenue, and distribution.
 * 
 * @component
 * @returns {JSX.Element} OrderDashboard page component
 */
const OrderDashboard = () => {
    const navigate = useNavigate();
    const [dateFilter, setDateFilter] = useState('All Time');
    const [customStartDate, setCustomStartDate] = useState('');
    const [customEndDate, setCustomEndDate] = useState('');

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

            {/* Global Order Controls */}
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

            {/* Core Performance Metrics */}
            <MetricsGrid stats={ORDER_DASHBOARD_STATS} cols={5} />

            {/* Detailed Analytics Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <OrderGrowthChart data={ORDER_GROWTH_DATA} />
                <PieChartMetric
                    title="Order Source Mix"
                    description="Distribution by order channel"
                    data={ORDER_SOURCE_MIX}
                    className="lg:col-span-1"
                />
            </div>
        </div>
    );
};

export default OrderDashboard;
