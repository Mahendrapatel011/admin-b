import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Phone, Mail, MapPin, Search, Plus, Trash2, Check, X } from 'lucide-react';
import { teamAPI, salesOfficerAPI, designationAPI } from '../../services/api';
import Input from '../../components/ui/Input';
import Modal from '../../components/ui/Modal';

const TeamSettings = () => {
    const navigate = useNavigate();
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [employees, setEmployees] = useState([]);
    const [designations, setDesignations] = useState([]);

    // Form State
    const [teamForm, setTeamForm] = useState({
        teamName: '',
        handlerName: '',
        handlerId: '',
        handlerDesignation: ''
    });

    const [teams, setTeams] = useState([]);

    React.useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [empRes, desRes, teamRes] = await Promise.all([
                salesOfficerAPI.getAll(),
                designationAPI.getAll(),
                teamAPI.getAll()
            ]);

            if (empRes.success) {
                setEmployees((empRes.response || empRes.data || []).map(e => ({
                    id: e._id,
                    name: e.name,
                    mobile: e.mobileNo,
                    designation: e.designation
                })));
            }
            if (desRes.success) setDesignations(desRes.response || desRes.data || []);

            if (teamRes.success) {
                const mappedTeams = (teamRes.data || []).map(t => ({
                    id: t._id,
                    teamName: t.name,
                    handlerName: t.handler?.name || 'Unknown',
                    handlerId: t.handler?._id,
                    handlerDesignation: t.handler?.designation || 'N/A',
                    handlerMobile: t.handler?.mobileNo || 'N/A',
                    status: t.status
                }));
                setTeams(mappedTeams);
            }
        } catch (error) {
            console.error("Failed to load team data", error);
        }
    };

    const getRoleColor = (role) => {
        if (!role) return 'text-gray-600 bg-gray-50 border-gray-100';
        if (role.includes('Manager')) return 'text-purple-600 bg-purple-50 border-purple-100';
        if (role.includes('Sales')) return 'text-blue-600 bg-blue-50 border-blue-100';
        return 'text-emerald-600 bg-emerald-50 border-emerald-100';
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                name: teamForm.teamName,
                handler: teamForm.handlerId,
                status: 'Active'
            };
            await teamAPI.create(payload);

            // Reset and close
            setTeamForm({
                teamName: '',
                handlerName: '',
                handlerId: '',
                handlerDesignation: ''
            });
            setIsCreateModalOpen(false);
            loadData();
            alert("Team created successfully!");
        } catch (error) {
            console.error("Create Team Failed", error);
            alert("Failed to create team: " + (error.response?.data?.message || error.message));
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-black text-foreground tracking-tight">Team Settings</h1>
                    <p className="text-muted-foreground mt-1">Manage your team members and their configurations</p>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto">
                    <div className="relative flex-1 md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                        <input
                            type="text"
                            placeholder="Search team..."
                            className="w-full pl-9 pr-4 py-2 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                        />
                    </div>
                    <button
                        onClick={() => setIsCreateModalOpen(true)}
                        className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-xl font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all active:scale-95 whitespace-nowrap"
                    >
                        <Plus size={18} />
                        Create Team
                    </button>
                </div>
            </div>

            {/* Team Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {teams.map((team) => (
                    <div
                        key={team.id}
                        onClick={() => navigate(`/settings/team/${team.id}`, { state: { team } })}
                        className="bg-card border border-border rounded-2xl p-5 shadow-sm hover:shadow-md transition-all group relative overflow-hidden cursor-pointer active:scale-[0.98]"
                    >

                        <div className="flex items-start gap-4 mb-4">
                            <div className="flex flex-col gap-2">
                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-black text-lg shrink-0">
                                    {team.teamName.charAt(0)}
                                </div>
                                <span className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider text-center ${getRoleColor(team.handlerDesignation)}`}>
                                    {team.handlerDesignation}
                                </span>
                            </div>
                            <div className="min-w-0 pt-1">
                                <h3 className="font-bold text-xl text-foreground truncate">{team.teamName}</h3>
                            </div>
                        </div>

                        <div>
                            <p className="text-sm text-muted-foreground mb-4">Handler: <span className="font-bold text-foreground">{team.handlerName}</span></p>

                            <div className="space-y-2.5">
                                <div className="flex items-center gap-2 text-sm text-foreground/80">
                                    <Phone size={14} className="text-muted-foreground" />
                                    <span>{team.handlerMobile}</span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-5 pt-4 border-t border-border flex items-center justify-between">
                            <div className="flex items-center gap-1.5">
                                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                                <span className="text-xs font-medium text-muted-foreground">Active</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {teams.length === 0 && (
                <div className="text-center py-20">
                    <p className="text-muted-foreground">No teams created yet.</p>
                </div>
            )}

            {/* Create Team Modal */}
            <Modal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                title="Create New Team"
                maxWidth="max-w-2xl"
            >
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* 1. Team Basic Info */}
                    <div className="space-y-4">
                        <Input
                            label="Team Name"
                            placeholder="e.g. Alpha Sales Team"
                            value={teamForm.teamName}
                            onChange={(e) => setTeamForm({ ...teamForm, teamName: e.target.value })}
                            required
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-foreground/80">
                                    Handler Designation <span className="text-destructive">*</span>
                                </label>
                                <select
                                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                                    value={teamForm.handlerDesignation}
                                    onChange={(e) => setTeamForm({
                                        ...teamForm,
                                        handlerDesignation: e.target.value,
                                        handlerId: '',
                                        handlerName: ''
                                    })}
                                    required
                                >
                                    <option value="">Select Designation</option>
                                    {designations.map(d => (
                                        <option key={d._id || d.id} value={d.name}>{d.name}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-foreground/80">
                                    Select Handler <span className="text-destructive">*</span>
                                </label>
                                <select
                                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none disabled:opacity-50"
                                    value={teamForm.handlerId}
                                    onChange={(e) => {
                                        const selectedEmp = employees.find(emp => emp.id === e.target.value);
                                        setTeamForm({
                                            ...teamForm,
                                            handlerId: e.target.value,
                                            handlerName: selectedEmp ? selectedEmp.name : ''
                                        });
                                    }}
                                    required
                                    disabled={!teamForm.handlerDesignation}
                                >
                                    <option value="">
                                        {teamForm.handlerDesignation
                                            ? 'Select Employee'
                                            : 'Select Designation First'}
                                    </option>
                                    {teamForm.handlerDesignation && employees
                                        .filter(e => e.designation === teamForm.handlerDesignation)
                                        .map(e => (
                                            <option key={e.id} value={e.id}>{e.name} ({e.id})</option>
                                        ))
                                    }
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-4 border-t border-border">
                        <button
                            type="button"
                            onClick={() => setIsCreateModalOpen(false)}
                            className="flex-1 px-4 py-2.5 border border-border rounded-xl font-bold text-sm hover:bg-muted transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-4 py-2.5 bg-primary text-primary-foreground rounded-xl font-bold text-sm shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all"
                        >
                            Create Team
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default TeamSettings;
