import React from 'react';
import { Eye, Edit3, Trash2, User, MapPin } from 'lucide-react';
import DataTable from '../../../components/ui/DataTable';
import StatusBadge from '../../../components/ui/StatusBadge';
import ActionButton from '../../../components/ui/ActionButton';
import { cn } from '../../../lib/utils';

const ComplaintTable = ({
    complaints,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    pagination,
    onView,
    onUpdate,
    onDelete,
    onClearFilters,
    showCreator = true,
    showHandler = true
}) => {
    const allColumns = [
        {
            header: 'Complaint ID',
            cell: (row) => (
                <span className="font-mono text-sm font-black text-primary">{row.id}</span>
            )
        },
        {
            header: 'Created By',
            cell: (row) => (
                <div className="flex flex-col">
                    <span className="font-bold text-sm text-foreground">{row.creator}</span>
                    <span className="text-[10px] text-muted-foreground uppercase font-black">{row.category}</span>
                </div>
            )
        },
        {
            header: 'Type',
            cell: (row) => (
                <div className="flex flex-col">
                    <span className="text-sm font-bold text-foreground">{row.type}</span>
                    <span className={cn(
                        "text-[9px] w-fit px-1.5 py-0.5 rounded-md uppercase font-black mt-0.5",
                        row.priority === 'High' ? "bg-rose-100 text-rose-700" :
                            row.priority === 'Medium' ? "bg-amber-100 text-amber-700" : "bg-blue-100 text-blue-700"
                    )}>{row.priority} Priority</span>
                </div>
            )
        },
        {
            header: 'Date',
            accessor: 'date',
            className: 'text-sm font-bold text-muted-foreground'
        },
        {
            header: 'Handler',
            cell: (row) => (
                <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-foreground">{row.handler}</span>
                </div>
            )
        },
        {
            header: 'Location',
            cell: (row) => (
                <div className="flex items-center">
                    {row.lat && row.lng ? (
                        <a
                            href={`https://www.google.com/maps?q=${row.lat},${row.lng}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/5 text-primary hover:bg-primary/10 rounded-lg border border-primary/20 transition-all font-bold text-[10px] uppercase tracking-widest group"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <MapPin size={14} className="group-hover:scale-110 transition-transform" />
                            View Map
                        </a>
                    ) : (
                        <span className="text-[10px] font-black text-muted-foreground/50 uppercase italic tracking-widest">N/A</span>
                    )}
                </div>
            )
        },
        {
            header: 'Status',
            cell: (row) => (
                <StatusBadge
                    status={row.status}
                    variant={row.status === 'Resolved' ? 'success' : 'warning'}
                />
            )
        },
        {
            header: 'Actions',
            className: 'text-right',
            cell: (row) => (
                <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ActionButton
                        icon={Eye}
                        onClick={(e) => { e.stopPropagation(); onView(row); }}
                        className="p-2 h-9 w-9"
                        variant="ghost"
                        title="View Details"
                    />
                    <ActionButton
                        icon={Edit3}
                        onClick={(e) => { e.stopPropagation(); onUpdate(row); }}
                        className="p-2 h-9 w-9"
                        variant="ghost"
                        title="Update Status"
                    />
                    <ActionButton
                        icon={Trash2}
                        onClick={(e) => { e.stopPropagation(); onDelete(row.id); }}
                        className="p-2 h-9 w-9 text-destructive hover:bg-destructive/10"
                        variant="ghost"
                        title="Delete"
                    />
                </div>
            )
        }
    ];

    const columns = allColumns.filter(col => {
        if (col.header === 'Created By' && !showCreator) return false;
        if (col.header === 'Handler' && !showHandler) return false;
        return true;
    });

    return (
        <DataTable
            columns={columns}
            data={complaints}
            searchValue={searchQuery}
            onSearchChange={setSearchQuery}
            searchPlaceholder="Search by ID, Name or Type..."
            filters={(
                <>
                    <select
                        className="bg-background border border-border rounded-xl px-4 py-2 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary/20"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="All">All Status</option>
                        <option value="Pending">Pending</option>
                        <option value="Resolved">Resolved</option>
                    </select>
                    {(searchQuery || statusFilter !== 'All') && (
                        <button
                            onClick={onClearFilters}
                            className="text-xs font-black text-primary hover:underline px-2 uppercase tracking-tight"
                        >
                            Clear Filters
                        </button>
                    )}
                </>
            )}
            pagination={pagination}
        />
    );
};

export default ComplaintTable;
