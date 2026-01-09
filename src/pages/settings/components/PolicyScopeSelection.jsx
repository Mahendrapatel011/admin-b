import React from 'react';
import { AlertTriangle, TrendingUp } from 'lucide-react';


const PolicyScopeSelection = ({
    policyScope,
    setPolicyScope,
    selectedRole,
    setSelectedRole,
    setTargetType
}) => {
    return (
        <div className="flex flex-col gap-4 mb-6 p-5 bg-muted/30 border border-border rounded-2xl shadow-inner">
            <div className="flex items-center gap-8">
                <label className="flex items-center gap-3 cursor-pointer group">
                    <input
                        type="radio"
                        name="policyScope"
                        checked={policyScope === 'role'}
                        onChange={() => setPolicyScope('role')}
                        className="w-4 h-4 text-primary focus:ring-primary border-border"
                    />
                    <span className="font-bold text-sm text-foreground/80 group-hover:text-primary transition-colors">Apply to Role</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                    <input
                        type="radio"
                        name="policyScope"
                        checked={policyScope === 'employee'}
                        onChange={() => setPolicyScope('employee')}
                        className="w-4 h-4 text-primary focus:ring-primary border-border"
                    />
                    <span className="font-bold text-sm text-foreground/80 group-hover:text-primary transition-colors">Specific Employee (Exception)</span>
                </label>
            </div>

            {policyScope === 'role' ? (
                <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                    <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2">Select Target Role</label>
                    <select
                        value={selectedRole}
                        onChange={(e) => {
                            const role = e.target.value;
                            setSelectedRole(role);
                            if (role === 'Sales Officer') setTargetType('individual');
                        }}
                        className="w-full md:w-64 bg-background border border-border rounded-xl px-4 py-2.5 text-sm font-bold focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
                    >
                        <option>Sales Officer</option>
                        <option>Area Manager</option>
                        <option>Zonal Manager</option>
                    </select>
                    <p className="text-[11px] text-muted-foreground mt-2.5 font-medium italic">
                        This policy will apply to <strong>all {selectedRole}s</strong> unless a specific exception exists.
                    </p>
                </div>
            ) : (
                <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                    <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2">Search Employee</label>
                    <div className="relative max-w-md group">
                        <input
                            type="text"
                            placeholder="Search by name or employee ID..."
                            className="w-full bg-background border border-border rounded-xl pl-10 pr-4 py-2.5 text-sm font-bold focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm group-focus-within:border-primary/50"
                        />
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/50 group-focus-within:text-primary transition-colors">
                            <TrendingUp size={16} className="rotate-45" />
                        </div>
                    </div>
                    <div className="mt-3 p-3 bg-amber-50 border border-amber-100 rounded-xl flex items-start gap-3">
                        <AlertTriangle size={16} className="text-amber-600 shrink-0 mt-0.5" />
                        <p className="text-[11px] text-amber-700 font-bold leading-none">
                            Creating a specific policy for an employee will override their Role's default policy.
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PolicyScopeSelection;
