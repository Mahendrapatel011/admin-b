import React, { useState, useMemo } from 'react';
import { Search as SearchIcon } from 'lucide-react';
import { cn } from '../../lib/utils';

// Components
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import LeaveStats from './components/LeaveStats';
import LeaveTable from './components/LeaveTable';
import LeaveHistoryModal from './components/LeaveHistoryModal';

// Mock Data
import { MOCK_LEAVE_REQUESTS, MOCK_LEAVE_RECORDS_BY_ID } from './mockData';

/**
 * BrowseLeaves - Management of employee leave applications
 * Orchestrates sub-components for reviewing and processing leave requests.
 * 
 * @component
 * @returns {JSX.Element} BrowseLeaves page component
 */
const BrowseLeaves = () => {
    const [requests, setRequests] = useState(MOCK_LEAVE_REQUESTS);
    const [statusFilter, setStatusFilter] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);

    // Filtering logic
    const filteredRequests = useMemo(() => {
        return requests.filter(req => {
            const matchesStatus = statusFilter === 'All' || req.status === statusFilter;
            const matchesSearch = req.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                req.employeeId.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesStatus && matchesSearch;
        });
    }, [requests, statusFilter, searchQuery]);

    const handleAction = (id, newStatus) => {
        setRequests(prev => prev.map(req =>
            req.id === id ? { ...req, status: newStatus } : req
        ));
    };

    const handleOpenHistory = (req) => {
        setSelectedEmployee({
            id: req.employeeId,
            name: req.name,
            role: req.role,
            history: MOCK_LEAVE_RECORDS_BY_ID[req.employeeId] || []
        });
        setIsHistoryModalOpen(true);
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-8">
            <PageHeader
                title="Personnel Leave Control"
                description="Consolidated portal for auditing and processing organizational leave applications."
            />

            {/* Attendance & Leave Quick Stats */}
            <LeaveStats pendingCount={requests.filter(r => r.status === 'Pending').length} />

            <Card className="p-6 border-border/60 shadow-xl shadow-primary/[0.02]">
                {/* Control Bar: Filters & Search */}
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

                {/* Requests Data Table */}
                <LeaveTable
                    requests={filteredRequests}
                    onAction={handleAction}
                    onOpenHistory={handleOpenHistory}
                />
            </Card>

            {/* Employee Audit Trail Modal */}
            <LeaveHistoryModal
                isOpen={isHistoryModalOpen}
                onClose={() => setIsHistoryModalOpen(false)}
                employee={selectedEmployee}
            />
        </div>
    );
};

export default BrowseLeaves;
