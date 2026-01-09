import { CalendarDays, Clock, CheckCircle, X, Target, IndianRupee, MapPin, Zap, Smartphone, Briefcase, Plus, Users, Trash2, Info, Award } from 'lucide-react';
import { cn } from '../../../lib/utils';
import Modal from '../../../components/ui/Modal';
import Input from '../../../components/ui/Input';
import ActionButton from '../../../components/ui/ActionButton';
import LocationSelector from '../../../components/shared/LocationSelector';

const DashboardModals = ({
    modals,
    setModals,
    employee,
    leaveFormData,
    setLeaveFormData,
    leaveHistory,
    onApplyLeave,
    onLeaveAction,
    reportingManager,
    onHierarchySearch,
    onUpdateHierarchy,
    areaFormData,
    setAreaFormData,
    onSaveArea,
    targetHistory,
    visitHistory,
    demoHistory,
    team,
    onAddTeamMember,
    onRemoveTeamMember
}) => {
    const closeModal = (name) => setModals(prev => ({ ...prev, [name]: false }));

    return (
        <>
            {/* Leave Request Modal */}
            <Modal isOpen={modals.leave} onClose={() => closeModal('leave')} title="Leave Management" size="lg">
                <div className="space-y-6 p-1">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <div className="bg-rose-50 p-4 rounded-xl border border-rose-100 flex items-center gap-4 mb-2">
                                <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center text-rose-600"><CalendarDays size={20} /></div>
                                <div>
                                    <h4 className="font-bold text-foreground text-sm">Apply New Leave</h4>
                                    <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">Available: 4 Paid Leaves</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <Input label="From Date" type="date" value={leaveFormData.fromDate} onChange={(e) => setLeaveFormData({ ...leaveFormData, fromDate: e.target.value })} />
                                <Input label="To Date" type="date" value={leaveFormData.toDate} onChange={(e) => setLeaveFormData({ ...leaveFormData, toDate: e.target.value })} />
                            </div>
                            <Input label="Reason / Description" placeholder="State the reason for leave..." value={leaveFormData.description} onChange={(e) => setLeaveFormData({ ...leaveFormData, description: e.target.value })} />
                            <ActionButton variant="primary" label="Submit Request" className="w-full h-11 bg-rose-600 text-white uppercase tracking-widest text-xs font-black shadow-lg shadow-rose-200" onClick={onApplyLeave} />
                        </div>
                        <div className="space-y-4 border-l border-border pl-6">
                            <h4 className="text-[10px] font-black uppercase text-muted-foreground tracking-widest flex items-center gap-2"><Clock size={12} /> Leave History & Status</h4>
                            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                                {leaveHistory.map((leave) => (
                                    <div key={leave.id} className="p-3 bg-muted/30 rounded-xl border border-border/50 space-y-2 group">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <p className="text-xs font-black text-foreground">{leave.from} - {leave.to}</p>
                                                <p className="text-[10px] text-muted-foreground font-medium">{leave.days} day(s) • {leave.type}</p>
                                            </div>
                                            <span className={cn("px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider",
                                                leave.status === 'Approved' ? "bg-emerald-50 text-emerald-600" :
                                                    leave.status === 'Absent' ? "bg-slate-100 text-slate-600 border border-slate-200" :
                                                        leave.status === 'Pending' ? "bg-amber-50 text-amber-600" : "bg-rose-50 text-rose-600")}>
                                                {leave.status}
                                            </span>
                                        </div>
                                        <p className="text-[11px] text-foreground/70 leading-relaxed italic border-l-2 border-primary/20 pl-2">"{leave.reason}"</p>
                                        {leave.status === 'Pending' && (
                                            <div className="flex gap-2 pt-1 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all">
                                                <button onClick={() => onLeaveAction(leave.id, 'Approved')} className="flex-1 py-1.5 bg-emerald-600 text-white rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-emerald-700 transition-colors flex items-center justify-center gap-1"><CheckCircle size={10} /> Approve</button>
                                                <button onClick={() => onLeaveAction(leave.id, 'Rejected')} className="flex-1 py-1.5 bg-muted text-foreground/60 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-rose-50 hover:text-rose-600 transition-all flex items-center justify-center gap-1"><X size={10} /> Reject</button>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </Modal>

            {/* Target View Modal (Read Only) */}
            <Modal isOpen={modals.target} onClose={() => closeModal('target')} title="Assigned Monthly Targets">
                <div className="space-y-6 p-1">
                    <div className="bg-primary/5 p-4 rounded-xl border border-primary/10 flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary"><Target size={24} /></div>
                        <div>
                            <h3 className="font-bold text-foreground">Current Month Goals</h3>
                            <p className="text-xs text-muted-foreground">Targets assigned based on Global Policy for <strong>{employee.role}</strong>.</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="p-5 bg-gradient-to-br from-emerald-50 to-emerald-50/50 rounded-2xl border border-emerald-100 relative overflow-hidden group hover:shadow-md transition-all">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform"><Award size={60} /></div>
                            <p className="text-[10px] font-black uppercase text-emerald-600 tracking-widest mb-2 flex items-center gap-1"><Award size={12} /> Sales Target</p>
                            <div className="relative z-10">
                                <p className="text-3xl font-black text-foreground">{employee.stats.salesTarget}</p>
                                <p className="text-xs font-bold text-muted-foreground mt-0.5">Points</p>
                            </div>
                        </div>

                        <div className="p-5 bg-gradient-to-br from-blue-50 to-blue-50/50 rounded-2xl border border-blue-100 relative overflow-hidden group hover:shadow-md transition-all">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform"><MapPin size={60} /></div>
                            <p className="text-[10px] font-black uppercase text-blue-600 tracking-widest mb-2 flex items-center gap-1"><MapPin size={12} /> Visit Target</p>
                            <div className="relative z-10">
                                <p className="text-3xl font-black text-foreground">{employee.stats.visitTarget}</p>
                                <p className="text-xs font-bold text-muted-foreground mt-0.5">Visits / Month</p>
                            </div>
                        </div>

                        <div className="p-5 bg-gradient-to-br from-amber-50 to-amber-50/50 rounded-2xl border border-amber-100 relative overflow-hidden group hover:shadow-md transition-all">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform"><Zap size={60} /></div>
                            <p className="text-[10px] font-black uppercase text-amber-600 tracking-widest mb-2 flex items-center gap-1"><Zap size={12} /> Demo Target</p>
                            <div className="relative z-10">
                                <p className="text-3xl font-black text-foreground">{employee.stats.demoTarget}</p>
                                <p className="text-xs font-bold text-muted-foreground mt-0.5">Demos / Month</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-muted/30 border border-border rounded-xl flex items-start gap-3">
                        <Info size={16} className="text-muted-foreground mt-0.5 flex-shrink-0" />
                        <p className="text-xs text-muted-foreground leading-relaxed">
                            These targets are automatically set by the admin in Global Settings. Achieving these targets determines salary payouts and incentive levels as per the payroll policy.
                        </p>
                    </div>

                    <div className="flex items-center justify-center pt-2">
                        <ActionButton label="Close" className="w-full md:w-1/3 h-11 uppercase tracking-widest text-xs" onClick={() => closeModal('target')} />
                    </div>
                </div>
            </Modal>

            {/* Hierarchy Modal */}
            <Modal isOpen={modals.hierarchy} onClose={() => closeModal('hierarchy')} title="Set Hierarchy">
                <div className="space-y-6 p-1">
                    <div className="bg-amber-50 p-4 rounded-xl border border-amber-100 flex items-center gap-4 mb-2">
                        <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-600"><Briefcase size={24} /></div>
                        <div>
                            <h3 className="font-bold text-foreground">Reporting Structure</h3>
                            <p className="text-xs text-muted-foreground">Select the supervisor or reporting manager for this employee.</p>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <Input label="Search by Mobile Number" placeholder="Enter 10 digit mobile..." icon={Smartphone} maxLength={10} onChange={(e) => onHierarchySearch(e.target.value)} />
                        {reportingManager && (
                            <div className="p-4 bg-primary/5 rounded-xl border border-primary/20 animate-in fade-in slide-in-from-top-2">
                                <p className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Current Selection</p>
                                <p className="font-bold text-primary">{reportingManager}</p>
                            </div>
                        )}
                    </div>
                    <div className="flex items-center gap-3 pt-4">
                        <ActionButton label="Cancel" className="flex-1 h-12 uppercase tracking-widest" onClick={() => closeModal('hierarchy')} />
                        <ActionButton variant="primary" label="Update Hierarchy" className="flex-[2] h-12 bg-amber-600 text-white uppercase tracking-widest shadow-amber-200" onClick={onUpdateHierarchy} />
                    </div>
                </div>
            </Modal>

            {/* Area Modal */}
            <Modal isOpen={modals.area} onClose={() => closeModal('area')} title="Assign Work Area">
                <div className="space-y-5 p-1">
                    <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100 flex items-center gap-4 mb-2">
                        <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600"><MapPin size={24} /></div>
                        <div>
                            <h3 className="font-bold text-foreground">Geographic Assignment</h3>
                            <p className="text-xs text-muted-foreground">Select the operational territory for this employee.</p>
                        </div>
                    </div>
                    <LocationSelector formData={areaFormData} setFormData={setAreaFormData} isMultiVillage={true} required={true} />
                    <div className="flex items-center gap-3 pt-4">
                        <ActionButton label="Cancel" className="flex-1 h-12 uppercase tracking-widest" onClick={() => closeModal('area')} />
                        <ActionButton variant="primary" label="Save Area" className="flex-[2] h-12 bg-emerald-600 text-white uppercase tracking-widest shadow-emerald-200" onClick={onSaveArea} />
                    </div>
                </div>
            </Modal>

            {/* Performance History Modals */}
            {[
                { name: 'salesHistory', title: 'Target Achievement History', data: targetHistory, color: 'primary' },
                { name: 'visitHistory', title: 'Visit Target History', data: visitHistory, color: 'blue' },
                { name: 'demoHistory', title: 'Demo Target History', data: demoHistory, color: 'primary' }
            ].map((history) => (
                <Modal key={history.name} isOpen={modals[history.name]} onClose={() => closeModal(history.name)} title={history.title} size="lg">
                    <div className="space-y-4">
                        <div className={cn("p-4 rounded-xl border flex items-center justify-between",
                            history.color === 'primary' ? "bg-primary/5 border-primary/10" : "bg-blue-50 border-blue-100")}>
                            <div>
                                <h3 className="font-bold text-foreground">Annual Performance Record</h3>
                                <p className="text-xs text-muted-foreground">Last 12 Months Overview</p>
                            </div>
                        </div>
                        <div className="overflow-x-auto border border-border rounded-xl">
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-muted/50">
                                    <tr>
                                        {['Month', 'Goal', 'Achieved', 'Status Bar', 'Achieved %'].map(h => <th key={h} className="px-4 py-3 text-[10px] font-black uppercase tracking-wider text-muted-foreground">{h}</th>)}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {history.data.map((row, idx) => (
                                        <tr key={idx} className="hover:bg-muted/5 transition-colors group">
                                            <td className="px-4 py-3 text-sm font-bold text-foreground">{row.month}</td>
                                            <td className="px-4 py-3 text-sm font-medium text-muted-foreground">{row.target}</td>
                                            <td className={cn("px-4 py-3 text-sm font-black", history.color === 'primary' ? "text-primary" : "text-blue-600")}>{row.achieved}</td>
                                            <td className="px-4 py-3 min-w-[120px]">
                                                <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                                                    <div className={cn("h-full transition-all group-hover:opacity-80",
                                                        history.color === 'primary' ? "bg-primary" : "bg-blue-500",
                                                        parseInt(row.percentage) < 35 && history.name === 'salesHistory' ? "bg-rose-500" : "")}
                                                        style={{ width: row.percentage }} />
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-right">
                                                <span className={cn("text-xs font-black uppercase px-2 py-1 rounded-md",
                                                    parseInt(row.percentage) < 35 && history.name === 'salesHistory' ? "bg-rose-50 text-rose-600" :
                                                        history.color === 'primary' ? "bg-primary/10 text-primary" : "bg-blue-50 text-blue-600")}>
                                                    {row.percentage}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <ActionButton variant="primary" label="Close Record" className="w-full h-12 uppercase tracking-widest text-xs" onClick={() => closeModal(history.name)} />
                    </div>
                </Modal>
            ))}

            {/* Team Management Modal */}
            <Modal isOpen={modals.team} onClose={() => closeModal('team')} title="Manage Team Members" size="lg">
                <div className="space-y-6">
                    <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100 flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600"><Users size={24} /></div>
                        <div>
                            <h3 className="font-bold text-foreground">Team Allocation</h3>
                            <p className="text-xs text-muted-foreground">Assign Sales Officers to report under this Area Manager.</p>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="flex-1">
                                <Input label="Search Sales Officer" placeholder="Enter name or mobile number..." icon={Users} onChange={() => { }} />
                            </div>
                            <ActionButton icon={Plus} label="Add" variant="primary" className="mt-6 h-12 px-6" onClick={onAddTeamMember} />
                        </div>
                        <div className="p-4 border border-border rounded-xl">
                            <h4 className="text-[10px] font-black uppercase text-muted-foreground mb-4 tracking-widest">Current Team Members</h4>
                            <div className="space-y-3">
                                {team.map((member) => (
                                    <div key={member.id} className="flex items-center justify-between p-3 bg-muted/20 rounded-xl border border-border group hover:border-primary/30 transition-all">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-background flex items-center justify-center text-primary font-bold shadow-sm">
                                                {member.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-foreground">{member.name}</p>
                                                <p className="text-[10px] text-muted-foreground">{member.id} • Sales Officer</p>
                                            </div>
                                        </div>
                                        <button onClick={() => onRemoveTeamMember(member.id)} className="p-2 text-muted-foreground hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all opacity-0 group-hover:opacity-100">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 pt-2">
                        <ActionButton label="Cancel" className="flex-1 h-12 uppercase tracking-widest text-xs" onClick={() => closeModal('team')} />
                        <ActionButton variant="primary" label="Save Team Structure" className="flex-[2] h-12 uppercase tracking-widest text-xs" onClick={() => closeModal('team')} />
                    </div>
                </div>
            </Modal>

            {/* Policy Rules Modal */}
            <Modal isOpen={modals.policy} onClose={() => closeModal('policy')} title="Payroll Target Policy Rules">
                <div className="space-y-6 p-1">
                    <div className="bg-primary/5 p-4 rounded-xl border border-primary/10 flex items-center gap-4 mb-2">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary"><IndianRupee size={24} /></div>
                        <div>
                            <h3 className="font-bold text-foreground">Salary & Incentive Rules</h3>
                            <p className="text-xs text-muted-foreground">Rules applicable for your role ({employee.role}).</p>
                        </div>
                    </div>
                    <div className="overflow-hidden border border-border rounded-xl">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-muted/50">
                                <tr>
                                    <th className="px-4 py-3 text-[10px] font-black uppercase tracking-wider text-muted-foreground">Category</th>
                                    <th className="px-4 py-3 text-[10px] font-black uppercase tracking-wider text-muted-foreground">Condition / Points</th>
                                    <th className="px-4 py-3 text-[10px] font-black uppercase tracking-wider text-muted-foreground text-right">Value</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                <tr className="bg-emerald-50/30">
                                    <td className="px-4 py-3 text-sm font-bold">Salary</td>
                                    <td className="px-4 py-3 text-xs font-bold text-emerald-700">75+ Points Achievement</td>
                                    <td className="px-4 py-3 text-sm font-black text-right">₹9,500</td>
                                </tr>
                                <tr className="bg-rose-50/30">
                                    <td className="px-4 py-3 text-sm font-bold text-muted-foreground">Salary</td>
                                    <td className="px-4 py-3 text-xs font-bold text-rose-600">Below 75 Points</td>
                                    <td className="px-4 py-3 text-sm font-black text-right">₹6,500</td>
                                </tr>
                                <tr className="bg-blue-50/30">
                                    <td className="px-4 py-3 text-sm font-bold">Petrol (TA)</td>
                                    <td className="px-4 py-3 text-[11px] font-medium text-blue-700">Base: 30 Pts = 10L <br /> +1L for every additional 3 Pts</td>
                                    <td className="px-4 py-3 text-sm font-black text-right">Max 30L</td>
                                </tr>
                                <tr className="bg-amber-50/30">
                                    <td className="px-4 py-3 text-sm font-bold">Attendance</td>
                                    <td className="px-4 py-3 text-xs font-medium text-amber-700">4 Paid Leaves / Month<br /> (Sunday is Normal Working)</td>
                                    <td className="px-4 py-3 text-sm font-bold text-right text-rose-600">Deduction if &gt; 4</td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 text-sm font-bold">Incentive</td>
                                    <td className="px-4 py-3 text-xs font-medium text-muted-foreground">38 Pts (Level 1)</td>
                                    <td className="px-4 py-3 text-sm font-black text-right">₹800</td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 text-sm font-bold">Incentive</td>
                                    <td className="px-4 py-3 text-xs font-medium text-muted-foreground">66 Pts (Level 2)</td>
                                    <td className="px-4 py-3 text-sm font-black text-right">₹1,500</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <ActionButton variant="primary" label="Close Rules" className="w-full h-12 uppercase tracking-widest text-xs" onClick={() => closeModal('policy')} />
                </div>
            </Modal>
        </>
    );
};

export default DashboardModals;
