import React, { useState, useEffect } from 'react';
import { Settings2, Save, Wallet, Target, TrendingUp, HandCoins } from 'lucide-react';
import { cn } from '../../lib/utils';
import { policyAPI } from '../../services/api';

// Components
import PolicyScopeSelection from './components/PolicyScopeSelection';
import RuleSlabTable from './components/RuleSlabTable';
import AttendanceRules from './components/AttendanceRules';
import GlobalTargetInputs from './components/GlobalTargetInputs';

/**
 * PayrollSettings - Configuration for employee compensation
 * Orchestrates specialized components for attendance, incentives, and commissions.
 * 
 * @component
 */
const PayrollSettings = () => {
    const [activeTab, setActiveTab] = useState('Salary');
    const [policyScope, setPolicyScope] = useState('role');
    const [selectedRole, setSelectedRole] = useState('Sales Officer');
    const [, setTargetType] = useState('individual');
    const [generalRules, setGeneralRules] = useState({ paidLeaves: 2, sundayWorking: false });

    const categories = [
        { id: 'Salary', label: 'Salary (Fixed)', icon: Wallet, color: 'text-indigo-600', bg: 'bg-indigo-50', unit: 'Month' },
        { id: 'Incentive', label: 'Incentive (Sales)', icon: Target, color: 'text-emerald-600', bg: 'bg-emerald-50', unit: 'Month' },
        { id: 'Commission', label: 'Commission (Collection)', icon: TrendingUp, color: 'text-amber-600', bg: 'bg-amber-50', unit: 'Month' },
        { id: 'Food', label: 'Food Allowance', icon: HandCoins, color: 'text-rose-600', bg: 'bg-rose-50', unit: 'Day' },
        { id: 'Travel', label: 'Travel Allowance', icon: HandCoins, color: 'text-blue-600', bg: 'bg-blue-50', unit: 'Day' },
    ];

    const [rules, setRules] = useState({
        Salary: [{ from: 0, to: '', value: 15000 }],
        Incentive: [{ from: 0, to: 100, value: 5 }, { from: 101, to: '', value: 10 }],
        Commission: [{ from: 0, to: 500000, value: 0.5 }, { from: 500001, to: '', value: 1.0 }],
        Food: [{ from: 0, to: '', value: 150 }],
        Travel: [{ from: 0, to: '', value: 3.5 }],
    });

    const [roleTargets, setRoleTargets] = useState({
        'Sales Officer': { sales: '500000', visits: '150', demos: '20' },
        'Area Manager': { sales: '2500000', visits: '50', demos: '10' },
        'Zonal Manager': { sales: '', visits: '', demos: '' }
    });

    useEffect(() => {
        const loadPolicy = async () => {
            try {
                const res = await policyAPI.get('payroll');
                if (res.success && res.data && Object.keys(res.data).length > 0) {
                    if (res.data.rules) setRules(res.data.rules);
                    if (res.data.roleTargets) setRoleTargets(res.data.roleTargets);
                    if (res.data.generalRules) setGeneralRules(res.data.generalRules);
                }
            } catch (e) {
                console.error("Failed to load payroll policy", e);
            }
        };
        loadPolicy();
    }, []);

    const handleSave = async () => {
        try {
            const settings = { rules, roleTargets, generalRules };
            await policyAPI.update('payroll', settings);
            alert("Configuration saved successfully!");
        } catch (e) {
            console.error("Save failed", e);
            alert("Failed to save configuration: " + (e.response?.data?.message || e.message));
        }
    };

    const activeRules = rules[activeTab] || [];
    const activeCatData = categories.find(c => c.id === activeTab);

    const updateRule = (index, field, value) => {
        const newTabRules = [...rules[activeTab]];
        newTabRules[index] = { ...newTabRules[index], [field]: value };
        setRules({ ...rules, [activeTab]: newTabRules });
    };

    const addRule = () => {
        setRules({
            ...rules,
            [activeTab]: [...rules[activeTab], { from: '', to: '', value: '' }]
        });
    };

    const removeRule = (index) => {
        const newTabRules = rules[activeTab].filter((_, i) => i !== index);
        setRules({ ...rules, [activeTab]: newTabRules });
    };

    const handleTargetChange = (field, value) => {
        setRoleTargets(prev => ({
            ...prev,
            [selectedRole]: { ...prev[selectedRole], [field]: value }
        }));
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-foreground">Payroll & Incentives</h1>
                    <p className="text-muted-foreground font-medium">Configure salary structures, incentive slabs and attendance policies.</p>
                </div>
                <button
                    onClick={handleSave}
                    className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3.5 rounded-2xl text-sm font-black transition-all shadow-xl shadow-primary/20 hover:scale-105 active:scale-95"
                >
                    <Save size={20} />
                    Save All Configurations
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Lateral Navigation (Categories) */}
                <div className="lg:col-span-1 space-y-3">
                    <h3 className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-4 pl-2">Pay Categories</h3>
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveTab(cat.id)}
                            className={cn(
                                "w-full flex items-center gap-4 p-4 rounded-2xl border transition-all text-left group",
                                activeTab === cat.id
                                    ? "bg-white border-primary shadow-md ring-4 ring-primary/5"
                                    : "bg-card border-border hover:border-primary/50"
                            )}
                        >
                            <div className={cn(
                                "w-10 h-10 rounded-xl flex items-center justify-center transition-all",
                                activeTab === cat.id ? cat.bg + " " + cat.color : "bg-muted text-muted-foreground group-hover:bg-primary/5 group-hover:text-primary"
                            )}>
                                <cat.icon size={20} />
                            </div>
                            <div>
                                <h4 className={cn("text-xs font-black uppercase tracking-wider", activeTab === cat.id ? "text-primary" : "text-foreground/70")}>{cat.id}</h4>
                                <p className="text-[10px] font-bold text-muted-foreground mt-0.5">{cat.label}</p>
                            </div>
                        </button>
                    ))}
                </div>

                {/* Configuration Area */}
                <div className="lg:col-span-3">
                    <div className="bg-card border border-border rounded-3xl p-8 shadow-sm h-full flex flex-col">
                        <div className="flex items-center justify-between mb-8 pb-6 border-b border-border/50">
                            <div className="flex items-center gap-4">
                                <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center shadow-inner", activeCatData.bg, activeCatData.color)}>
                                    <activeCatData.icon size={28} />
                                </div>
                                <div>
                                    <h2 className="text-xl font-black text-foreground">{activeCatData.label} Rules</h2>
                                    <p className="text-sm font-bold text-muted-foreground">Manage policy scope and payment slabs</p>
                                </div>
                            </div>
                            <div className="bg-muted/30 px-4 py-2 rounded-xl flex items-center gap-2 border border-border">
                                <Settings2 size={16} className="text-primary" />
                                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Rules System v2.0</span>
                            </div>
                        </div>

                        {/* Policy Scope Selection Component */}
                        <PolicyScopeSelection
                            policyScope={policyScope}
                            setPolicyScope={setPolicyScope}
                            selectedRole={selectedRole}
                            setSelectedRole={setSelectedRole}
                            setTargetType={setTargetType}
                        />

                        {/* Global Monthly Targets for Roles */}
                        {policyScope === 'role' && (selectedRole === 'Sales Officer' || selectedRole === 'Area Manager') && (
                            <div className="mb-8">
                                <GlobalTargetInputs
                                    role={selectedRole}
                                    targets={roleTargets[selectedRole] || { sales: '', visits: '', demos: '' }}
                                    onChange={handleTargetChange}
                                />
                            </div>
                        )}

                        {/* Rule Slabs Component */}
                        <div className="flex-1">
                            <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-4">Payout Slabs & Structure</label>
                            <RuleSlabTable
                                activeRules={activeRules}
                                activeCatData={activeCatData}
                                updateRule={updateRule}
                                removeRule={removeRule}
                                addRule={addRule}
                            />
                        </div>

                        {/* Attendance Rules Component (only shown for Salary) */}
                        {activeTab === 'Salary' && (
                            <AttendanceRules
                                generalRules={generalRules}
                                setGeneralRules={setGeneralRules}
                            />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PayrollSettings;
