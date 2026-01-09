import React from 'react';
import { useNavigate } from 'react-router-dom';
import MetricsGrid from '../../../components/ui/MetricsGrid';
import PieChartMetric from '../../../components/ui/PieChartMetric';
import InventoryGrowthChart from './InventoryGrowthChart';

const ProductListAnalytics = ({ stats, monthlySales, categories, dashboardFilter }) => {
    const navigate = useNavigate();

    return (
        <div className="space-y-8">
            {/* Statistics Row */}
            <MetricsGrid
                stats={stats.map(stat => ({
                    ...stat,
                    isActive: dashboardFilter === stat.filter,
                }))}
                cols={5}
                onStatClick={(filter) => navigate('/product/list', { state: { filter } })}
            />

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <InventoryGrowthChart data={monthlySales} />
                <PieChartMetric
                    title="Category Split"
                    description="Inventory distribution by category"
                    data={categories.map(c => ({
                        name: c.name,
                        count: c.count,
                        percentage: c.percentage,
                        color: c.color.replace('text-', 'bg-').split(' ')[0]
                    }))}
                    className="lg:col-span-1"
                />
            </div>
        </div>
    );
};

export default ProductListAnalytics;
