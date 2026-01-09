import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldPlus, UserPlus, Users } from 'lucide-react';

// Components
import PageHeader from '../../components/ui/PageHeader';
import EmployeeStats from './components/EmployeeStats';
import EmployeeTable from './components/EmployeeTable';
import EmployeeModals from './components/EmployeeModals';

// Mock Data
import { MOCK_EMPLOYEES } from './mockData';

/**
 * EmployeeList - Displays and manages a list of employees for a specific role
 * Orchestrates sub-components for role-based workforce management.
 * 
 * @component
 * @param {Object} props
 * @param {string} props.role - The role to filter/display (e.g., 'Sales Officer', 'Area Manager')
 */
const EmployeeList = ({ role }) => {
    const [isModalsOpen, setIsModalsOpen] = useState(false);
    const [formMode, setFormMode] = useState('full');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedDesignation, setSelectedDesignation] = useState('All');
    const [selectedStatus, setSelectedStatus] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(50);
    const navigate = useNavigate();

    // Role-specific filtering
    const roleBasedEmployees = useMemo(() => {
        if (!role) return MOCK_EMPLOYEES;
        // If role is 'Manager', show all employees EXCEPT Sales Officer and Area Manager
        if (role === 'Manager') {
            return MOCK_EMPLOYEES.filter(emp =>
                emp.designation !== 'Sales Officer' &&
                emp.designation !== 'Area Manager'
            );
        }
        return MOCK_EMPLOYEES.filter(emp => emp.designation === role);
    }, [role]);

    // Unique designations for filter
    const designationOptions = useMemo(() => {
        if (role !== 'Manager') return [];
        const designations = new Set(roleBasedEmployees.map(e => e.designation));
        return ['All', ...Array.from(designations)];
    }, [role, roleBasedEmployees]);

    // Search and Filter logic
    const filteredEmployees = useMemo(() => {
        return roleBasedEmployees.filter(emp => {
            const matchesSearch = (
                emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                emp.mobile.includes(searchTerm.toLowerCase()) ||
                emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                emp.designation.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (emp.reportingManager && emp.reportingManager.toLowerCase().includes(searchTerm.toLowerCase())) ||
                (emp.territory && emp.territory.toLowerCase().includes(searchTerm.toLowerCase()))
            );

            const matchesDesignation = selectedDesignation === 'All' || emp.designation === selectedDesignation;
            const matchesStatus = selectedStatus === 'All' || emp.status === selectedStatus;

            return matchesSearch && matchesDesignation && matchesStatus;
        });
    }, [searchTerm, selectedDesignation, selectedStatus, roleBasedEmployees]);

    const handleOpenForm = (mode) => {
        setFormMode(mode);
        setIsModalsOpen(true);
    };

    const handleViewDashboard = (id) => navigate(`/employee/profile/${id}`);
    const handleEdit = (employee) => {
        console.log('Editing employee:', employee);
        handleOpenForm('full');
    };
    const handleDelete = (id) => {
        if (window.confirm('Delete this employee record?')) {
            console.log('Deleting employee ID:', id);
        }
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-8 space-y-8">
            <PageHeader
                title={`${role} Management`}
                description={`Comprehensive directory and status tracking for all ${role.toLowerCase()}s.`}
                actions={[
                    {
                        icon: ShieldPlus,
                        label: "Quick Create",
                        variant: "outline",
                        onClick: () => handleOpenForm('simplified')
                    },
                    {
                        icon: UserPlus,
                        label: "Register Employee",
                        variant: "primary",
                        onClick: () => handleOpenForm('full')
                    }
                ]}
            />

            {/* Metrics Row */}
            <EmployeeStats role={role} employees={roleBasedEmployees} />

            {/* Main Data Table */}
            <EmployeeTable
                employees={filteredEmployees}
                role={role}
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                currentPage={currentPage}
                onPageChange={setCurrentPage}
                pageSize={pageSize}
                onPageSizeChange={setPageSize}
                onViewDetail={handleViewDashboard}
                onEdit={handleEdit}
                onDelete={handleDelete}
                selectedDesignation={selectedDesignation}
                onDesignationChange={setSelectedDesignation}
                designationOptions={designationOptions}
                selectedStatus={selectedStatus}
                onStatusChange={setSelectedStatus}
            />

            {/* Form Modals */}
            <EmployeeModals
                isOpen={isModalsOpen}
                onClose={() => setIsModalsOpen(false)}
                formMode={formMode}
                role={role}
                onSubmit={() => setIsModalsOpen(false)}
            />
        </div >
    );
};

export default EmployeeList;
