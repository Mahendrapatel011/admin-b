import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Plus, Search, Globe, Ban, ShieldAlert, RefreshCw, Loader2 } from 'lucide-react';

// Components
import LocationStats from './components/LocationStats';
import LocationTable from './components/LocationTable';
import LocationModal from './components/LocationModal';
import Pagination from '../../components/ui/Pagination';

// API
import { farmerAPI, salesOfficerAPI, locationAPI } from '../../services/api';

/**
 * LocationList - Master data for administrative locations
 * Extracts locations from:
 * - All Farmers (address field)
 * - All Employees (SalesOfficer, Manager, Area Manager, etc. - location field)
 * Same locations are merged and count is incremented automatically
 */
const LocationList = ({ level = 'state' }) => {
    // State
    const [locations, setLocations] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState(null);
    
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(50);

    const [formData, setFormData] = useState({
        state: '',
        district: '',
        tehsil: '',
        name: '',
        postOffice: '',
        pincode: ''
    });

    // Dropdown options extracted from farmer data
    const [dropdownOptions, setDropdownOptions] = useState({
        states: [],
        districts: [],
        tehsils: [],
        villages: []
    });

    // Raw farmer data for filtering
    const [allFarmers, setAllFarmers] = useState([]);

    const hasFetched = useRef(false);

    // Config
    const config = {
        state: { title: 'State', parent: null, placeholder: 'Enter State Name' },
        district: { title: 'District', parent: 'state', placeholder: 'Enter District Name' },
        tehsil: { title: 'Tehsil', parent: 'district', placeholder: 'Enter Tehsil Name' },
        village: { title: 'Village/City', parent: 'tehsil', placeholder: 'Enter Village/City Name' },
    };

    const { title } = config[level] || config.state;

    const extractLocationsFromFarmers = useCallback((farmers) => {
        const locationMap = new Map();
        const statesSet = new Set();
        const districtsMap = new Map();
        const tehsilsMap = new Map();
        const villagesMap = new Map();
        
        farmers.forEach((farmer) => {
            const addr = farmer.address || {};
            
            if (!addr.state && !addr.district) return;
            
            if (addr.state) {
                statesSet.add(addr.state);
            }
            
            if (addr.state && addr.district) {
                if (!districtsMap.has(addr.state)) {
                    districtsMap.set(addr.state, new Set());
                }
                districtsMap.get(addr.state).add(addr.district);
            }
            
            if (addr.district && addr.tehsil) {
                if (!tehsilsMap.has(addr.district)) {
                    tehsilsMap.set(addr.district, new Set());
                }
                tehsilsMap.get(addr.district).add(addr.tehsil);
            }
            
            if (addr.tehsil && (addr.village || addr.city)) {
                if (!villagesMap.has(addr.tehsil)) {
                    villagesMap.set(addr.tehsil, new Set());
                }
                villagesMap.get(addr.tehsil).add(addr.village || addr.city);
            }
            
            const key = `${(addr.state || '').toLowerCase()}|${(addr.district || '').toLowerCase()}|${(addr.tehsil || '').toLowerCase()}|${((addr.village || addr.city || '').toLowerCase())}|${(addr.postOffice || '').toLowerCase()}|${addr.pincode || ''}`;
            
            if (!locationMap.has(key) && (addr.state || addr.district)) {
                locationMap.set(key, {
                    id: `loc-farmer-${farmer._id || Date.now()}`,
                    state: addr.state || '',
                    district: addr.district || '',
                    tehsil: addr.tehsil || '',
                    name: addr.village || addr.city || '',
                    postOffice: addr.postOffice || '',
                    pincode: addr.pincode || '',
                    count: 1,
                    status: 'Active',
                    firstAdded: farmer.createdAt || new Date().toISOString()
                });
            } else if (locationMap.has(key)) {
                const existing = locationMap.get(key);
                existing.count++;
            }
        });
        
        const states = Array.from(statesSet).sort();
        
        return {
            locations: Array.from(locationMap.values()),
            states,
            districtsMap,
            tehsilsMap,
            villagesMap
        };
    }, []);

    const extractLocationsFromSalesOfficers = useCallback((salesOfficers) => {
        const locationMap = new Map();
        const statesSet = new Set();
        const districtsMap = new Map();
        const tehsilsMap = new Map();
        const villagesMap = new Map();
        
        salesOfficers.forEach((officer) => {
            const loc = officer.location || {};
            
            if (!loc.state && !loc.district) return;
            
            if (loc.state) {
                statesSet.add(loc.state);
            }
            
            if (loc.state && loc.district) {
                if (!districtsMap.has(loc.state)) {
                    districtsMap.set(loc.state, new Set());
                }
                districtsMap.get(loc.state).add(loc.district);
            }
            
            if (loc.district && loc.tehsil) {
                if (!tehsilsMap.has(loc.district)) {
                    tehsilsMap.set(loc.district, new Set());
                }
                tehsilsMap.get(loc.district).add(loc.tehsil);
            }
            
            if (loc.tehsil && loc.city) {
                if (!villagesMap.has(loc.tehsil)) {
                    villagesMap.set(loc.tehsil, new Set());
                }
                villagesMap.get(loc.tehsil).add(loc.city);
            }
            
            const key = `${(loc.state || '').toLowerCase()}|${(loc.district || '').toLowerCase()}|${(loc.tehsil || '').toLowerCase()}|${(loc.city || '').toLowerCase()}|${(loc.postOffice || '').toLowerCase()}|${loc.pincode || ''}`;
            
            if (!locationMap.has(key) && (loc.state || loc.district)) {
                locationMap.set(key, {
                    id: `loc-officer-${officer._id || Date.now()}`,
                    state: loc.state || '',
                    district: loc.district || '',
                    tehsil: loc.tehsil || '',
                    name: loc.city || '',
                    postOffice: loc.postOffice || '',
                    pincode: loc.pincode || '',
                    count: 1,
                    status: 'Active',
                    firstAdded: officer.createdAt || new Date().toISOString()
                });
            } else if (locationMap.has(key)) {
                const existing = locationMap.get(key);
                existing.count++;
            }
        });
        
        const states = Array.from(statesSet).sort();
        
        return {
            locations: Array.from(locationMap.values()),
            states,
            districtsMap,
            tehsilsMap,
            villagesMap
        };
    }, []);

    const mergeLocationData = useCallback((farmerData, officerData) => {
        const mergedMap = new Map();
        const statesSet = new Set();
        const districtsMap = new Map();
        const tehsilsMap = new Map();
        const villagesMap = new Map();
        
        [...farmerData.locations, ...officerData.locations].forEach((loc) => {
            const key = `${(loc.state || '').toLowerCase()}|${(loc.district || '').toLowerCase()}|${(loc.tehsil || '').toLowerCase()}|${(loc.name || '').toLowerCase()}|${(loc.postOffice || '').toLowerCase()}|${loc.pincode || ''}`;
            
            if (!mergedMap.has(key)) {
                mergedMap.set(key, { ...loc });
                if (loc.state) statesSet.add(loc.state);
                if (loc.state && loc.district) {
                    if (!districtsMap.has(loc.state)) districtsMap.set(loc.state, new Set());
                    districtsMap.get(loc.state).add(loc.district);
                }
                if (loc.district && loc.tehsil) {
                    if (!tehsilsMap.has(loc.district)) tehsilsMap.set(loc.district, new Set());
                    tehsilsMap.get(loc.district).add(loc.tehsil);
                }
                if (loc.tehsil && loc.name) {
                    if (!villagesMap.has(loc.tehsil)) villagesMap.set(loc.tehsil, new Set());
                    villagesMap.get(loc.tehsil).add(loc.name);
                }
            } else {
                const existing = mergedMap.get(key);
                existing.count += loc.count || 1;
            }
        });
        
        return {
            locations: Array.from(mergedMap.values()),
            states: Array.from(statesSet).sort(),
            districtsMap,
            tehsilsMap,
            villagesMap
        };
    }, []);

    const fetchLocations = useCallback(async () => {
        try {
            setIsLoading(true);
            setError(null);

            const [farmersRes, officersRes] = await Promise.all([
                farmerAPI.getAll({ params: { includeBlocked: 'true' } }).catch(() => ({ data: [] })),
                salesOfficerAPI.getAll().catch(() => ({ response: [], data: [] }))
            ]);
            
            const farmers = farmersRes?.data || farmersRes || [];
            const officers = officersRes?.response || officersRes?.data || officersRes || [];
            
            setAllFarmers(farmers);
            
            const farmerLocations = extractLocationsFromFarmers(farmers);
            const officerLocations = extractLocationsFromSalesOfficers(officers);
            const merged = mergeLocationData(farmerLocations, officerLocations);
            
            setLocations(merged.locations);
            setDropdownOptions(prev => ({
                ...prev,
                states: merged.states,
                _districtsMap: merged.districtsMap,
                _tehsilsMap: merged.tehsilsMap,
                _villagesMap: merged.villagesMap
            }));
            
        } catch (err) {
            console.error("🔥 Fetch Error:", err);
            setError(err.message || 'Failed to fetch data');
            setLocations([]);
        } finally {
            setIsLoading(false);
        }
    }, [extractLocationsFromFarmers, extractLocationsFromSalesOfficers, mergeLocationData]);

    // Dynamic dropdown filters
    const getDistrictsForState = useCallback((state) => {
        const districtsMap = dropdownOptions._districtsMap;
        if (!districtsMap || !state) return [];
        const districts = districtsMap.get(state);
        return districts ? Array.from(districts).sort() : [];
    }, [dropdownOptions._districtsMap]);

    const getTehsilsForDistrict = useCallback((district) => {
        const tehsilsMap = dropdownOptions._tehsilsMap;
        if (!tehsilsMap || !district) return [];
        const tehsils = tehsilsMap.get(district);
        return tehsils ? Array.from(tehsils).sort() : [];
    }, [dropdownOptions._tehsilsMap]);

    const getVillagesForTehsil = useCallback((tehsil) => {
        const villagesMap = dropdownOptions._villagesMap;
        if (!villagesMap || !tehsil) return [];
        const villages = villagesMap.get(tehsil);
        return villages ? Array.from(villages).sort() : [];
    }, [dropdownOptions._villagesMap]);

    // Handle state change in form
    const handleStateChange = (state) => {
        setFormData(prev => ({
            ...prev,
            state,
            district: '',
            tehsil: '',
            name: ''
        }));
        setDropdownOptions(prev => ({
            ...prev,
            districts: getDistrictsForState(state),
            tehsils: [],
            villages: []
        }));
    };

    // Handle district change in form
    const handleDistrictChange = (district) => {
        setFormData(prev => ({
            ...prev,
            district,
            tehsil: '',
            name: ''
        }));
        setDropdownOptions(prev => ({
            ...prev,
            tehsils: getTehsilsForDistrict(district),
            villages: []
        }));
    };

    // Handle tehsil change in form
    const handleTehsilChange = (tehsil) => {
        setFormData(prev => ({
            ...prev,
            tehsil,
            name: ''
        }));
        setDropdownOptions(prev => ({
            ...prev,
            villages: getVillagesForTehsil(tehsil)
        }));
    };

    useEffect(() => {
        if (hasFetched.current) return;
        hasFetched.current = true;
        fetchLocations();
    }, [fetchLocations]);

    // ============ FILTER DATA ============
    const filteredData = locations.filter(item => {
        const searchLower = searchTerm.toLowerCase();
        return (
            (item.state || '').toLowerCase().includes(searchLower) ||
            (item.district || '').toLowerCase().includes(searchLower) ||
            (item.tehsil || '').toLowerCase().includes(searchLower) ||
            (item.name || '').toLowerCase().includes(searchLower) ||
            (item.postOffice || '').toLowerCase().includes(searchLower) ||
            (item.pincode || '').toLowerCase().includes(searchLower)
        );
    });

    // Pagination
    const totalPages = Math.ceil(filteredData.length / pageSize);
    const startIndex = (currentPage - 1) * pageSize;
    const paginatedData = filteredData.slice(startIndex, startIndex + pageSize);

    // ============ STATS ============
    const stats = [
        { 
            label: 'All Locations', 
            value: locations.length.toString(), 
            icon: Globe, 
            color: 'text-blue-600', 
            bg: 'bg-blue-50' 
        },
        { 
            label: 'States', 
            value: dropdownOptions.states.length.toString(), 
            icon: Plus, 
            color: 'text-emerald-600', 
            bg: 'bg-emerald-50' 
        },
        { 
            label: 'Blocked', 
            value: locations.filter(l => l.status === 'Blocked').length.toString(), 
            icon: Ban, 
            color: 'text-rose-600', 
            bg: 'bg-rose-50' 
        },
        { 
            label: 'High Traffic', 
            value: locations.filter(l => (l.count || 0) > 5).length.toString(), 
            icon: ShieldAlert, 
            color: 'text-amber-600', 
            bg: 'bg-amber-50' 
        },
    ];

    // ============ HANDLERS ============
    const handleEdit = (item) => {
        setEditingItem(item);
        setFormData({
            state: item.state || '',
            district: item.district || '',
            tehsil: item.tehsil || '',
            name: item.name || '',
            postOffice: item.postOffice || '',
            pincode: item.pincode || ''
        });
        
        // Load cascading dropdowns
        if (item.state) {
            setDropdownOptions(prev => ({
                ...prev,
                districts: getDistrictsForState(item.state)
            }));
        }
        if (item.district) {
            setDropdownOptions(prev => ({
                ...prev,
                tehsils: getTehsilsForDistrict(item.district)
            }));
        }
        if (item.tehsil) {
            setDropdownOptions(prev => ({
                ...prev,
                villages: getVillagesForTehsil(item.tehsil)
            }));
        }
        
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this location?')) return;
        
        // Local state only (no backend API)
        setLocations(prev => prev.filter(item => item.id !== id));
        console.log("✅ Location removed from view:", id);
    };

    const toggleStatus = async (id) => {
        const item = locations.find(l => l.id === id);
        if (!item) return;
        
        const newStatus = item.status === 'Active' ? 'Blocked' : 'Active';
        const confirmMessage = newStatus === 'Blocked' 
            ? `Are you sure you want to block this location?\n\nThis will block ALL users (farmers and employees) from this location:\n- State: ${item.state}\n- District: ${item.district}\n- Post Office: ${item.postOffice || 'N/A'}\n- Pincode: ${item.pincode}\n\nAll affected users will not be able to use the application.`
            : `Are you sure you want to unblock this location?\n\nThis will unblock all users from this location.`;
        
        if (!window.confirm(confirmMessage)) return;
        
        try {
            setIsSubmitting(true);
            
            const response = await locationAPI.toggleStatus({
                state: item.state,
                district: item.district,
                tehsil: item.tehsil,
                village: item.name,
                postOffice: item.postOffice,
                pincode: item.pincode,
                status: newStatus
            });
            
            if (response.success) {
                setLocations(prev => prev.map(l => 
                    l.id === id ? { ...l, status: newStatus } : l
                ));
                
                alert(`Location ${newStatus === 'Blocked' ? 'blocked' : 'unblocked'} successfully!\n\nAffected users:\n- Farmers: ${response.data.farmersBlocked}\n- Employees: ${response.data.officersBlocked}\n- Total: ${response.data.totalAffected}`);
            } else {
                alert('Failed to update location status. Please try again.');
            }
        } catch (error) {
            console.error("🔥 Toggle Error:", error);
            if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
                alert('Request timeout. The operation is taking longer than expected. Please check your connection and try again.');
            } else if (error.response?.status === 404) {
                alert('API endpoint not found. Please ensure the backend server is running and restarted.');
            } else {
                alert(error.response?.data?.message || error.message || 'Failed to update location status. Please try again.');
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        try {
            if (editingItem) {
                // Update local state
                setLocations(prev => prev.map(item => 
                    item.id === editingItem.id ? { ...item, ...formData } : item
                ));
                console.log("✅ Location updated locally");
            } else {
                // Add to local state
                const newItem = {
                    id: `loc-${Date.now()}`,
                    ...formData,
                    count: 0,
                    status: 'Active',
                    firstAdded: new Date().toISOString()
                };
                setLocations(prev => [...prev, newItem]);
                console.log("✅ Location added locally");
            }
            
            setIsModalOpen(false);
            setEditingItem(null);
            resetForm();
        } catch (err) {
            console.error("🔥 Submit Error:", err);
            alert('Failed to save location. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const resetForm = () => {
        setFormData({
            state: '',
            district: '',
            tehsil: '',
            name: '',
            postOffice: '',
            pincode: ''
        });
        setDropdownOptions(prev => ({
            ...prev,
            districts: [],
            tehsils: [],
            villages: []
        }));
    };

    const handleRefresh = () => {
        hasFetched.current = false;
        fetchLocations();
    };

    // ============ LOADING STATE ============
    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <div className="text-center">
                    <Loader2 className="animate-spin h-12 w-12 text-primary mx-auto" />
                    <p className="mt-4 text-lg font-medium">Loading Locations...</p>
                </div>
            </div>
        );
    }

    // ============ RENDER ============
    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-foreground">
                        Location Management
                    </h1>
                    <p className="text-muted-foreground font-medium">
                        Locations extracted from farmer and employee data • {allFarmers.length} farmers
                    </p>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={handleRefresh}
                        className="flex items-center gap-2 bg-secondary hover:bg-secondary/80 text-secondary-foreground px-4 py-3 rounded-2xl text-sm font-bold transition-all"
                    >
                        <RefreshCw size={18} />
                        Refresh
                    </button>
                    {/* <button
                        onClick={() => {
                            setEditingItem(null);
                            resetForm();
                            setIsModalOpen(true);
                        }}
                        className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-2xl text-sm font-black transition-all shadow-xl shadow-primary/20 hover:scale-105 active:scale-95"
                    >
                        <Plus size={20} />
                        Add New Location
                    </button> */}
                </div>
            </div>

            {/* Info Banner */}
          

            {/* Error Banner */}
            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">
                    <p className="font-medium">Error: {error}</p>
                </div>
            )}

            {/* Statistics Row */}
            <LocationStats stats={stats} />

            {/* Content Card */}
            <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col min-h-[500px]">
                {/* Search Bar */}
                <div className="p-4 border-b border-border bg-muted/20 flex items-center justify-between gap-4">
                    <div className="relative flex-1 max-w-sm group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" size={18} />
                        <input
                            type="text"
                            placeholder="Search by state, district, tehsil, village, pincode..."
                            className="w-full bg-background border border-border rounded-xl pl-10 pr-4 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setCurrentPage(1);
                            }}
                        />
                    </div>
                    <span className="text-sm text-muted-foreground">
                        {filteredData.length} locations found
                    </span>
                </div>

                {/* Table */}
                <LocationTable
                    data={paginatedData}
                    level={level}
                    title={title}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onToggleStatus={toggleStatus}
                />

                {/* Pagination */}
                <div className="border-t border-border mt-auto bg-muted/10">
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages || 1}
                        pageSize={pageSize}
                        onPageChange={setCurrentPage}
                        onPageSizeChange={(size) => {
                            setPageSize(size);
                            setCurrentPage(1);
                        }}
                        totalEntries={filteredData.length}
                        startEntry={filteredData.length > 0 ? startIndex + 1 : 0}
                        endEntry={Math.min(startIndex + pageSize, filteredData.length)}
                    />
                </div>
            </div>

            {/* Modal */}
            <LocationModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingItem(null);
                    resetForm();
                }}
                editingItem={editingItem}
                formData={formData}
                setFormData={setFormData}
                onSubmit={handleSubmit}
                level={level}
                title={title}
                config={config}
                dropdownOptions={dropdownOptions}
                isSubmitting={isSubmitting}
                onStateChange={handleStateChange}
                onDistrictChange={handleDistrictChange}
                onTehsilChange={handleTehsilChange}
            />
        </div>
    );
};

export default LocationList;