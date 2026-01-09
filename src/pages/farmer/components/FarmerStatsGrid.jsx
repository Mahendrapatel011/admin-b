import React from 'react';
import {
    IndianRupee, ShoppingCart, Eye, FlaskConical,
    Layers, Wallet, Wheat, Calendar, Plus, ArrowRightLeft, Activity, AlertCircle
} from 'lucide-react';
import { cn } from '../../../lib/utils';
import AccountStatusCard from '../../../components/shared/AccountStatusCard';

// eslint-disable-next-line no-unused-vars
const ProfileCard = ({ icon: Icon, label, value, subValue, color, bg, onClick, children }) => {
    return (
        <div
            onClick={onClick}
            className={cn(
                "bg-card border border-border p-4 rounded-xl flex items-center justify-between shadow-sm hover:shadow-md hover:border-primary/30 transition-all relative",
                onClick && "cursor-pointer active:scale-95 group"
            )}
        >
            <div className="flex items-center gap-4 min-w-0">
                <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center shrink-0 transition-transform group-hover:scale-110", bg, color)}>
                    <Icon size={24} />
                </div>
                <div className="min-w-0">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{label}</p>
                    <p className="text-lg font-bold text-foreground truncate">{value}</p>
                    {subValue && <p className="text-[10px] text-muted-foreground truncate">{subValue}</p>}
                </div>
            </div>
            {children}
        </div>
    );
};

const FarmerStatsGrid = ({ farmer, onAction }) => {
    return (
        <div className="space-y-4">
            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <ProfileCard
                    label="Lifetime Value"
                    value={farmer.stats.lifetimeValue}
                    subValue={`Avg. ₹${farmer.stats.orders > 0 ? Math.round(84500 / farmer.stats.orders).toLocaleString() : '0'} / order`}
                    icon={IndianRupee}
                    color="text-primary"
                    bg="bg-primary/10"
                />

                <ProfileCard
                    label="Member Since"
                    value={farmer.joined}
                    subValue="Active for 2+ months"
                    icon={Calendar}
                    color="text-rose-600"
                    bg="bg-rose-50"
                    onClick={() => onAction('transferHistory')}
                >
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onAction('transfer');
                        }}
                        className="absolute top-2 right-2 p-1.5 bg-rose-100 text-rose-600 rounded-lg hover:bg-rose-600 hover:text-white transition-all shadow-sm group/btn"
                        title="Transfer Farmer"
                    >
                        <ArrowRightLeft size={14} />
                    </button>
                </ProfileCard>

                <AccountStatusCard
                    status={farmer.status || 'Active'}
                    onToggle={() => onAction('toggleStatus')}
                />
            </div>
        </div>
    );
};

export default FarmerStatsGrid;
