import React, { useState, useEffect } from 'react';
import {
    UserPlus, Smartphone, MapPin, Eye, Edit2,
    Trash2, Users
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Components
import FarmerListAnalytics from './components/FarmerListAnalytics';
import FarmerListModals from './components/FarmerListModals';
import QuickActionButton from '../../components/ui/QuickActionButton';
import DataTable from '../../components/ui/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';

// Mock Data
import {
    MOCK_FARMERS_LIST,
    TYPE_DISTRIBUTION,
    MONTHLY_GROWTH,
    VISITS_SUMMARY,
    DEMOS_SUMMARY
} from './mockData';
import { farmerAPI } from '../../services/api';

/**
 * FarmerList - Core farmer management interface
 */
const FarmerList = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(50);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isVisitsModalOpen, setIsVisitsModalOpen] = useState(false);
    const [isDemosModalOpen, setIsDemosModalOpen] = useState(false);

    const [farmers, setFarmers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const fetchFarmers = async () => {
        try {
            setIsLoading(true);
            const data = await farmerAPI.getAllFarmers();
            // Data mapping based on API response
            // Assuming API returns array or { farmers: [...] }
            // Mapping backend fields to frontend table expectation
            const apiFarmers = (Array.isArray(data) ? data : data.farmers || []).map(f => ({
                id: f._id || f.id || 'N/A', // Adjust ID field
                name: f.farmerName,
                mobile: f.mobileNumber,
                village: f.address?.village || f.address?.city || '',
                tehsil: f.address?.tehsil || '',
                registeredBy: f.reference || 'Admin', // Default or map from backend
                registeredByType: 'self', // Logic needed?
                land: `${f.sizeOfLand} Acres`,
                type: 'Regular', // Logic needed?
                status: 'Active', // Logic needed?
                ...f
            }));
            setFarmers(apiFarmers);
        } catch (error) {
            console.error("Failed to fetch farmers", error);
            setFarmers(MOCK_FARMERS_LIST); // Fallback to mock
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchFarmers();
    }, []);

    const filteredFarmers = farmers.filter(f => {
        const matchesSearch =
            (f.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (f.mobile || '').includes(searchTerm) ||
            (f.village || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (f.tehsil || '').toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus = statusFilter === 'All' || f.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8 pb-8">
            {/* Header with Quick Actions */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">Farmer Management</h1>
                    <p className="text-muted-foreground text-lg">Complete overview of your farmer network and activities.</p>
                </div>
                <div className="flex flex-wrap gap-3">
                    <QuickActionButton
                        icon={UserPlus}
                        label="Add New Farmer"
                        variant="primary"
                        onClick={() => setIsAddModalOpen(true)}
                    />

                </div>
            </div>

            {/* Analytics Section */}
            <FarmerListAnalytics
                onStatusFilterChange={setStatusFilter}
                onVisitsClick={() => setIsVisitsModalOpen(true)}
                onDemosClick={() => setIsDemosModalOpen(true)}
                monthlyGrowth={MONTHLY_GROWTH}
                typeDistribution={TYPE_DISTRIBUTION}
            />

            {/* Farmer List Table Section */}
            <DataTable
                title="Farmer Records"
                searchValue={searchTerm}
                onSearchChange={setSearchTerm}
                searchPlaceholder="Search by name, mobile, village..."
                filters={
                    <select
                        className="bg-background border border-border rounded-lg px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="All">All Status</option>
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                    </select>
                }
                columns={[
                    {
                        header: "Farmer Id",
                        accessor: "id",
                        className: "font-semibold text-primary",
                        cellClassName: "font-medium text-foreground/80"
                    },
                    {
                        header: "Farmer Name",
                        cell: (row) => (
                            <div className="font-semibold text-foreground">{row.name}</div>
                        )
                    },
                    {
                        header: "Registered By",
                        cell: (row) => (
                            <StatusBadge
                                status={row.registeredBy}
                                variant={row.registeredByType === 'self' ? 'purple' : 'info'}
                            />
                        )
                    },
                    {
                        header: "Mobile Info",
                        cell: (row) => {
                            // Mock Auth Context - Reverted to Admin for viewing
                            const currentUser = { role: 'Admin', name: 'Admin User' };

                            let canSeeMobile = false;

                            // 1. Admin & Sub-Admin see EVERYTHING
                            if (['Admin', 'Sub-Admin'].includes(currentUser.role)) {
                                canSeeMobile = true;
                            }
                            // 2. AM & SO see ONLY their OWN farmers
                            else if (['AM', 'SO'].includes(currentUser.role)) {
                                if (row.registeredBy === currentUser.name) {
                                    canSeeMobile = true;
                                }
                            }

                            const displayMobile = canSeeMobile
                                ? row.mobile
                                : `${'X'.repeat(row.mobile.length - 2)}${row.mobile.slice(-2)}`;

                            return (
                                <div className="flex items-center gap-2 text-sm text-foreground/70">
                                    <Smartphone size={14} className="text-primary/60" />
                                    {displayMobile}
                                </div>
                            );
                        }
                    },
                    {
                        header: "Location",
                        cell: (row) => (
                            <div className="flex items-center gap-2 text-sm text-foreground/70">
                                <MapPin size={14} className="text-primary/60" />
                                {row.village}, {row.tehsil}
                            </div>
                        )
                    },
                    {
                        header: "Land Size",
                        accessor: "land",
                        cellClassName: "font-medium text-foreground/80"
                    },
                    {
                        header: "Farmer Type",
                        accessor: "type",
                        cell: (row) => (
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${row.type === 'Platinum' ? 'bg-primary/20 text-primary border border-primary/20' :
                                row.type === 'Gold' ? 'bg-amber-100 text-amber-700 border border-amber-200' :
                                    row.type === 'Silver' ? 'bg-slate-100 text-slate-700 border border-slate-200' :
                                        'bg-muted text-muted-foreground'
                                }`}>
                                {row.type || 'Regular'}
                            </span>
                        )
                    },
                    {
                        header: "Status",
                        cell: (row) => (
                            <StatusBadge
                                status={row.status}
                                variant={row.status === 'Active' ? 'success' : 'danger'}
                            />
                        )
                    },
                    {
                        header: "Actions",
                        className: "text-right",
                        cell: (row) => (
                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity" onClick={(e) => e.stopPropagation()}>
                                <button
                                    onClick={() => navigate(`/farmer/profile/${row.id}`)}
                                    className="p-2 rounded-lg hover:bg-primary/10 text-primary transition-colors"
                                    title="View Profile"
                                >
                                    <Eye size={16} />
                                </button>
                                <button className="p-2 rounded-lg hover:bg-primary/10 text-primary transition-colors">
                                    <Edit2 size={16} />
                                </button>
                                <button className="p-2 rounded-lg hover:bg-destructive/10 text-destructive transition-colors">
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        )
                    }
                ]}
                data={filteredFarmers}
                onRowClick={(row) => navigate(`/farmer/profile/${row.id}`)}
                emptyIcon={Users}
                pagination={{
                    currentPage: currentPage,
                    totalPages: 1,
                    pageSize: pageSize,
                    onPageChange: setCurrentPage,
                    onPageSizeChange: setPageSize,
                    totalEntries: MOCK_FARMERS_LIST.length,
                    startEntry: 1,
                    endEntry: MOCK_FARMERS_LIST.length
                }}
            />

            <FarmerListModals
                isAddModalOpen={isAddModalOpen}
                setIsAddModalOpen={setIsAddModalOpen}
                isVisitsModalOpen={isVisitsModalOpen}
                setIsVisitsModalOpen={setIsVisitsModalOpen}
                isDemosModalOpen={isDemosModalOpen}
                setIsDemosModalOpen={setIsDemosModalOpen}
                visitsHistory={VISITS_SUMMARY}
                demosHistory={DEMOS_SUMMARY}
            />
        </div>
    );
};

export default FarmerList;
