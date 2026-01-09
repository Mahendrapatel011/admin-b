import React from 'react';
import { Plus, Trash2, Info } from 'lucide-react';

const RuleSlabTable = ({ activeRules, activeCatData, updateRule, removeRule, addRule }) => {
    return (
        <div className="space-y-4">
            <div className="bg-muted/10 border border-border rounded-xl overflow-hidden shadow-sm">
                <table className="w-full text-left text-sm">
                    <thead>
                        <tr className="bg-muted/30 text-[10px] uppercase font-black tracking-widest text-muted-foreground border-b border-border">
                            <th className="px-5 py-4">From Points ({activeCatData.label})</th>
                            <th className="px-5 py-4">To Points ({activeCatData.label})</th>
                            <th className="px-5 py-4">{activeCatData.id === 'Salary' ? 'Base Salary' : 'Payout Value'}</th>
                            <th className="px-5 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {activeRules.map((rule, idx) => (
                            <tr key={idx} className="group hover:bg-muted/5 transition-colors">
                                <td className="px-5 py-4">
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="number"
                                            value={rule.from}
                                            onChange={(e) => updateRule(idx, 'from', e.target.value)}
                                            className="w-full bg-background border border-border rounded-lg px-3 py-1.5 font-bold focus:ring-2 focus:ring-primary/20 transition-all"
                                        />
                                    </div>
                                </td>
                                <td className="px-5 py-4">
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="number"
                                            value={rule.to}
                                            onChange={(e) => updateRule(idx, 'to', e.target.value)}
                                            className="w-full bg-background border border-border rounded-lg px-3 py-1.5 font-bold focus:ring-2 focus:ring-primary/20 transition-all"
                                            placeholder="Max"
                                        />
                                    </div>
                                </td>
                                <td className="px-5 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="relative flex-1">
                                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-black text-xs">₹</span>
                                            <input
                                                type="number"
                                                value={rule.value}
                                                onChange={(e) => updateRule(idx, 'value', e.target.value)}
                                                className="w-full bg-background border border-border rounded-lg pl-7 pr-3 py-1.5 font-black text-primary focus:ring-2 focus:ring-primary/20 transition-all"
                                            />
                                        </div>
                                        <span className="text-[10px] font-black text-muted-foreground uppercase tracking-tighter">Per {activeCatData.unit}</span>
                                    </div>
                                </td>
                                <td className="px-5 py-4 text-right">
                                    <button
                                        onClick={() => removeRule(idx)}
                                        disabled={activeRules.length === 1}
                                        className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg transition-all opacity-0 group-hover:opacity-100 disabled:opacity-0"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="flex items-center justify-between gap-4 pt-2">
                <div className="flex items-center gap-2 text-primary/60 bg-primary/5 px-3 py-1.5 rounded-lg border border-primary/10">
                    <Info size={14} />
                    <span className="text-[10px] font-black uppercase tracking-wider">Formula: Total Achievement × Value per {activeCatData.unit}</span>
                </div>
                <button
                    onClick={addRule}
                    className="flex items-center gap-2 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground px-4 py-2 rounded-xl text-xs font-black transition-all border border-primary/20 shadow-sm"
                >
                    <Plus size={16} />
                    Add Slab Range
                </button>
            </div>
        </div>
    );
};

export default RuleSlabTable;
