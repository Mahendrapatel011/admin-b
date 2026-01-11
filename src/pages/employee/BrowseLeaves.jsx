import React, { useState, useMemo, useEffect } from 'react';
import { Search as SearchIcon } from 'lucide-react';
import { cn } from '../../lib/utils';

import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import LeaveStats from './components/LeaveStats';
import LeaveTable from './components/LeaveTable';
import LeaveHistoryModal from './components/LeaveHistoryModal';

import { leaveAPI } from '../../services/api';

const BrowseLeaves = () => {
    const [requests, setRequests] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [statusFilter, setStatusFilter] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);

    useEffect(() => {
        fetchLeaves();
    }, []);

    const fetchLeaves = async () => {
        setIsLoading(true);
        try {
            const res = await leaveAPI.getAll();
            if (res.success) {
                setRequests(res.data || []);
            }
        } catch (error) {
            console.error("Failed to fetch leaves:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const filteredRequests = useMemo(() => {
        return requests.filter(req => {
            const matchesStatus = statusFilter === 'All' || req.status === statusFilter;

            const employee = req.employee || {};
            const name = employee.name || req.name || '';
            const empId = employee.employeeId || req.employeeId || '';

            const matchesSearch = name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                empId.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesStatus && matchesSearch;
        });
    }, [requests, statusFilter, searchQuery]);

    const handleAction = async (id, newStatus) => {
        try {
            const res = await leaveAPI.update(id, newStatus);
            if (res.success) {
                setRequests(prev => prev.map(req =>
                    (req._id === id || req.id === id) ? { ...req, status: newStatus } : req
                ));
            }
        } catch (error) {
            console.error("Failed to update leave status:", error);
            alert("Failed to update status");
        }
    };

    const handleOpenHistory = (req) => {
        const employee = req.employee || {};
        const empId = employee.employeeId || req.employeeId;
        const name = employee.name || req.name;
        const role = employee.designation || req.role;

        // Get all leaves for this specific employee from our current list
        const history = requests.filter(r => {
            const rEmpId = r.employee?.employeeId || r.employeeId;
            return rEmpId === empId;
        }).map(h => ({
            id: h._id || h.id,
            from: h.startDate || h.from,
            to: h.endDate || h.to,
            days: h.daysCount || h.days,
            status: h.status,
            reason: h.reason
        }));

        setSelectedEmployee({
            id: empId,
            name: name,
            role: role,
            history: history
        });
        setIsHistoryModalOpen(true);
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-8">
            <PageHeader
                title="Personnel Leave Control"
                description="Consolidated portal for auditing and processing organizational leave applications."
            />

            <LeaveStats requests={requests} />

            <Card className="p-6 border-border/60 shadow-xl shadow-primary/[0.02]">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                    <div className="flex flex-wrap gap-2">
                        {['All', 'Pending', 'Approved', 'Rejected'].map(status => (
                            <button
                                key={status}
                                onClick={() => setStatusFilter(status)}
                                className={cn(
                                    "px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border",
                                    statusFilter === status
                                        ? "bg-primary text-white border-primary shadow-lg shadow-primary/20 scale-105"
                                        : "bg-background text-muted-foreground border-border hover:border-primary/40 hover:text-primary"
                                )}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                    <div className="relative w-full md:w-80 group">
                        <Input
                            placeholder="Search by name or employee ID..."
                            icon={SearchIcon}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-muted/30 border-none h-11 text-xs font-bold focus:ring-2 focus:ring-primary/20 transition-all"
                        />
                    </div>
                </div>

                {isLoading ? (
                    <div className="py-20 text-center">
                        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                        <p className="text-xs text-muted-foreground font-black uppercase tracking-widest">Loading Leaves...</p>
                    </div>
                ) : (
                    <LeaveTable
                        requests={filteredRequests}
                        onAction={handleAction}
                        onOpenHistory={handleOpenHistory}
                    />
                )}
            </Card>

            <LeaveHistoryModal
                isOpen={isHistoryModalOpen}
                onClose={() => setIsHistoryModalOpen(false)}
                employee={selectedEmployee}
            />
        </div>
    );
};

export default BrowseLeaves;
