import React from 'react';
import { PieChart as PieChartIcon } from 'lucide-react';
import Card from './Card';
import { cn } from '../../lib/utils';

/**
 * PieChartMetric - Reusable proportional distribution card
 * 
 * @component
 * @param {Object} props
 * @param {string} props.title - Card title
 * @param {string} [props.description] - Optional subtitle
 * @param {Array<Object>} props.data - Array of data points { name, count, percentage, color }
 * @param {React.ReactNode} [props.icon] - Optional header icon
 * @param {string} [props.className] - Card styles
 */
// eslint-disable-next-line no-unused-vars
const PieChartMetric = ({ title, description, data, icon: Icon = PieChartIcon, className }) => {
    if (!data?.length) return null;

    return (
        <Card className={cn("p-6", className)}>
            <div className="mb-6">
                <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
                    <Icon size={20} className="text-primary" />
                    {title}
                </h2>
                {description && <p className="text-xs text-muted-foreground mt-0.5 font-medium">{description}</p>}
            </div>

            <div className="space-y-5">
                {data.map((item, idx) => (
                    <div key={idx} className="group cursor-default">
                        <div className="flex justify-between items-end mb-1.5">
                            <span className="text-xs font-black uppercase tracking-wider text-muted-foreground/80 group-hover:text-foreground transition-colors">
                                {item.name}
                            </span>
                            <div className="flex items-baseline gap-1.5">
                                <span className="text-sm font-black text-foreground">{item.count}</span>
                                <span className="text-[10px] font-bold text-muted-foreground">({item.percentage}%)</span>
                            </div>
                        </div>
                        <div className="h-2 w-full bg-muted/50 rounded-full overflow-hidden border border-border/10 shadow-inner">
                            <div
                                className={cn("h-full rounded-full transition-all duration-1000 ease-out", item.color)}
                                style={{
                                    width: `${item.percentage}%`,
                                    transitionDelay: `${idx * 100}ms`
                                }}
                            />
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8 pt-5 border-t border-border/40 flex justify-between items-center text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                <span>Total Calculated</span>
                <span className="text-foreground">{data.reduce((acc, curr) => acc + curr.count, 0)} Items</span>
            </div>
        </Card>
    );
};

export default PieChartMetric;
