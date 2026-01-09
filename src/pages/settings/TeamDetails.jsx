import React, { useState } from 'react';
import { useLocation, useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Users, CheckCircle, Clock, AlertCircle, Plus, Trash2, Search, Filter, Award, User, Briefcase, Phone, ShieldCheck } from 'lucide-react';
import { cn } from '../../lib/utils';
import { MOCK_EMPLOYEES } from '../employee/mockData';
import { MOCK_DESIGNATIONS } from '../employee/designationMockData';
import Modal from '../../components/ui/Modal';

const TeamDetails = () => {
    const { id } = useParams();
    const location = useLocation();
    const navigate = useNavigate();

    // Get team data
    const team = location.state?.team || {
        id: id,
        teamName: 'Alpha Sales Team',
        handlerName: 'Vikram Singhania',
        handlerId: 'M005',
        handlerDesignation: 'RSM',
        handlerMobile: '9988776655'
    };

    // Handler Member Object
    const handlerMember = {
        id: team.handlerId,
        name: team.handlerName,
        designation: team.handlerDesignation,
        mobile: team.handlerMobile,
        isHandler: true,
        reportingTo: null
    };

    // State with 'reportingTo' logic
    const [members, setMembers] = useState([
        // Direct reports to Vikram (M005)
        { id: 'E001', name: 'Rohan Gupta', designation: 'SDM', mobile: '9876543210', reportingTo: 'M005' },
        { id: 'E002', name: 'Priya Sharma', designation: 'DDSM', mobile: '9876543211', reportingTo: 'M005' },

        // Direct reports to Rohan (E001)
        { id: 'E003', name: 'Amit Kumar', designation: 'BM', mobile: '9876543212', reportingTo: 'E001' },
        { id: 'E004', name: 'Suresh Verma', designation: 'BM', mobile: '9876543213', reportingTo: 'E001' },

        // Direct reports to Priya (E002)
        { id: 'E005', name: 'Raj Singh', designation: 'SO', mobile: '9876543214', reportingTo: 'E002' },
        { id: 'E006', name: 'Deepak Patel', designation: 'SO', mobile: '9876543215', reportingTo: 'E002' }
    ]);

    // Modal State
    const [addMemberContext, setAddMemberContext] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedMember, setSelectedMember] = useState(null);

    // --- Access Control Simulation ---
    const currentUser = { id: 'ADMIN123', role: 'Admin', name: 'System Admin' };
    const canManageTeam = ['Admin', 'Sub-Admin'].includes(currentUser.role) || currentUser.id === team.handlerId;

    const getDesignationLevel = (designationName) => {
        const map = { 'Manager': 'RSM', 'Area Manager': 'AM', 'Sales Officer': 'SO', 'Technical Officer': 'SO' };
        const normalized = map[designationName] || designationName;
        const designation = MOCK_DESIGNATIONS.find(d => d.name === normalized);
        return designation ? designation.level : 999;
    };

    // Filter Logic
    const availableEmployees = MOCK_EMPLOYEES.filter(emp => {
        const managerLevel = addMemberContext ? getDesignationLevel(addMemberContext.managerDesignation) : 999;
        const empLevel = getDesignationLevel(emp.designation);
        const isJunior = empLevel > managerLevel;
        const isNotInTeam = !members.find(m => m.id === emp.id) && emp.id !== team.handlerId;
        const matchesSearch = emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            emp.designation.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (emp.mobile && emp.mobile.includes(searchQuery));
        return isJunior && isNotInTeam && matchesSearch;
    });

    const handleConfirmAddMember = () => {
        if (!selectedMember || !addMemberContext) return;
        const newMember = { ...selectedMember, reportingTo: addMemberContext.managerId };
        setMembers(prev => [...prev, newMember]);
        setAddMemberContext(null);
        setSearchQuery('');
        setSelectedMember(null);
    };

    const handleRemoveMember = (memberId) => {
        if (!canManageTeam) return;
        setMembers(prev => prev.filter(m => m.id !== memberId && m.reportingTo !== memberId));
    };

    // --- Hierarchical Section Logic ---
    // Rule: Anyone Senior to SO (Level 20) is a Leader. 
    // SO (Level 20) is only a leader if they have reports.
    const distinctLeaders = [
        handlerMember,
        ...members.filter(m => {
            const level = getDesignationLevel(m.designation);
            const hasReports = members.some(sub => sub.reportingTo === m.id);
            // Level < 20 means Senior to SO (1-19)
            return level < 20 || hasReports;
        })
    ];

    const teamSections = Array.from(new Set(distinctLeaders.map(l => l.id)))
        .map(id => {
            if (id === handlerMember.id) return handlerMember;
            return members.find(m => m.id === id);
        })
        .filter(l => l)
        .map(leader => ({
            leader: leader,
            subordinates: members.filter(m => m.reportingTo === leader.id)
        }))
        .sort((a, b) => getDesignationLevel(a.leader.designation) - getDesignationLevel(b.leader.designation));


    const getRoleColor = (role) => {
        if (!role) return 'text-gray-600 bg-gray-50 border-gray-100';
        if (role.toLowerCase().includes('gm') || role.toLowerCase().includes('rsm')) return 'text-purple-600 bg-purple-50 border-purple-100';
        if (role.toLowerCase().includes('manager')) return 'text-indigo-600 bg-indigo-50 border-indigo-100';
        if (role.toLowerCase().includes('so')) return 'text-emerald-600 bg-emerald-50 border-emerald-100';
        return 'text-blue-600 bg-blue-50 border-blue-100';
    };

    const stats = [
        { title: 'Total Members', value: (members.length + 1).toString(), icon: Users, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
        { title: 'Active Tasks', value: '45', icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100' },
        { title: 'Pending Reviews', value: '8', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100' },
        { title: 'Issues', value: '3', icon: AlertCircle, color: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-100' }
    ];

    return (
        <div className="space-y-6">
            {/* Header Section */}
            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-foreground mb-4 transition-colors"
                >
                    <ArrowLeft size={16} />
                    Back to Teams
                </button>
                <div className="flex items-center gap-5">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-black text-2xl shadow-inner">
                        {team.teamName.charAt(0)}
                    </div>
                    <div>
                        <h1 className="text-2xl font-black text-foreground tracking-tight">{team.teamName}</h1>
                        <p className="font-semibold text-muted-foreground mt-1">Structure & Reporting Lines</p>
                    </div>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-card border border-border rounded-xl p-5 shadow-sm hover:shadow-md transition-all">
                        <div className="flex items-center justify-between mb-3">
                            <div className={cn("p-2.5 rounded-lg", stat.bg, stat.color)}>
                                <stat.icon size={20} />
                            </div>
                        </div>
                        <div>
                            <p className="text-muted-foreground text-xs font-bold uppercase tracking-wider">{stat.title}</p>
                            <h3 className="text-2xl font-black text-foreground mt-1">{stat.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            {/* TEAM SECTIONS - Original Design Style */}
            <div className="space-y-6">
                <div className="flex items-end justify-between">
                    <div>
                        <h2 className="text-xl font-black text-foreground">Team Hierarchy Structure</h2>
                        <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-1">
                            <Award size={12} className="text-primary" />
                            Active Reporting Nodes
                        </p>
                    </div>
                </div>

                {teamSections.map((section) => (
                    <div key={section.leader.id} className="relative bg-card border border-border rounded-2xl shadow-sm overflow-hidden p-6 pt-12">
                        {/* Top Left Badge - Same Design as Before */}
                        <div className={cn(
                            "absolute top-0 left-0 px-4 py-2 rounded-br-2xl text-xs font-bold uppercase tracking-wider shadow-sm border-r border-b border-border/50",
                            section.leader.id === team.handlerId ? "bg-primary text-primary-foreground" : getRoleColor(section.leader.designation)
                        )}>
                            <div className="flex items-center gap-2">
                                <Users size={14} />
                                {section.leader.id === team.handlerId ? 'Team Leadership (Main Node)' : `Team ${section.leader.name} (${section.leader.designation})`}
                            </div>
                        </div>

                        {/* Grid Content */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

                            {/* 1. THE LEADER CARD */}
                            <div className={cn(
                                "flex items-center justify-between p-4 border rounded-xl transition-all group relative overflow-hidden",
                                section.leader.id === team.handlerId ? "bg-primary/5 border-primary/20 shadow-sm" : "bg-background border-border"
                            )}>
                                {/* Badge */}
                                <div className={cn(
                                    "absolute top-0 right-0 px-2 py-0.5 text-[10px] font-bold uppercase rounded-bl-lg",
                                    section.leader.id === team.handlerId ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                                )}>
                                    {section.leader.id === team.handlerId ? "Team Handler" : "Reporting Lead"}
                                </div>

                                <div className="flex items-center gap-3">
                                    <div className={cn(
                                        "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm",
                                        section.leader.id === team.handlerId ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                                    )}>
                                        {section.leader.name.charAt(0)}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-1.5">
                                            <p className="font-bold text-sm text-foreground">{section.leader.name}</p>
                                            {section.leader.id === team.handlerId && <ShieldCheck size={12} className="text-primary" />}
                                        </div>
                                        <p className="text-xs text-muted-foreground">{section.leader.designation}</p>
                                        <p className="text-[10px] text-muted-foreground mt-0.5">{section.leader.mobile}</p>
                                    </div>
                                </div>

                                {/* Add Button for THIS Leader */}
                                {canManageTeam && (
                                    <button
                                        onClick={() => setAddMemberContext({
                                            managerId: section.leader.id,
                                            managerName: section.leader.name,
                                            managerDesignation: section.leader.designation
                                        })}
                                        className="p-2.5 bg-blue-700 text-white rounded-lg shadow-md hover:bg-blue-800 transition-all active:scale-95 z-10"
                                        title="Add New Member"
                                    >
                                        <Plus size={20} />
                                    </button>
                                )}
                            </div>

                            {/* 2. DIRECT REPORTS (Yellow Cards) */}
                            {section.subordinates.map(sub => (
                                <div key={sub.id} className="flex items-center justify-between p-4 bg-yellow-50 border border-yellow-200 rounded-xl shadow-sm hover:shadow-md transition-all group relative">
                                    <div className="absolute top-0 right-0 px-2 py-0.5 bg-yellow-100 text-yellow-800 text-[10px] font-bold uppercase rounded-bl-lg">
                                        Direct Report
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-yellow-200 flex items-center justify-center text-yellow-800 font-bold text-sm">
                                            {sub.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm text-foreground">{sub.name}</p>
                                            <p className="text-xs text-muted-foreground">{sub.designation}</p>
                                            <p className="text-[10px] text-muted-foreground mt-0.5">{sub.mobile}</p>
                                        </div>
                                    </div>

                                    {canManageTeam && (
                                        <button
                                            onClick={() => handleRemoveMember(sub.id)}
                                            className="p-2 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                                            title="Remove Member"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Add Member Modal */}
            <Modal
                isOpen={!!addMemberContext}
                onClose={() => {
                    setAddMemberContext(null);
                    setSelectedMember(null);
                    setSearchQuery('');
                }}
                title={addMemberContext ? `Add Member under ${addMemberContext.managerName}` : "Add Member"}
                maxWidth="max-w-xl"
            >
                {/* View 1: Search & List */}
                {!selectedMember && addMemberContext && (
                    <div className="space-y-4">
                        <div className="bg-primary/5 p-3 rounded-lg border border-primary/10 flex items-center gap-3 mb-2">
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                                {addMemberContext.managerName.charAt(0)}
                            </div>
                            <div>
                                <p className="text-xs text-muted-foreground font-bold uppercase">Reporting Manager</p>
                                <p className="text-sm font-bold text-foreground">{addMemberContext.managerName} ({addMemberContext.managerDesignation})</p>
                            </div>
                        </div>

                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                            <input
                                type="text"
                                placeholder="Search by Mobile Number or Name..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-9 pr-4 py-3 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                autoFocus
                            />
                        </div>

                        <div className="max-h-[350px] overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                            {availableEmployees.map(emp => (
                                <div
                                    key={emp.id}
                                    onClick={() => setSelectedMember(emp)}
                                    className="flex items-center justify-between p-3 border border-border rounded-xl hover:bg-muted/30 transition-all cursor-pointer group active:scale-[0.98]"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-primary/5 flex items-center justify-center text-primary font-bold text-sm group-hover:bg-primary/10 transition-colors">
                                            {emp.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm text-foreground group-hover:text-primary transition-colors">{emp.name}</p>
                                            <div className="flex items-center gap-2 mt-0.5">
                                                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{emp.designation}</span>
                                                <span className="w-1 h-1 rounded-full bg-muted-foreground/40"></span>
                                                <span className="text-[10px] text-muted-foreground font-medium">{emp.mobile}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-2 text-muted-foreground group-hover:text-primary transition-colors">
                                        <ArrowLeft size={16} className="rotate-180" />
                                    </div>
                                </div>
                            ))}
                            {availableEmployees.length === 0 && searchQuery && (
                                <div className="text-center py-8">
                                    <p className="text-sm text-muted-foreground">No eligible junior employees found.</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* View 2: Selected Member Details Preview */}
                {selectedMember && (
                    <div className="space-y-6">
                        <div className="bg-muted/10 p-5 rounded-2xl border border-border/50 text-center">
                            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary font-black text-3xl shadow-sm">
                                {selectedMember.name.charAt(0)}
                            </div>
                            <h3 className="text-xl font-black text-foreground">{selectedMember.name}</h3>
                            <p className="text-sm text-muted-foreground font-medium mt-1">{selectedMember.id}</p>
                        </div>

                        <div className="space-y-4">
                            {/* 3 Fields as Requested */}
                            <div className="bg-background border border-border rounded-xl p-3 flex items-center gap-3">
                                <div className="p-2 bg-muted rounded-lg text-muted-foreground">
                                    <User size={18} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider">Full Name</p>
                                    <p className="font-medium text-sm text-foreground">{selectedMember.name}</p>
                                </div>
                            </div>
                            <div className="bg-background border border-border rounded-xl p-3 flex items-center gap-3">
                                <div className="p-2 bg-muted rounded-lg text-muted-foreground">
                                    <Briefcase size={18} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider">Designation</p>
                                    <p className="font-medium text-sm text-foreground">{selectedMember.designation}</p>
                                </div>
                            </div>
                            <div className="bg-background border border-border rounded-xl p-3 flex items-center gap-3">
                                <div className="p-2 bg-muted rounded-lg text-muted-foreground">
                                    <Phone size={18} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider">Mobile Number</p>
                                    <p className="font-medium text-sm text-foreground">{selectedMember.mobile || 'N/A'}</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-3 pt-2">
                            <button
                                onClick={() => setSelectedMember(null)}
                                className="flex-1 px-4 py-3 border border-border rounded-xl font-bold text-muted-foreground hover:bg-muted transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleConfirmAddMember}
                                className="flex-1 px-4 py-3 bg-primary text-primary-foreground rounded-xl font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center justify-center gap-2"
                            >
                                <Plus size={18} />
                                Confirm & Add
                            </button>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default TeamDetails;
