import React from 'react';
import { Clock, CheckCircle, User, History } from 'lucide-react';
import Card from '../../../components/ui/Card';

/**
 * LeaveStats - Renders a dashboard of summary metrics for leave management
 * 
 * @component
 */
const LeaveStats = ({ pendingCount, approvedMonthCount, leavesTodayCount, requests = [] }) => {
    // If exact counts aren't passed, but the requests list is, we can calculate them
    const pCount = pendingCount !== undefined ? pendingCount : requests.filter(r => r.status === 'Pending').length;

    const aMonthCount = approvedMonthCount !== undefined ? approvedMonthCount : requests.filter(r => {
        const isApproved = r.status === 'Approved';
        if (!isApproved) return false;
        const date = new Date(r.startDate || r.from);
        const now = new Date();
        return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
    }).length;

    const tTodayCount = leavesTodayCount !== undefined ? leavesTodayCount : requests.filter(r => {
        if (r.status !== 'Approved') return false;
        const from = new Date(r.startDate || r.from);
        const to = new Date(r.endDate || r.to);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return today >= from && today <= to;
    }).length;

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
                                {pCount}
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
                            <h3 className="text-3xl font-black text-emerald-700 leading-none">
                                {aMonthCount}
                            </h3>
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
                            <h3 className="text-3xl font-black text-rose-700 leading-none">
                                {tTodayCount}
                            </h3>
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
