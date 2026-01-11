import React from 'react';
import { User, Phone, MapPin, ChevronRight, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import StatusBadge from '../../../components/ui/StatusBadge';
import EmptyState from '../../../components/ui/EmptyState';

const TeamListSection = ({ team }) => {
    const navigate = useNavigate();

    const handleViewProfile = (id) => {
        // Navigate to the same route with new ID - this will trigger a re-render/reload
        navigate(`/employee/profile/${id}`);
    };

    if (!team || team.length === 0) {
        return (
            <div className="bg-card border border-border rounded-xl shadow-sm p-6">
                <EmptyState
                    icon={User}
                    title="No Team Members"
                    description="This manager has no team members assigned currently."
                    variant="default"
                />
            </div>
        );
    }

    return (
        <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="p-4 border-b border-border bg-muted/10 flex items-center justify-between">
                <h3 className="font-bold flex items-center gap-2 text-lg">
                    <User size={20} className="text-primary" />
                    Reporting Team Members
                </h3>
                <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded-full">
                    {team.length} Members
                </span>
            </div>
            <div className="divide-y divide-border">
                {team.map((member) => (
                    <div
                        key={member._id || member.id}
                        className="p-4 flex flex-col sm:flex-row items-center justify-between hover:bg-muted/30 transition-all cursor-pointer group"
                        onClick={() => handleViewProfile(member._id || member.id)}
                    >
                        <div className="flex items-center gap-4 w-full sm:w-auto">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/10 to-primary/20 flex items-center justify-center text-primary font-bold text-lg shadow-sm group-hover:scale-110 transition-transform">
                                {member.name?.charAt(0)}
                            </div>
                            <div>
                                <h4 className="font-bold text-foreground group-hover:text-primary transition-colors">{member.name}</h4>
                                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground mt-1">
                                    <span className="bg-muted px-2 py-0.5 rounded-md text-foreground font-semibold border border-border uppercase tracking-wide">
                                        {member.designation}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Phone size={12} className="text-blue-500" /> {member.mobileNo}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Mail size={12} className="text-orange-500" /> {member.mailId || 'No Email'}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 mt-3 sm:mt-0 w-full sm:w-auto justify-between sm:justify-end">
                            <div className="flex items-center gap-2">
                                {member.location?.district && (
                                    <span className="flex items-center gap-1 text-xs text-muted-foreground bg-muted/50 px-2 py-1 rounded-lg">
                                        <MapPin size={12} /> {member.location.district}
                                    </span>
                                )}
                                <StatusBadge status={member.isActive ? 'Active' : 'Inactive'} className="text-xs" />
                            </div>
                            <button
                                className="p-2 bg-primary/5 rounded-full text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all"
                            >
                                <ChevronRight size={18} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TeamListSection;
