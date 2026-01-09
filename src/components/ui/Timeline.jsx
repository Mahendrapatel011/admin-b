import React from 'react';
import { Clock } from 'lucide-react';
import { cn } from '../../lib/utils';

/**
 * Timeline - Universal component for linear event journeys
 * 
 * @component
 * @param {Object} props
 * @param {Array<Object>} props.events - Array of event objects
 * @param {string} props.events[].event - Main event label
 * @param {string} props.events[].date - Timestamp or date string
 * @param {string} [props.events[].remark] - Optional details/description
 * @param {string} [props.events[].color] - Color theme (primary, rose, emerald, amber, violet)
 * @param {React.ReactNode} [props.events[].icon] - Optional custom icon
 * @param {string} [props.className] - Container styles
 */
const Timeline = ({ events, className }) => {
    if (!events?.length) return null;

    return (
        <div className={cn("relative space-y-6 before:absolute before:inset-0 before:ml-2 before:h-full before:w-0.5 before:bg-border/60", className)}>
            {events.map((item, idx) => {
                const colorClass = item.color || 'primary';
                return (
                    <div key={idx} className="relative pl-8 animate-in fade-in slide-in-from-left-2 duration-300" style={{ transitionDelay: `${idx * 50}ms` }}>
                        {/* Status Node */}
                        <div className={cn(
                            "absolute left-0 top-1.5 w-4 h-4 rounded-full bg-background border-2 ring-4 shadow-sm z-10",
                            colorClass === 'primary' && "border-primary ring-primary/5",
                            colorClass === 'rose' && "border-rose-500 ring-rose-50",
                            colorClass === 'emerald' && "border-emerald-500 ring-emerald-50",
                            colorClass === 'amber' && "border-amber-500 ring-amber-50",
                            colorClass === 'violet' && "border-violet-500 ring-violet-50"
                        )}>
                            {item.icon && (
                                <div className="absolute inset-0 flex items-center justify-center scale-[0.6]">
                                    {item.icon}
                                </div>
                            )}
                        </div>

                        {/* Content */}
                        <div className="flex flex-col gap-1">
                            <div className="flex items-center justify-between">
                                <span className={cn(
                                    "text-sm font-bold",
                                    colorClass === 'rose' && "text-rose-600",
                                    colorClass === 'emerald' && "text-emerald-600",
                                    colorClass === 'amber' && "text-amber-600",
                                    colorClass === 'violet' && "text-violet-600",
                                    colorClass === 'primary' && "text-foreground"
                                )}>
                                    {item.event}
                                </span>
                                <span className="text-[10px] text-muted-foreground whitespace-nowrap font-medium">{item.date}</span>
                            </div>
                            {item.remark && (
                                <p className="text-xs text-muted-foreground italic leading-relaxed font-medium">{item.remark}</p>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default Timeline;
