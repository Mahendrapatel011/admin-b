import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    ArrowLeft, Calendar, User, Clock,
    Filter, Download, RefreshCcw, Info, Settings, ShieldCheck
} from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import DataTable from '../../components/ui/DataTable';

const MOCK_ACTIVITY = Array(35).fill(null).map((_, i) => ({
    id: i + 1,
    date: new Date(Date.now() - i * 3600000 * 4).toLocaleDateString('en-IN', {
        day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
    }),
    action: i % 4 === 0 ? 'Stock Update' : (i % 4 === 1 ? 'Manager Assigned' : (i % 4 === 2 ? 'Details Edited' : 'Security Audit')),
    module: i % 4 === 0 ? 'Inventory' : (i % 4 === 1 ? 'Management' : (i % 4 === 2 ? 'Profile' : 'System')),
    performedBy: i % 2 === 0 ? 'Admin (dinesh.b)' : 'System Cron',
    details: i % 4 === 0 ? 'Inward 50 Bags of Fertilizer' : (i % 4 === 1 ? 'New manager Rajesh Kumar assigned' : 'Address updated to Phase 2'),
    impact: i % 4 === 0 ? 'Stock Balanced' : 'Hierarchy Updated'
}));

const ActivityLogs = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [searchTerm, setSearchTerm] = useState('');

    // Filtering & Pagination Logic
    const filteredActivity = MOCK_ACTIVITY.filter(row =>
        row.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row.performedBy.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row.details.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalPages = Math.ceil(filteredActivity.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentData = filteredActivity.slice(startIndex, startIndex + itemsPerPage);

    // Columns
    const columns = [
        {
            header: 'Date & Time',
            accessor: 'date',
            cellClassName: 'text-muted-foreground whitespace-nowrap'
        },
        {
            header: 'Action',
            accessor: 'action',
            cell: (row) => (
                <div className="flex items-center gap-2">
                    <span className={`p-1.5 rounded-md ${row.action === 'Stock Update' ? 'bg-emerald-50 text-emerald-600' :
                        row.action === 'Manager Assigned' ? 'bg-blue-50 text-blue-600' :
                            row.action === 'Details Edited' ? 'bg-amber-50 text-amber-600' : 'bg-purple-50 text-purple-600'
                        }`}>
                        {row.action === 'Stock Update' ? <RefreshCcw size={14} /> :
                            row.action === 'Manager Assigned' ? <User size={14} /> :
                                row.action === 'Details Edited' ? <Settings size={14} /> : <ShieldCheck size={14} />}
                    </span>
                    <span className="font-bold text-foreground">{row.action}</span>
                </div>
            )
        },
        { header: 'Performed By', accessor: 'performedBy', cellClassName: 'font-medium' },
        {
            header: 'Details',
            accessor: 'details',
            cellClassName: 'text-muted-foreground'
        },
        {
            header: 'Impact',
            accessor: 'impact',
            cell: (row) => (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground italic">
                    <Info size={12} />
                    {row.impact}
                </span>
            )
        }
    ];

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Header */}
            <div>
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-4 transition-colors font-medium"
                >
                    <ArrowLeft size={16} />
                    <span>Back to Godown</span>
                </button>
                <PageHeader
                    title="Activity Logs"
                    description={`Complete history of changes and audits for Godown #${id}`}
                    actions={[
                        { label: "Download CSV", icon: Download, variant: "outline", onClick: () => alert('Downloading...') }
                    ]}
                />
            </div>

            {/* Main Content */}
            <DataTable
                title="System Activity Logs"
                columns={columns}
                data={currentData}
                searchPlaceholder="Search logs..."
                searchValue={searchTerm}
                onSearchChange={setSearchTerm}
                pagination={{
                    currentPage: currentPage,
                    totalPages: totalPages,
                    onPageChange: setCurrentPage,
                    pageSize: itemsPerPage,
                    onPageSizeChange: setItemsPerPage,
                    totalEntries: filteredActivity.length,
                    startEntry: startIndex + 1,
                    endEntry: Math.min(startIndex + itemsPerPage, filteredActivity.length)
                }}
            />
        </div>
    );
};

export default ActivityLogs;
