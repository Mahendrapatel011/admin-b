import React from 'react';
import { Activity } from 'lucide-react';
import { cn } from '../../lib/utils';
import Switch from '../ui/Switch';

/**
 * AccountStatusCard - Reusable component for displaying and toggling account status
 * 
 * @component
 * @param {Object} props
 * @param {string} props.status - Current status ('Active' or others)
 * @param {Function} props.onToggle - Callback function when toggle is clicked
 * @param {string} [props.className] - Optional custom classes
 */
const AccountStatusCard = ({ status, onToggle, className }) => {
    const isActive = status === 'Active';

    return (
        <div className={cn(
            "bg-card border border-border p-4 rounded-xl flex items-center justify-between shadow-sm hover:shadow-md hover:border-primary/30 transition-all relative",
            className
        )}>
            <div className="flex items-center gap-4 min-w-0">
                <div className={cn(
                    "w-12 h-12 rounded-lg flex items-center justify-center shrink-0 transition-transform group-hover:scale-110",
                    isActive ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
                )}>
                    <Activity size={24} />
                </div>
                <div className="min-w-0">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Account Status</p>
                    <p className="text-lg font-bold text-foreground truncate">{isActive ? 'Active' : 'Inactive'}</p>
                    <p className="text-[10px] text-muted-foreground truncate">Toggle to update</p>
                </div>
            </div>

            <div className="absolute top-3 right-3" onClick={(e) => e.stopPropagation()}>
                <Switch
                    checked={isActive}
                    onCheckedChange={onToggle}
                />
            </div>
        </div>
    );
};

export default AccountStatusCard;
