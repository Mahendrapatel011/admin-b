import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Users, CheckCircle, Clock, AlertCircle, Plus, Trash2, Search, Award, User, Briefcase, Phone, ShieldCheck } from 'lucide-react';
import { cn } from '../../lib/utils';
import Modal from '../../components/ui/Modal';
import { teamAPI, employeeAPI, salesOfficerAPI, designationAPI } from '../../services/api';

const TeamDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [isLoading, setIsLoading] = useState(true);
    const [team, setTeam] = useState(null);
    const [members, setMembers] = useState([]);
    const [designations, setDesignations] = useState([]);

    // Modal State
    const [addMemberContext, setAddMemberContext] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [availableEmployees, setAvailableEmployees] = useState([]);
    const [selectedMember, setSelectedMember] = useState(null);

    // Current User Logic (Simplified for now - assumes Admin)
    const canManageTeam = true;

    // Load Data
    useEffect(() => {
        loadTeamData();
        loadDesignations();
    }, [id]);

    const loadDesignations = async () => {
        try {
            const res = await designationAPI.getAll();
            if (res.success) {
                setDesignations(res.data || []);
            }
        } catch (error) {
            console.error("Failed to load designations:", error);
        }
    };

    const loadTeamData = async () => {
        setIsLoading(true);
        try {
            const res = await teamAPI.getById(id);
            if (res.success) {
                setTeam(res.data);
                // Ensure members have necessary fields defaulted
                setMembers(res.data.members || []);
            }
        } catch (error) {
            console.error("Failed to load team:", error);
            // navigate('/settings/team'); // valid id check?
        } finally {
            setIsLoading(false);
        }
    };

    // Load Available Employees for Adding
    useEffect(() => {
        if (addMemberContext) {
            fetchEligibleEmployees();
        }
    }, [addMemberContext]);

    const fetchEligibleEmployees = async () => {
        try {
            const res = await salesOfficerAPI.getAll();
            if (res.success) {
                const allEmps = res.response || res.data || [];

                // Manager Context
                const managerDesigName = addMemberContext.managerDesignation;
                const managerLevel = designations.find(d => d.name === managerDesigName)?.level || 0;

                // Filter: 
                // 1. Not handler, Not in team
                // 2. Hierarchy: Emp Level > Manager Level (Higher number = Lower Rank)
                const filtered = allEmps.filter(emp => {
                    const isHandler = emp._id === team.handler._id;
                    const inTeam = members.find(m => m._id === emp._id);
                    const isSelf = emp._id === addMemberContext.managerId;

                    const empLevel = designations.find(d => d.name === emp.designation)?.level || 999;
                    const isJunior = empLevel > managerLevel;

                    return !isHandler && !inTeam && !isSelf && isJunior;
                });

                setAvailableEmployees(filtered);
            }
        } catch (error) {
            console.error("Failed to fetch employees", error);
        }
    };

    const handleConfirmAddMember = async () => {
        if (!selectedMember || !addMemberContext) return;

        try {
            // 1. Update Employee Reporting Manager
            await employeeAPI.updateById(selectedMember._id, {
                reportingManager: addMemberContext.managerId
            });

            // 2. Add to Team
            await teamAPI.addMember({
                teamId: team._id,
                employeeId: selectedMember._id
            });

            // Reload
            loadTeamData();
            setAddMemberContext(null);
            setSelectedMember(null);
            setSearchQuery('');
            alert("Member added successfully!");

        } catch (error) {
            console.error("Add member failed:", error);
            alert("Failed to add member.");
        }
    };

    const handleRemoveMember = async (memberId) => {
        if (!window.confirm("Are you sure you want to remove this member?")) return;
        try {
            // 1. Remove from Team
            await teamAPI.removeMember({
                teamId: team._id,
                employeeId: memberId
            });
            // 2. Clear Reporting Manager? (Optional, maybe set to null or Team Handler if appropriate)
            await employeeAPI.updateById(memberId, {
                reportingManager: null // Or keep it? keeping it might be confusing if they leave team.
            });

            loadTeamData();
        } catch (error) {
            console.error("Remove member failed:", error);
        }
    };

    // --- Dynamic Hierarchy Logic ---
    // We need to display nodes that act as Managers (Leaders).
    // The Handler is the Ultimate Leader.
    // Any member who has subordinates (people reporting to them) is also a "Leader Node" in this view.

    if (isLoading || !team) {
        return <div className="p-10 text-center">Loading Team Details...</div>;
    }

    const handlerMember = {
        _id: team.handler?._id,
        name: team.handler?.name || 'Unknown',
        designation: team.handler?.designation || 'Handler',
        mobile: team.handler?.mobileNo || 'N/A',
        isHandler: true,
        reportingManager: null
    };

    // Find all distinct leaders (Handler + any member who is a reportingManager for someone in the team)
    const distinctLeaderIds = new Set();
    distinctLeaderIds.add(handlerMember._id); // Handler is always a leader

    members.forEach(m => {
        let rmId = m.reportingManager;
        if (rmId && typeof rmId === 'object' && rmId._id) rmId = rmId._id;

        if (rmId) {
            const rmStr = rmId.toString();
            const hStr = handlerMember._id ? handlerMember._id.toString() : '';

            if (rmStr === hStr || members.find(mem => mem._id.toString() === rmStr)) {
                distinctLeaderIds.add(rmStr);
            }
        }
    });

    const teamSections = Array.from(distinctLeaderIds).map(leaderId => {
        const lidStr = leaderId.toString();
        const handlerIdStr = handlerMember._id ? handlerMember._id.toString() : '';

        let leaderNode = lidStr === handlerIdStr ? handlerMember : members.find(m => m._id.toString() === lidStr);
        if (!leaderNode) return null;

        const subordinates = members.filter(m => {
            let rmId = m.reportingManager;
            if (rmId && typeof rmId === 'object' && rmId._id) rmId = rmId._id;
            return rmId && rmId.toString() === lidStr;
        });

        return {
            leader: leaderNode,
            subordinates: subordinates
        };
    }).filter(s => s !== null);

    // Sort sections: Handler first, then others
    teamSections.sort((a, b) => {
        if (a.leader.isHandler) return -1;
        if (b.leader.isHandler) return 1;
        return 0;
    });

    const getRoleColor = (role) => {
        if (!role) return 'text-gray-600 bg-gray-50 border-gray-100';
        const r = role.toLowerCase();
        if (r.includes('manager')) return 'text-purple-600 bg-purple-50 border-purple-100';
        if (r.includes('so') || r.includes('officer')) return 'text-emerald-600 bg-emerald-50 border-emerald-100';
        return 'text-blue-600 bg-blue-50 border-blue-100';
    };

    const stats = [
        { title: 'Total Members', value: (members.length + 1).toString(), icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
        { title: 'Active', value: team.status || 'Active', icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50' },
        // { title: 'Pending Reviews', value: '0', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
        // { title: 'Issues', value: '0', icon: AlertCircle, color: 'text-rose-600', bg: 'bg-rose-50' }
    ];

    const filteredEmployees = availableEmployees.filter(emp => {
        const matches = (emp.name?.toLowerCase() || '').includes(searchQuery.toLowerCase()) ||
            (emp.mobileNo || '').includes(searchQuery);
        return matches;
    });

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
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
                        {team.name.charAt(0)}
                    </div>
                    <div>
                        <h1 className="text-2xl font-black text-foreground tracking-tight">{team.name}</h1>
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

            {/* TEAM SECTIONS */}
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
                    <div key={section.leader._id} className="relative bg-card border border-border rounded-2xl shadow-sm overflow-hidden p-6 pt-12">
                        {/* Top Left Badge */}
                        <div className={cn(
                            "absolute top-0 left-0 px-4 py-2 rounded-br-2xl text-xs font-bold uppercase tracking-wider shadow-sm border-r border-b border-border/50",
                            section.leader.isHandler ? "bg-primary text-primary-foreground" : getRoleColor(section.leader.designation)
                        )}>
                            <div className="flex items-center gap-2">
                                <Users size={14} />
                                {section.leader.isHandler ? 'Team Leadership (Main Node)' : `Team ${section.leader.name} (${section.leader.designation})`}
                            </div>
                        </div>

                        {/* Grid Content */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

                            {/* 1. THE LEADER CARD */}
                            <div className={cn(
                                "flex items-center justify-between p-4 border rounded-xl transition-all group relative overflow-hidden",
                                section.leader.isHandler ? "bg-primary/5 border-primary/20 shadow-sm" : "bg-background border-border"
                            )}>
                                <div className={cn(
                                    "absolute top-0 right-0 px-2 py-0.5 text-[10px] font-bold uppercase rounded-bl-lg",
                                    section.leader.isHandler ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                                )}>
                                    {section.leader.isHandler ? "Team Handler" : "Reporting Lead"}
                                </div>

                                <div className="flex items-center gap-3">
                                    <div className={cn(
                                        "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm",
                                        section.leader.isHandler ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                                    )}>
                                        {section.leader.name.charAt(0)}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-1.5">
                                            <p className="font-bold text-sm text-foreground">{section.leader.name}</p>
                                            {section.leader.isHandler && <ShieldCheck size={12} className="text-primary" />}
                                        </div>
                                        <p className="text-xs text-muted-foreground">{section.leader.designation}</p>
                                        <p className="text-[10px] text-muted-foreground mt-0.5">{section.leader.mobile || section.leader.mobileNo}</p>
                                    </div>
                                </div>

                                {/* Add Button for THIS Leader */}
                                <button
                                    onClick={() => setAddMemberContext({
                                        managerId: section.leader._id,
                                        managerName: section.leader.name,
                                        managerDesignation: section.leader.designation
                                    })}
                                    className="p-2.5 bg-blue-700 text-white rounded-lg shadow-md hover:bg-blue-800 transition-all active:scale-95 z-10"
                                    title="Add New Member"
                                >
                                    <Plus size={20} />
                                </button>
                            </div>

                            {/* 2. DIRECT REPORTS */}
                            {section.subordinates.map(sub => (
                                <div key={sub._id} className="flex items-center justify-between p-4 bg-yellow-50 border border-yellow-200 rounded-xl shadow-sm hover:shadow-md transition-all group relative">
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
                                            <p className="text-[10px] text-muted-foreground mt-0.5">{sub.mobileNo}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-1">
                                        <button
                                            onClick={() => setAddMemberContext({
                                                managerId: sub._id,
                                                managerName: sub.name,
                                                managerDesignation: sub.designation
                                            })}
                                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                            title="Add Team Under Member"
                                        >
                                            <Plus size={16} />
                                        </button>

                                        <button
                                            onClick={() => handleRemoveMember(sub._id)}
                                            className="p-2 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                                            title="Remove Member"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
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
                title={addMemberContext ? `Add Member to ${addMemberContext.managerName}'s Team` : "Add Member"}
                maxWidth="max-w-xl"
            >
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
                                placeholder="Search by Name..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-9 pr-4 py-3 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                autoFocus
                            />
                        </div>

                        <div className="max-h-[350px] overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                            {filteredEmployees.map(emp => (
                                <div
                                    key={emp._id}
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
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-2 text-muted-foreground group-hover:text-primary transition-colors">
                                        <ArrowLeft size={16} className="rotate-180" />
                                    </div>
                                </div>
                            ))}
                            {filteredEmployees.length === 0 && (
                                <div className="text-center py-8">
                                    <p className="text-sm text-muted-foreground">No eligible employees found.</p>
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
                            <p className="text-sm text-muted-foreground font-medium mt-1">{selectedMember._id}</p>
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
