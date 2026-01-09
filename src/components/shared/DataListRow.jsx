import React from 'react';
import { cn } from '../../lib/utils';

const DataListRow = ({
    icon: Icon,
    iconColor = "text-primary",
    iconBg = "bg-primary/10",
    title,
    subtitle,
    meta,
    children,
    className,
    onClick
}) => {
    return (
        <div
            onClick={onClick}
            className={cn(
                "p-4 hover:bg-muted/10 transition-colors flex items-center justify-between",
                onClick && "cursor-pointer",
                className
            )}
        >
            <div className="flex items-center gap-4">
                <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center shrink-0", iconBg)}>
                    <Icon size={20} className={iconColor} />
                </div>
                <div>
                    <p className="font-bold text-foreground">{title}</p>
                    <div className="text-xs text-muted-foreground">{subtitle}</div>
                </div>
            </div>

            {children && (
                <div className="flex-1 px-4">
                    {children}
                </div>
            )}

            <div className="text-right">
                {meta}
            </div>
        </div>
    );
};

export default DataListRow;
