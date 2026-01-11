import React, { useState, useEffect } from 'react';
import {
    UserPlus, Smartphone, MapPin, Eye, Edit2,
    Trash2, Users
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import FarmerListAnalytics from './components/FarmerListAnalytics';
import FarmerListModals from './components/FarmerListModals';
import QuickActionButton from '../../components/ui/QuickActionButton';
import DataTable from '../../components/ui/DataTable';
import StatusBadge from '../../components/ui/StatusBadge';
import {
    VISITS_SUMMARY,
    DEMOS_SUMMARY
} from './mockData';
import { farmerAPI, visitAPI, demoAPI } from '../../services/api';

const calculateMonthlyGrowth = (farmers) => {
    const monthlyData = {};
    farmers.forEach(f => {
        if (f.createdAt) {
            const date = new Date(f.createdAt);
            const monthKey = date.toLocaleString('default', { month: 'short' });
            monthlyData[monthKey] = (monthlyData[monthKey] || 0) + 1;
        }
    });

    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentMonth = new Date().getMonth();
    const last6Months = [];
    for (let i = 5; i >= 0; i--) {
        const monthIndex = (currentMonth - i + 12) % 12;
        const monthName = months[monthIndex];
        last6Months.push({
            month: monthName,
            value: monthlyData[monthName] || 0
        });
    }
    return last6Months;
};

const calculateTypeDistribution = (farmers) => {
    const typeCount = {};
    farmers.forEach(f => {
        const type = f.type || 'Regular';
        typeCount[type] = (typeCount[type] || 0) + 1;
    });

    const total = farmers.length || 1;
    const colors = ['bg-slate-400', 'bg-emerald-400', 'bg-amber-400', 'bg-primary'];
    return Object.entries(typeCount).map(([label, count], index) => ({
        label,
        count,
        percentage: Math.round((count / total) * 100),
        color: colors[index % colors.length]
    }));
};

const FarmerList = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(50);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isVisitsModalOpen, setIsVisitsModalOpen] = useState(false);
    const [isDemosModalOpen, setIsDemosModalOpen] = useState(false);
    const [farmers, setFarmers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [visitStats, setVisitStats] = useState([]);
    const [demoStats, setDemoStats] = useState([]);

    const fetchFarmers = async () => {
        try {
            setIsLoading(true);
            const data = await farmerAPI.getAll();
            const farmersArray = Array.isArray(data) ? data : data?.data || data?.farmers || [];
            const apiFarmers = farmersArray.map(f => ({
                id: f._id || f.id,
                name: f.farmerName || '',
                fatherName: f.farmerFatherName || '',
                mobile: f.mobileNumber || '',
                whatsapp: f.whatsappNumber || '',
                email: f.email || '',
                village: f.address?.village || f.address?.city || '',
                tehsil: f.address?.tehsil || '',
                district: f.address?.district || '',
                state: f.address?.state || '',
                pincode: f.address?.pincode || '',
                fullAddress: f.address?.fullAddress || '',
                registeredBy: f.reference || 'Self',
                registeredByType: f.referenceId ? 'officer' : 'self',
                land: f.sizeOfLand ? `${f.sizeOfLand} Acres` : 'N/A',
                crops: f.crops || [],
                type: f.type || 'Regular',
                status: f.status === 'Block' ? 'Blocked' : (f.status || 'Active'),
                profileImage: f.profileImage || '',
                createdAt: f.createdAt,
                ...f
            }));
            setFarmers(apiFarmers);
            console.log("✅ Farmers loaded:", apiFarmers.length);
        } catch (error) {
            console.error("❌ Failed to fetch farmers", error);
            setFarmers([]);
        } finally {
            setIsLoading(false);
        }
    };

    const fetchVisitStats = async () => {
        try {
            const data = await visitAPI.getFarmerVisitCount();
            const visitsArray = Array.isArray(data) ? data : data?.data || [];
            setVisitStats(visitsArray);
            console.log("✅ Visit stats loaded:", visitsArray.length);
        } catch (error) {
            console.error("❌ Failed to fetch visit stats", error);
            setVisitStats(VISITS_SUMMARY);
        }
    };

    const fetchDemoStats = async () => {
        try {
            const data = await demoAPI.getFarmerCount();
            const demosArray = Array.isArray(data) ? data : data?.data || [];
            setDemoStats(demosArray);
            console.log("✅ Demo stats loaded:", demosArray.length);
        } catch (error) {
            console.error("❌ Failed to fetch demo stats", error);
            setDemoStats(DEMOS_SUMMARY);
        }
    };

    const handleDeleteFarmer = async (farmerId) => {
        if (!window.confirm('Are you sure you want to delete this farmer?')) return;
        try {
            await farmerAPI.delete(farmerId);
            setFarmers(prev => prev.filter(f => f.id !== farmerId));
            console.log("✅ Farmer deleted:", farmerId);
        } catch (error) {
            console.error("❌ Failed to delete farmer", error);
            alert('Failed to delete farmer');
        }
    };

    useEffect(() => {
        fetchFarmers();
        fetchVisitStats();
        fetchDemoStats();
    }, []);

    useEffect(() => {
        if (location.state?.openAddModal) {
            setIsAddModalOpen(true);
            window.history.replaceState({}, document.title);
        }
    }, [location]);

    const filteredFarmers = farmers.filter(f => {
        const matchesSearch =
            (f.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (f.mobile || '').includes(searchTerm) ||
            (f.village || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (f.tehsil || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (f.id || '').toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'All' || 
            (statusFilter === 'Blocked' && f.status === 'Blocked') ||
            (statusFilter === 'Active' && f.status !== 'Block' && f.status !== 'Blocked' && f.status !== 'Inactive') ||
            (statusFilter === 'Inactive' && f.status === 'Inactive');
        return matchesSearch && matchesStatus;
    });

    const totalPages = Math.ceil(filteredFarmers.length / pageSize) || 1;
    const startIndex = (currentPage - 1) * pageSize;
    const paginatedFarmers = filteredFarmers.slice(startIndex, startIndex + pageSize);

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8 pb-8">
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

            <FarmerListAnalytics
                totalFarmers={farmers.length}
                activeFarmers={farmers.filter(f => f.status !== 'Block' && f.status !== 'Inactive').length}
                inactiveFarmers={farmers.filter(f => f.status === 'Block' || f.status === 'Inactive').length}
                onStatusFilterChange={setStatusFilter}
                onVisitsClick={() => setIsVisitsModalOpen(true)}
                onDemosClick={() => setIsDemosModalOpen(true)}
                monthlyGrowth={calculateMonthlyGrowth(farmers)}
                typeDistribution={calculateTypeDistribution(farmers)}
            />

            <DataTable
                title="Farmer Records"
                searchValue={searchTerm}
                onSearchChange={setSearchTerm}
                searchPlaceholder="Search by name, mobile, village, ID..."
                isLoading={isLoading}
                filters={
                    <select
                        className="bg-background border border-border rounded-lg px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="All">All Status</option>
                        <option value="Active">Active</option>
                        <option value="Blocked">Blocked</option>
                        <option value="Inactive">Inactive</option>
                    </select>
                }
                columns={[
                    {
                        header: "Farmer Id",
                        accessor: "id",
                        className: "font-semibold text-primary",
                        cellClassName: "font-medium text-foreground/80",
                        cell: (row) => (
                            <span className="text-xs font-mono">{row.id?.slice(-8) || 'N/A'}</span>
                        )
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
                            const currentUser = { role: 'Admin', name: 'Admin User' };
                            let canSeeMobile = false;
                            if (['Admin', 'Sub-Admin'].includes(currentUser.role)) {
                                canSeeMobile = true;
                            } else if (['AM', 'SO'].includes(currentUser.role)) {
                                if (row.registeredBy === currentUser.name) {
                                    canSeeMobile = true;
                                }
                            }
                            const displayMobile = canSeeMobile
                                ? row.mobile
                                : `${'X'.repeat((row.mobile || '').length - 2)}${(row.mobile || '').slice(-2)}`;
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
                                {row.village}{row.tehsil ? `, ${row.tehsil}` : ''}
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
                                <button 
                                    onClick={() => navigate(`/farmer/edit/${row.id}`)}
                                    className="p-2 rounded-lg hover:bg-primary/10 text-primary transition-colors"
                                >
                                    <Edit2 size={16} />
                                </button>
                                <button 
                                    onClick={() => handleDeleteFarmer(row.id)}
                                    className="p-2 rounded-lg hover:bg-destructive/10 text-destructive transition-colors"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        )
                    }
                ]}
                data={paginatedFarmers}
                onRowClick={(row) => navigate(`/farmer/profile/${row.id}`)}
                emptyIcon={Users}
                pagination={{
                    currentPage: currentPage,
                    totalPages: totalPages,
                    pageSize: pageSize,
                    onPageChange: setCurrentPage,
                    onPageSizeChange: (size) => {
                        setPageSize(size);
                        setCurrentPage(1);
                    },
                    totalEntries: filteredFarmers.length,
                    startEntry: filteredFarmers.length > 0 ? startIndex + 1 : 0,
                    endEntry: Math.min(startIndex + pageSize, filteredFarmers.length)
                }}
            />

            <FarmerListModals
                isAddModalOpen={isAddModalOpen}
                setIsAddModalOpen={setIsAddModalOpen}
                isVisitsModalOpen={isVisitsModalOpen}
                setIsVisitsModalOpen={setIsVisitsModalOpen}
                isDemosModalOpen={isDemosModalOpen}
                setIsDemosModalOpen={setIsDemosModalOpen}
                visitsHistory={visitStats.length > 0 ? visitStats : VISITS_SUMMARY}
                demosHistory={demoStats.length > 0 ? demoStats : DEMOS_SUMMARY}
                onFarmerAdded={async () => {
                    await fetchFarmers();
                    if (location.state?.returnTo) {
                        setTimeout(() => {
                            navigate(location.state.returnTo);
                        }, 500);
                    }
                }}
            />
        </div>
    );
};

export default FarmerList;