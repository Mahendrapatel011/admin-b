import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Plus, Search, Globe, Ban, ShieldAlert, RefreshCw, Loader2 } from 'lucide-react';

// Components
import LocationStats from './components/LocationStats';
import LocationTable from './components/LocationTable';
import LocationModal from './components/LocationModal';
import Pagination from '../../components/ui/Pagination';

// API
import { farmerAPI } from '../../services/api';

/**
 * LocationList - Master data for administrative locations
 * Extracts locations from Farmer data (No dedicated Location API)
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

    // ============ EXTRACT LOCATIONS FROM FARMERS ============
    const extractLocationsFromFarmers = useCallback((farmers) => {
        const locationMap = new Map();
        const statesSet = new Set();
        const districtsMap = new Map(); // state -> districts
        const tehsilsMap = new Map(); // district -> tehsils
        const villagesMap = new Map(); // tehsil -> villages
        
        farmers.forEach((farmer, index) => {
            const addr = farmer.address || {};
            
            // Skip if no address data
            if (!addr.state && !addr.district) return;
            
            // Collect unique states
            if (addr.state) {
                statesSet.add(addr.state);
            }
            
            // Collect districts per state
            if (addr.state && addr.district) {
                if (!districtsMap.has(addr.state)) {
                    districtsMap.set(addr.state, new Set());
                }
                districtsMap.get(addr.state).add(addr.district);
            }
            
            // Collect tehsils per district
            if (addr.district && addr.tehsil) {
                if (!tehsilsMap.has(addr.district)) {
                    tehsilsMap.set(addr.district, new Set());
                }
                tehsilsMap.get(addr.district).add(addr.tehsil);
            }
            
            // Collect villages per tehsil
            if (addr.tehsil && (addr.village || addr.city)) {
                if (!villagesMap.has(addr.tehsil)) {
                    villagesMap.set(addr.tehsil, new Set());
                }
                villagesMap.get(addr.tehsil).add(addr.village || addr.city);
            }
            
            // Create unique location entry
            const key = `${addr.state}-${addr.district}-${addr.tehsil}-${addr.village || addr.city}`;
            
            if (!locationMap.has(key) && (addr.state || addr.district)) {
                locationMap.set(key, {
                    id: `loc-${index}-${Date.now()}`,
                    state: addr.state || '',
                    district: addr.district || '',
                    tehsil: addr.tehsil || '',
                    name: addr.village || addr.city || '',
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
        
        // Convert to arrays for dropdowns
        const states = Array.from(statesSet).sort();
        
        // Store maps for dynamic filtering
        return {
            locations: Array.from(locationMap.values()),
            states,
            districtsMap,
            tehsilsMap,
            villagesMap
        };
    }, []);

    // ============ FETCH DATA ============
    const fetchLocations = useCallback(async () => {
        try {
            setIsLoading(true);
            setError(null);
            console.log("📍 Fetching locations from farmers...");

            // Fetch all farmers
            const farmersRes = await farmerAPI.getAll();
            const farmers = farmersRes?.data || farmersRes || [];
            
            console.log("👨‍🌾 Farmers fetched:", farmers.length);
            setAllFarmers(farmers);
            
            // Extract locations
            const extracted = extractLocationsFromFarmers(farmers);
            
            setLocations(extracted.locations);
            setDropdownOptions(prev => ({
                ...prev,
                states: extracted.states,
                _districtsMap: extracted.districtsMap,
                _tehsilsMap: extracted.tehsilsMap,
                _villagesMap: extracted.villagesMap
            }));
            
            console.log("📍 Locations extracted:", extracted.locations.length);
            console.log("🗺️ States found:", extracted.states);
            
        } catch (err) {
            console.error("🔥 Fetch Error:", err);
            setError(err.message || 'Failed to fetch data');
            setLocations([]);
        } finally {
            setIsLoading(false);
        }
    }, [extractLocationsFromFarmers]);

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
        
        // Local state only (no backend API)
        setLocations(prev => prev.map(l => 
            l.id === id ? { ...l, status: newStatus } : l
        ));
        console.log("✅ Status toggled:", id, newStatus);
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
                        Locations extracted from farmer data • {allFarmers.length} farmers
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
                    <button
                        onClick={() => {
                            setEditingItem(null);
                            resetForm();
                            setIsModalOpen(true);
                        }}
                        className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-2xl text-sm font-black transition-all shadow-xl shadow-primary/20 hover:scale-105 active:scale-95"
                    >
                        <Plus size={20} />
                        Add New Location
                    </button>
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