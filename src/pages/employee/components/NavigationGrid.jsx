import React from 'react';
import { ShoppingCart, Briefcase, ChevronRight, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Card from '../../../components/ui/Card';

const NavigationGrid = ({ id, isAM, isSO, canSeeStock, stockCount, inwardCount, hasTeam, teamCount, onTeamClick }) => {
    const navigate = useNavigate();

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Orders Navigation Card */}


                {/* Stock Navigation Card */}
                {canSeeStock && (
                    <Card
                        onClick={() => navigate(`/employee/${id}/stock`)}
                        className="p-6 cursor-pointer group hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500">
                            <Briefcase size={80} className="text-primary" />
                        </div>
                        <div className="relative z-10 flex items-center justify-between">
                            <div className="space-y-4 flex-1">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                        <Briefcase size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-foreground">My Stock</h3>
                                        <p className="text-sm font-medium text-muted-foreground tracking-tight">Manage your local inventory</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 pt-1">
                                    <div className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[10px] font-black uppercase tracking-wider border border-emerald-100">
                                        {stockCount} Products
                                    </div>
                                    <div className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-[10px] font-black uppercase tracking-wider border border-indigo-100">
                                        {inwardCount} In-Transit
                                    </div>
                                </div>
                            </div>
                            <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-all">
                                <ChevronRight size={20} />
                            </div>
                        </div>
                    </Card>
                )}
                {/* Team Navigation Card */}
                {hasTeam && (
                    <Card
                        onClick={() => {
                            if (onTeamClick) onTeamClick();
                            const element = document.getElementById('team-section');
                            if (element) element.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="p-6 cursor-pointer group hover:border-violet-500/50 hover:shadow-xl hover:shadow-violet-500/5 transition-all duration-300 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500">
                            <Users size={80} className="text-violet-600" />
                        </div>
                        <div className="relative z-10 flex items-center justify-between">
                            <div className="space-y-4 flex-1">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-2xl bg-violet-50 flex items-center justify-center text-violet-600 group-hover:bg-violet-600 group-hover:text-white transition-all duration-300">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-foreground">My Team</h3>
                                        <p className="text-sm font-medium text-muted-foreground tracking-tight">Manage your team members</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 pt-1">
                                    <div className="px-3 py-1 bg-violet-50 text-violet-600 rounded-lg text-[10px] font-black uppercase tracking-wider border border-violet-100">
                                        {teamCount || 0} Members
                                    </div>
                                    <div className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[10px] font-black uppercase tracking-wider border border-emerald-100">
                                        Active
                                    </div>
                                </div>
                            </div>
                            <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:bg-violet-600 group-hover:border-violet-600 group-hover:text-white transition-all">
                                <ChevronRight size={20} />
                            </div>
                        </div>
                    </Card>
                )}
            </div>


        </div >
    );
};

export default NavigationGrid;
