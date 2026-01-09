import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Plus, Filter, AlertTriangle, ShieldAlert, FileText } from 'lucide-react';

// Components
import PageHeader from '../../components/ui/PageHeader';
import MetricsGrid from '../../components/ui/MetricsGrid';
import PieChartMetric from '../../components/ui/PieChartMetric';
import InventoryGrowthChart from './components/InventoryGrowthChart';

// Mock Data
import { PRODUCT_MASTER_DATA, MOCK_PRODUCTS } from './mockData';

/**
 * ProductDashboard - Portfolio oversight and analytics
 * Orchestrates high-level metrics and growth visualizations.
 * 
 * @component
 */
const ProductDashboard = () => {
    const navigate = useNavigate();

    // Calculate dynamic stats from mock data
    const totalProducts = MOCK_PRODUCTS.length;
    const outOfStock = MOCK_PRODUCTS.filter(p => p.stock === 0).length;
    const lowStock = MOCK_PRODUCTS.filter(p => p.stock > 0 && p.stock < 100).length;

    const handleStatClick = (filter) => {
        navigate('/product/list', { state: { filter } });
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8 pb-8">
            <PageHeader
                title="Product Portfolio"
                description="Consolidated oversight of your entire catalog performance and health."
                actions={[
                    { icon: Plus, label: "Add Product", variant: "primary", onClick: () => navigate('/product/list') },
                    { icon: Filter, label: "Inventory Audit", variant: "outline" }
                ]}
            />

            <MetricsGrid
                stats={[
                    { label: "Total Products", value: totalProducts.toString(), icon: Package, trend: "up", trendValue: "+12%", color: "text-blue-600", bg: "bg-blue-50" },
                    { label: "Out of Stock", value: outOfStock.toString(), icon: AlertTriangle, color: "text-rose-600", bg: "bg-rose-50" },
                    { label: "Low Stock Alerts", value: lowStock.toString(), icon: ShieldAlert, color: "text-amber-600", bg: "bg-amber-50", filter: 'out-of-stock' },
                    { label: "Active Schemas", value: "24", icon: FileText, color: "text-purple-600", bg: "bg-purple-50", onClick: () => navigate('/product/schemas') }
                ]}
                onStatClick={handleStatClick}
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <InventoryGrowthChart data={PRODUCT_MASTER_DATA.monthlySales} />
                <PieChartMetric
                    title="Category Distribution"
                    description="Portfolio split by product categories"
                    data={PRODUCT_MASTER_DATA.topCategories.map(c => ({
                        name: c.name,
                        count: c.count,
                        percentage: c.percentage,
                        color: c.color.replace('text-', 'bg-').split(' ')[0] // Convert text color to bg color
                    }))}
                    className="lg:col-span-1"
                />
            </div>
        </div>
    );
};

export default ProductDashboard;
