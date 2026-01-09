import React from 'react';
import { Clock, CheckCircle, User, History } from 'lucide-react';
import Card from '../../../components/ui/Card';

/**
 * LeaveStats - Renders a dashboard of summary metrics for leave management
 * 
 * @component
 */
const LeaveStats = ({ pendingCount }) => {
    return (
        <Card className="p-0 border-border overflow-hidden">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-border">
                <div className="p-6 bg-amber-50/10">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-600 shadow-sm">
                            <Clock size={24} />
                        </div>
                        <div>
                            <p className="text-[10px] font-black uppercase text-amber-600 tracking-widest leading-none mb-1.5">Pending Requests</p>
                            <h3 className="text-3xl font-black text-amber-700 leading-none">
                                {pendingCount}
                            </h3>
                        </div>
                    </div>
                </div>

                <div className="p-6 bg-emerald-50/10">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600 shadow-sm">
                            <CheckCircle size={24} />
                        </div>
                        <div>
                            <p className="text-[10px] font-black uppercase text-emerald-600 tracking-widest leading-none mb-1.5">Approved Month</p>
                            <h3 className="text-3xl font-black text-emerald-700 leading-none">12</h3>
                        </div>
                    </div>
                </div>

                <div className="p-6 bg-rose-50/10">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-rose-100 flex items-center justify-center text-rose-600 shadow-sm">
                            <User size={24} />
                        </div>
                        <div>
                            <p className="text-[10px] font-black uppercase text-rose-600 tracking-widest leading-none mb-1.5">Leaves Today</p>
                            <h3 className="text-3xl font-black text-rose-700 leading-none">4</h3>
                        </div>
                    </div>
                </div>

                <div className="p-6 bg-primary/5">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-sm">
                            <History size={24} />
                        </div>
                        <div>
                            <p className="text-[10px] font-black uppercase text-primary tracking-widest leading-none mb-1.5">Org. Attendance</p>
                            <h3 className="text-3xl font-black text-primary leading-none">94%</h3>
                        </div>
                    </div>
                </div>
            </div>
        </Card>
    );
};

export default LeaveStats;
