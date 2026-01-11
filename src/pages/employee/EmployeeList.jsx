import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldPlus, UserPlus } from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader';
import EmployeeStats from './components/EmployeeStats';
import EmployeeTable from './components/EmployeeTable';
import EmployeeModals from './components/EmployeeModals';
import { salesOfficerAPI } from '../../services/api';

const EmployeeList = ({ role }) => {
    const [employees, setEmployees] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isModalsOpen, setIsModalsOpen] = useState(false);
    const [formMode, setFormMode] = useState('full');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedDesignation, setSelectedDesignation] = useState('All');
    const [selectedStatus, setSelectedStatus] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(50);
    const [editingEmployee, setEditingEmployee] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        loadEmployees();
    }, [role]);

    const loadEmployees = async () => {
        setIsLoading(true);
        try {
            const response = await salesOfficerAPI.getAll();
            if (response.success) {
                const allEmployees = (response.response || []).map(emp => ({
                    id: emp._id,
                    name: emp.name,
                    mobile: emp.mobileNo,
                    email: emp.mailId,
                    designation: emp.designation,
                    status: emp.isActive ? 'Active' : 'Inactive',
                    reportingManager: emp.reportingManagerName || 'N/A',
                    territory: emp.location?.fullAddress || emp.location?.district || 'N/A'
                }));
                setEmployees(allEmployees);
            }
        } catch (error) {
            console.error("Failed to load employees:", error);
            setEmployees([]);
        } finally {
            setIsLoading(false);
        }
    };

    const roleBasedEmployees = useMemo(() => {
        if (!role) return employees;

        if (role === 'Manager') {
            return employees.filter(emp =>
                emp.designation !== 'SO' &&
                emp.designation !== 'AM'
            );
        }

        if (role === 'Area Manager') {
            return employees.filter(emp => emp.designation === 'AM');
        }

        if (role === 'Sales Officer') {
            return employees.filter(emp => emp.designation === 'SO');
        }

        return employees.filter(emp => emp.designation === role);
    }, [role, employees]);

    const designationOptions = useMemo(() => {
        if (role !== 'Manager') return [];
        const designations = new Set(roleBasedEmployees.map(e => e.designation));
        return ['All', ...Array.from(designations)];
    }, [role, roleBasedEmployees]);

    const filteredEmployees = useMemo(() => {
        return roleBasedEmployees.filter(emp => {
            const matchesSearch = (
                (emp.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                (emp.mobile || '').includes(searchTerm.toLowerCase()) ||
                (emp.email || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                (emp.designation || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                (emp.reportingManager || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                (emp.territory || '').toLowerCase().includes(searchTerm.toLowerCase())
            );
            const matchesDesignation = selectedDesignation === 'All' || emp.designation === selectedDesignation;
            const matchesStatus = selectedStatus === 'All' || emp.status === selectedStatus;
            return matchesSearch && matchesDesignation && matchesStatus;
        });
    }, [searchTerm, selectedDesignation, selectedStatus, roleBasedEmployees]);

    const handleOpenForm = (mode, employee = null) => {
        setFormMode(mode);
        setEditingEmployee(employee);
        setIsModalsOpen(true);
    };

    const handleViewDashboard = (id) => navigate(`/employee/profile/${id}`);

    const handleEdit = (employee) => {
        handleOpenForm('full', employee);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this employee?')) return;

        try {
            const response = await salesOfficerAPI.delete();
            if (response.success) {
                loadEmployees();
            }
        } catch (error) {
            console.error("Failed to delete employee:", error);
            alert("Failed to delete employee: " + (error.response?.data?.message || error.message));
        }
    };

    const handleFormSubmit = async (formData) => {
        try {
            if (editingEmployee) {
                await salesOfficerAPI.updateProfile(formData);
                console.log("✅ Employee updated");
            } else {
                await salesOfficerAPI.register(formData);
                console.log("✅ Employee registered");
            }
            setIsModalsOpen(false);
            setEditingEmployee(null);
            loadEmployees();
        } catch (error) {
            console.error("❌ Failed to save employee:", error);
            alert("Failed to save employee: " + (error.response?.data?.message || error.message));
        }
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-8 space-y-8">
            <PageHeader
                title={`${role} Management`}
                description={`Comprehensive directory and status tracking for all ${(role || '').toLowerCase()}s.`}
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

            <EmployeeStats role={role} employees={roleBasedEmployees} />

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
                isLoading={isLoading}
            />

            <EmployeeModals
                isOpen={isModalsOpen}
                onClose={() => { setIsModalsOpen(false); setEditingEmployee(null); }}
                formMode={formMode}
                role={role}
                employee={editingEmployee}
                onSubmit={handleFormSubmit}
            />
        </div>
    );
};

export default EmployeeList;