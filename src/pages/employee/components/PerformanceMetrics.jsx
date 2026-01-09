import React from 'react';
import { Award, MapPin, Zap } from 'lucide-react';
import MetricsGrid from '../../../components/ui/MetricsGrid';

const PerformanceMetrics = ({ stats, onMetricClick }) => {
    return (
        <MetricsGrid
            stats={[
                {
                    label: "Sales Target",
                    value: `${stats.salesTotal} / ${stats.salesActual}`,
                    icon: Award,
                    trend: parseInt(stats.salesTarget) < 35 ? 'down' : 'up',
                    trendValue: `${parseInt(stats.salesTarget)} Points achieved`,
                    color: parseInt(stats.salesTarget) < 35 ? "text-rose-600" : "text-emerald-600",
                    bg: parseInt(stats.salesTarget) < 35 ? "bg-rose-50" : "bg-emerald-50",
                    onClick: () => onMetricClick('sales'),
                    className: "cursor-pointer"
                },
                {
                    label: "Visit Target",
                    value: `${stats.visitTotal} / ${stats.visitActual}`,
                    icon: MapPin,
                    trend: "up",
                    trendValue: `${parseInt(stats.visitTarget)} Points achieved`,
                    color: "text-blue-600",
                    bg: "bg-blue-50",
                    onClick: () => onMetricClick('visit'),
                    className: "cursor-pointer"
                },
                {
                    label: "Demo Target",
                    value: `${stats.demoTotal} / ${stats.demoActual}`,
                    icon: Zap,
                    trend: "up",
                    trendValue: `${parseInt(stats.demoTarget)} Points achieved`,
                    color: "text-primary",
                    bg: "bg-primary/10",
                    onClick: () => onMetricClick('demo'),
                    className: "cursor-pointer"
                }
            ]}
            cols={3}
        />
    );
};

export default PerformanceMetrics;
