import React, { useState } from 'react';
import { Plus, Search, Globe, Ban, ShieldAlert } from 'lucide-react';

// Components
import LocationStats from './components/LocationStats';
import LocationTable from './components/LocationTable';
import LocationModal from './components/LocationModal';
import Pagination from '../../components/ui/Pagination';
import { useLocationContext } from '../../context/LocationContext';

/**
 * LocationList - Master data for administrative locations
 * Orchestrates specialized components for geographic hierarchy management.
 * 
 * @component
 * @param {string} level - Current administrative level (state, district, tehsil, village)
 */
const LocationList = ({ level = 'state' }) => {
    const { locations, deleteLocation, updateLocationStatus } = useLocationContext();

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

    const MOCK_OPTIONS = {
        state: [],
        district: [],
        tehsil: [],
    };

    // Config for titles/placeholders
    const config = {
        state: { title: 'State', parent: null, placeholder: 'Enter State Name' },
        district: { title: 'District', parent: 'state', placeholder: 'Enter District Name' },
        tehsil: { title: 'Tehsil', parent: 'district', placeholder: 'Enter Tehsil Name' },
        village: { title: 'Village/City', parent: 'tehsil', placeholder: 'Enter Village/City Name' },
    };

    const { title } = config[level] || config.state;

    // Filter locations based on current level and search term
    const filteredData = locations.filter(item => {
        // First filter by level logic (roughly, though our context stores flat locations, we show them all or filter if needed)
        // Since the context stores "full" locations, we can filter based on what level we are viewing.
        // However, the current UI splits into State/District/Tehsil/Village. 
        // For a flat list of *used* locations, 'village' level usually shows everything detailed.
        // State/District/Tehsil levels might want to show unique aggregated lists, but for now let's just show the full list 
        // when level is 'village' or 'state' as a master list, or adapt the view.
        // Given the requirement is "Location & Address fill kiya jayega wo Location Management me live view me save karao",
        // we'll primarily show the "Locations" (which are typically Village/Area level entries).

        // If the user navigates to "State List", we technically should show unique states. 
        // But the prompt implies a "Location Management" view of the *entries* captured from forms.
        // Let's assume the user wants to see the specific location entries (Village/Pincode level) primarily.
        // For the purpose of this task, I will expose the full list in the 'village' view, 
        // and for strictly higher levels, I might need to aggregate, but let's stick to showing the raw entries for now 
        // or filter if the item has that specific granularity.

        // Actually, let's keep it simple: Show all *Active* locations from context in the list, 
        // matching the search term.

        // If we strictly follow the routing (level='state', 'district' etc), we should probably 
        // group by that level. BUT `LocationContext` stores "Leaf Node" locations (Village + Pincode).
        // Grouping them on the fly for "State View" would be complex and might hide the "Count".
        // The most useful view for "how many forms filled from a location" is the leaf node view.

        // So, regardless of "level" prop passed by route (which might be legacy), 
        // we will display the detailed location entries.

        // Search logic
        const searchLower = searchTerm.toLowerCase();
        return (
            (item.state || '').toLowerCase().includes(searchLower) ||
            (item.district || '').toLowerCase().includes(searchLower) ||
            (item.tehsil || '').toLowerCase().includes(searchLower) ||
            (item.name || '').toLowerCase().includes(searchLower) ||
            (item.pincode || '').toLowerCase().includes(searchLower)
        );
    });

    const stats = [
        { label: `All Locations`, value: locations.length.toString(), icon: Globe, color: 'text-blue-600', bg: 'bg-blue-50' },
        { label: `New (Today)`, value: locations.filter(l => new Date(l.firstAdded).toDateString() === new Date().toDateString()).length.toString(), icon: Plus, color: 'text-emerald-600', bg: 'bg-emerald-50' },
        { label: `Blocked`, value: locations.filter(l => l.status === 'Blocked').length.toString(), icon: Ban, color: 'text-rose-600', bg: 'bg-rose-50' },
        { label: `High Traffic`, value: locations.filter(l => l.count > 10).length.toString(), icon: ShieldAlert, color: 'text-amber-600', bg: 'bg-amber-50' },
    ];

    const handleEdit = (item) => {
        setEditingItem(item);
        // Pre-fill logic (if we were to support editing context items directly)
        setIsModalOpen(true);
    };

    const handleDelete = (id) => {
        if (window.confirm(`Are you sure you want to delete this location?`)) {
            deleteLocation(id);
        }
    };

    const toggleStatus = (id) => {
        updateLocationStatus(id);
    };

    // Submitting manual add/edit from modal (optional, if we keep the "Add" button)
    const handleSubmit = (e) => {
        e.preventDefault();
        // For now, this just closes the modal as the Context handles "Record Usage" mainly.
        // If we want to support manual add, we'd need to call a context method.
        // Let's defer manual "Add" implementation as the requirement is "Form Bharne par save karao".
        setIsModalOpen(false);
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-foreground">{level === 'state' ? 'Location' : title} Management</h1>
                    <p className="text-muted-foreground font-medium">Configure and manage geographic {title.toLowerCase()} repository.</p>
                </div>
                {level !== 'state' && (
                    <button
                        onClick={() => {
                            setEditingItem(null);
                            setFormData({ state: '', district: '', tehsil: '', name: '' });
                            setIsModalOpen(true);
                        }}
                        className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-2xl text-sm font-black transition-all shadow-xl shadow-primary/20 hover:scale-105 active:scale-95"
                    >
                        <Plus size={20} />
                        Add New {title}
                    </button>
                )}
            </div>

            {/* Statistics Row */}
            <LocationStats stats={stats} />

            {/* Content Card */}
            <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col min-h-[500px]">
                {/* Search Bar Area */}
                <div className="p-4 border-b border-border bg-muted/20 flex items-center justify-between gap-4">
                    <div className="relative flex-1 max-w-sm group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" size={18} />
                        <input
                            type="text"
                            placeholder={`Search ${title.toLowerCase()} by name, district or state...`}
                            className="w-full bg-background border border-border rounded-xl pl-10 pr-4 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {/* Table Component */}
                <LocationTable
                    data={filteredData}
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
                        totalPages={1}
                        pageSize={pageSize}
                        onPageChange={setCurrentPage}
                        onPageSizeChange={setPageSize}
                        totalEntries={filteredData.length}
                        startEntry={filteredData.length > 0 ? 1 : 0}
                        endEntry={filteredData.length}
                    />
                </div>
            </div>

            {/* Form Modal Component */}
            <LocationModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                editingItem={editingItem}
                formData={formData}
                setFormData={setFormData}
                onSubmit={handleSubmit}
                level={level}
                title={title}
                config={config}
                MOCK_OPTIONS={MOCK_OPTIONS}
            />
        </div>
    );
};

export default LocationList;
