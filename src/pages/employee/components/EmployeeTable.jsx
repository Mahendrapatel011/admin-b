import React from 'react';
import { Smartphone, Mail, Eye, Edit2, Trash2 } from 'lucide-react';
import DataTable from '../../../components/ui/DataTable';
import StatusBadge from '../../../components/ui/StatusBadge';

/**
 * EmployeeTable - Renders the data table for employees
 * 
 * @component
 */
const EmployeeTable = ({
    employees,
    role,
    searchTerm,
    onSearchChange,
    currentPage,
    onPageChange,
    pageSize,
    onPageSizeChange,
    onViewDetail,
    onEdit,
    onDelete,
    selectedDesignation,
    onDesignationChange,
    designationOptions,
    selectedStatus,
    onStatusChange
}) => {
    const columns = [
        {
            header: 'Employee',
            cell: (row) => (
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold shadow-sm border border-primary/20">
                        {row.name.charAt(0)}
                    </div>
                    <div>
                        <div className="font-bold text-foreground">{row.name}</div>
                        <div className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">ID: EMP-{row.id}</div>
                    </div>
                </div>
            )
        },
        {
            header: 'Contact Network',
            cell: (row) => (
                <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs font-bold text-foreground/70">
                        <Smartphone size={14} className="text-primary/60" />
                        {row.mobile}
                    </div>
                    <div className="flex items-center gap-2 text-xs font-bold text-foreground/70">
                        <Mail size={14} className="text-primary/60" />
                        {row.email}
                    </div>
                </div>
            )
        },
        {
            header: 'Designation',
            cell: (row) => (
                <StatusBadge status={row.designation} variant="primary" />
            )
        },
        ...((role === 'Sales Officer' || role === 'Area Manager') ? [
            {
                header: 'Line Manager / Contact Number',
                cell: (row) => (
                    <div className="space-y-0.5">
                        <div className="text-sm font-bold text-foreground">{row.reportingManager}</div>
                        <div className="text-xs text-muted-foreground flex items-center gap-1">
                            <Smartphone size={10} />
                            {row.reportingManagerMobile || 'N/A'}
                        </div>
                    </div>
                )
            },
            {
                header: 'Total Seals / Point',
                cell: (row) => (
                    <div className="space-y-1">
                        <div className="text-sm font-bold text-foreground flex items-center gap-2">
                            {row.salesActual || '₹0'} <span className="text-xs text-muted-foreground font-normal">/ {row.salesTarget || '₹0'}</span>
                        </div>
                        <div className="text-[10px] font-bold px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-lg w-fit">
                            {row.points || 0} Points
                        </div>
                    </div>
                )
            },
            {
                header: 'Operational Area',
                accessor: 'territory',
                className: 'text-sm font-bold text-muted-foreground'
            }
        ] : []),
        {
            header: 'Status',
            cell: (row) => (
                <StatusBadge
                    status={row.status}
                    variant={row.status === 'Active' ? 'success' : 'danger'}
                />
            )
        },
        {
            header: 'Actions',
            className: 'text-right',
            cell: (row) => (
                <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                        onClick={() => onViewDetail(row.id)}
                        className="p-2 h-9 w-9 rounded-xl hover:bg-primary/10 text-primary transition-all flex items-center justify-center"
                        title="View Dashboard"
                    >
                        <Eye size={16} />
                    </button>
                    <button
                        onClick={() => onEdit(row)}
                        className="p-2 h-9 w-9 rounded-xl hover:bg-primary/10 text-primary transition-all flex items-center justify-center"
                    >
                        <Edit2 size={16} />
                    </button>
                    <button
                        onClick={() => onDelete(row.id)}
                        className="p-2 h-9 w-9 rounded-xl hover:bg-destructive/10 text-destructive transition-all flex items-center justify-center"
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
            )
        }
    ];

    return (
        <DataTable
            columns={columns}
            data={employees}
            searchValue={searchTerm}
            onSearchChange={onSearchChange}
            searchPlaceholder={`Search ${role.toLowerCase()}s by name, ID or location...`}
            filters={
                <div className="flex gap-2">
                    {designationOptions && designationOptions.length > 0 && (
                        <select
                            value={selectedDesignation}
                            onChange={(e) => onDesignationChange(e.target.value)}
                            className="h-10 px-3 py-2 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 min-w-[200px]"
                        >
                            {designationOptions.map(option => (
                                <option key={option} value={option}>{option}</option>
                            ))}
                        </select>
                    )}
                    <select
                        value={selectedStatus}
                        onChange={(e) => onStatusChange(e.target.value)}
                        className="h-10 px-3 py-2 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 min-w-[150px]"
                    >
                        <option value="All">All Status</option>
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                    </select>
                </div>
            }
            pagination={{
                currentPage,
                totalPages: 1,
                pageSize,
                onPageChange,
                onPageSizeChange,
                totalEntries: employees.length,
                startEntry: employees.length > 0 ? 1 : 0,
                endEntry: employees.length
            }}
        />
    );
};

export default EmployeeTable;
