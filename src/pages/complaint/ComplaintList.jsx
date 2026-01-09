import React, { useState } from 'react';
import { Plus, AlertCircle, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

// Components
import PageHeader from '../../components/ui/PageHeader';
import ComplaintStats from './components/ComplaintStats';
import ComplaintTable from './components/ComplaintTable';
import ComplaintAddModal from './components/ComplaintAddModal';
import ComplaintDetailModal from './components/ComplaintDetailModal';
import ComplaintUpdateModal from './components/ComplaintUpdateModal';

// Mock Data
const MOCK_COMPLAINTS = [
    { id: 'CMP001', type: 'Product Issue', product: 'Super Grow Fertilizer', creator: 'Rajesh Kumar (SO101)', creatorId: 'SO101', date: '2024-01-02', status: 'Pending', priority: 'High', description: 'Bags damaged during transit.', lat: '23.0225', lng: '72.5714', handler: 'Amit Shah (AM)' },
    { id: 'CMP002', type: 'Delivery Delay', product: 'Wheat Seeds', creator: 'Sunita Sharma (SO102)', creatorId: 'SO102', date: '2023-12-28', status: 'Resolved', priority: 'Medium', description: 'Delivery was late by 3 days.', lat: '22.3072', lng: '70.8022', handler: 'Vikram Sarabhai (ZO)' },
    { id: 'CMP003', type: 'Payment Issue', product: 'Pesticide X', creator: 'Amit Patel (AM201)', creatorId: 'AM201', date: '2024-01-03', status: 'Pending', priority: 'High', description: 'Payment made but not reflected in app.', lat: null, lng: null, handler: 'Finance Team' },
    { id: 'CMP004', type: 'Quality Concern', product: 'Growth Booster', creator: 'Suresh Singh (Farmer)', creatorId: 'F1001', date: '2023-12-25', status: 'In Progress', priority: 'Low', description: 'Results not as expected.', lat: '21.1702', lng: '72.8311', handler: 'Rakesh Roshan (Scientist)' },
    { id: 'CMP005', type: 'Product Issue', product: 'Urea Gold', creator: 'Rajesh Kumar (SO101)', creatorId: 'SO101', date: '2023-12-20', status: 'Resolved', priority: 'Medium', description: 'Packaging issue.', lat: '23.0111', lng: '72.5222', handler: 'Logistics Team' },
    { id: 'CMP006', type: 'Stock Issue', product: 'Nano Urea', creator: 'Vijay Verma (SO103)', creatorId: 'SO103', date: '2024-01-01', status: 'In Progress', priority: 'High', description: 'Stock mismatch in godown.', lat: '23.2300', lng: '72.6300', handler: 'Warehouse Mgr.' },
    { id: 'CMP007', type: 'App Bug', product: 'App', creator: 'Amit Patel (AM201)', creatorId: 'AM201', date: '2023-12-30', status: 'Resolved', priority: 'Low', description: 'Unable to view team attendance.', lat: null, lng: null, handler: 'Tech Support' },
];

/**
 * ComplaintList - Complaint tracking and management
 * Orchestrates specialized components for cross-persona issue resolution.
 * 
 * @component
 */
const ComplaintList = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const filterId = searchParams.get('employeeId');
    const filterScope = searchParams.get('scope');

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [selectedComplaint, setSelectedComplaint] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(50);

    // Normalize mock data
    const complaints = MOCK_COMPLAINTS;

    const statsData = {
        total: complaints.length,
        pending: complaints.filter(c => c.status === 'Pending').length,
        resolved: complaints.filter(c => c.status === 'Resolved').length
    };

    // Filter Logic
    const filteredComplaints = complaints.filter(complaint => {
        // 1. Text Search
        const searchLower = searchQuery.toLowerCase();
        const matchesSearch =
            complaint.id.toLowerCase().includes(searchLower) ||
            complaint.creator.toLowerCase().includes(searchLower) ||
            complaint.type.toLowerCase().includes(searchLower);

        // 2. Status Filter
        const matchesStatus = statusFilter === 'All' || complaint.status === statusFilter;

        // 3. Employee Context Filter (from URL)
        let matchesContext = true;
        if (filterId) {
            if (filterScope === 'team') {
                // For AM Team view, we ideally check hierarchy. 
                // For Mock: Show complaints by AM (self) OR generic team members (SO101, SO102, SO103)
                // In real app: backend handles this naturally.
                matchesContext = complaint.creatorId === filterId || ['SO101', 'SO102', 'SO103'].includes(complaint.creatorId);
            } else {
                // Individual view: Strict match
                matchesContext = complaint.creatorId === filterId;
            }
        }

        return matchesSearch && matchesStatus && matchesContext;
    });

    const handleClearFilters = () => {
        setSearchQuery('');
        setStatusFilter('All');
        setSearchParams({}); // Clear URL params
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8 pb-8">
            <PageHeader
                title="Complaint Management"
                description="Track and resolve issues from Farmers and Employees."
                actions={[
                    { icon: Plus, label: "New Complaint", variant: "primary", onClick: () => setIsAddModalOpen(true) }
                ]}
            />

            {filterId && (
                <div className="flex items-center gap-2 px-4 py-2 bg-primary/5 border border-primary/20 rounded-lg text-sm text-primary animate-in fade-in slide-in-from-top-2">
                    <span className="font-bold">Filtered View:</span>
                    <span>Showing complaints for <span className="font-black">{filterId}</span> ({filterScope === 'team' ? 'Team View' : 'Individual View'})</span>
                    <button onClick={handleClearFilters} className="ml-auto p-1 hover:bg-primary/10 rounded-full transition-colors"><X size={16} /></button>
                </div>
            )}

            {/* Statistics Component */}
            <ComplaintStats
                {...statsData}
                statusFilter={statusFilter}
                onFilterChange={setStatusFilter}
            />

            {/* List Table Component */}
            <ComplaintTable
                complaints={filteredComplaints}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                statusFilter={statusFilter}
                setStatusFilter={setStatusFilter}
                onView={(c) => { setSelectedComplaint(c); setIsViewModalOpen(true); }}
                onUpdate={(c) => { setSelectedComplaint(c); setIsUpdateModalOpen(true); }}
                onDelete={() => { if (window.confirm('Delete this record?')) { /* Logic */ } }}
                onClearFilters={handleClearFilters}
                pagination={{
                    currentPage,
                    totalPages: 1,
                    pageSize,
                    onPageChange: setCurrentPage,
                    onPageSizeChange: setPageSize,
                    totalEntries: filteredComplaints.length,
                    startEntry: filteredComplaints.length > 0 ? 1 : 0,
                    endEntry: filteredComplaints.length
                }}
            />

            {/* All Specialists Modals */}
            <ComplaintAddModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
            />

            <ComplaintDetailModal
                isOpen={isViewModalOpen}
                onClose={() => setIsViewModalOpen(false)}
                complaint={selectedComplaint}
                onUpdateStatus={() => setIsUpdateModalOpen(true)}
            />

            <ComplaintUpdateModal
                isOpen={isUpdateModalOpen}
                onClose={() => setIsUpdateModalOpen(false)}
                complaint={selectedComplaint}
            />
        </div>
    );
};

export default ComplaintList;
