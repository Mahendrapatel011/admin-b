import React from 'react';
import { Target, TrendingUp, Users, Presentation } from 'lucide-react';

import Input from '../../../components/ui/Input';

const GlobalTargetInputs = ({ targets, onChange, role }) => {
    return (
        <div className="animate-in fade-in slide-in-from-top-4 duration-500 mt-6 pt-6 border-t border-border border-dashed">
            <div className="flex items-center gap-2 mb-4">
                <Target size={18} className="text-primary" />
                <h3 className="text-sm font-black text-foreground uppercase tracking-wider">
                    Global Monthly Targets for {role}s
                </h3>
            </div>

            <div className="bg-primary/5 border border-primary/10 rounded-2xl p-5">
                <p className="text-xs text-muted-foreground mb-4 font-medium">
                    These targets will be automatically assigned to all {role}s.
                    Individual employee targets can still be overridden in their specific dashboards.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1">
                        <Input
                            label="Sales Target (₹)"
                            placeholder="e.g. 500000"
                            type="number"
                            icon={TrendingUp}
                            value={targets.sales}
                            onChange={(e) => onChange('sales', e.target.value)}
                            className="bg-white"
                        />
                        {targets.sales && (
                            <p className="text-[10px] font-bold text-primary flex items-center gap-1.5 animate-in fade-in slide-in-from-top-1 px-1">
                                <TrendingUp size={10} />
                                1 Point Value = ₹{Math.floor(targets.sales / 100).toLocaleString()}
                                <span className="text-muted-foreground font-normal opacity-70">(Sales Target / 100)</span>
                            </p>
                        )}
                    </div>
                    <Input
                        label="Visit Target (Count)"
                        placeholder="e.g. 150"
                        type="number"
                        icon={Users}
                        value={targets.visits}
                        onChange={(e) => onChange('visits', e.target.value)}
                        className="bg-white"
                    />
                    <Input
                        label="Demo Target (Count)"
                        placeholder="e.g. 20"
                        type="number"
                        icon={Presentation}
                        value={targets.demos}
                        onChange={(e) => onChange('demos', e.target.value)}
                        className="bg-white"
                    />
                </div>
            </div>
        </div>
    );
};

export default GlobalTargetInputs;
