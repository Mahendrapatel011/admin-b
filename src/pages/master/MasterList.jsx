import React, { useState, useEffect } from 'react';
import { Plus, Search, Database } from 'lucide-react';

// Components
import MasterTable from './components/MasterTable';
import MasterModal from './components/MasterModal';
import Pagination from '../../components/ui/Pagination';

import { masterAPI } from '../../services/api';

/**
 * MasterList - Generic master data management
 * Orchestrates specialized components for CRUD operations on master records.
 * 
 * @component
 * @param {string} type - The type of master data to manage (crop, technical, fungas, weeds, insect)
 */
const MasterList = ({ type = 'crop' }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(50);
    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const [formData, setFormData] = useState({
        name: '',
        cropDays: '',
        fungas: [],
        weeds: [],
        insect: [],
        description: '',
        crop: '',
        warnings: '',
        image: null
    });

    const configs = {
        crop: { title: 'Crop', icon: Database },
        technical: { title: 'Technical', icon: Database },
        fungas: { title: 'Fungas', icon: Database },
        weeds: { title: 'Weeds', icon: Database },
        insect: { title: 'Insect', icon: Database },
    };

    const config = configs[type] || configs.crop;

    // Map UI type to Backend type
    const backendType = type === 'fungas' ? 'fungus' : (type === 'weeds' ? 'weed' : type);

    const [masterOptions, setMasterOptions] = useState({
        crops: [],
        fungas: [],
        weeds: [],
        insect: [],
    });

    useEffect(() => {
        fetchData();
        fetchOptions();
    }, [type]);

    const fetchOptions = async () => {
        try {
            const [crops, fungus, weeds, insects] = await Promise.all([
                masterAPI.getAllByType('crop'),
                masterAPI.getAllByType('fungus'),
                masterAPI.getAllByType('weed'),
                masterAPI.getAllByType('insect')
            ]);

            setMasterOptions({
                crops: (crops?.data || []).map(item => item.name),
                fungas: (fungus?.data || []).map(item => item.name),
                weeds: (weeds?.data || []).map(item => item.name),
                insect: (insects?.data || []).map(item => item.name)
            });
        } catch (error) {
            console.error("Failed to fetch master options:", error);
        }
    };

    const fetchData = async () => {
        try {
            setIsLoading(true);
            const res = await masterAPI.getAllByType(backendType);
            if (res.success) {
                const mappedData = (res.data || []).map(item => ({
                    id: item._id || item.id,
                    ...item
                }));
                setData(mappedData);
            }
        } catch (error) {
            console.error(`Failed to fetch ${type}:`, error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleEdit = (item) => {
        setEditingItem(item);
        setFormData({
            name: item.name || '',
            cropDays: item.cropDays || '',
            fungas: item.fungas || [],
            weeds: item.weeds || [],
            insect: item.insect || [],
            description: item.description || '',
            crop: item.crop || [],
            warnings: item.warnings || '',
            image: item.image || null
        });
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this record?')) {
            try {
                await masterAPI.delete(id);
                setData(prev => prev.filter(item => item.id !== id));
            } catch (error) {
                console.error("Delete failed:", error);
                alert("Failed to delete record");
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const formDataToSend = new FormData();

            // Append all fields from formData state
            Object.keys(formData).forEach(key => {
                const value = formData[key];
                if (key === 'image' && value instanceof File) {
                    formDataToSend.append('image', value);
                } else if (Array.isArray(value)) {
                    // Send as stringified array or multiple appends depending on backend preference
                    // Usually simple arrays of strings work best as stringified or comma separated for multer
                    formDataToSend.append(key, JSON.stringify(value));
                } else if (value !== null && value !== undefined) {
                    formDataToSend.append(key, value);
                }
            });

            // Add status
            formDataToSend.append('status', editingItem ? editingItem.status : 'Active');

            if (editingItem) {
                await masterAPI.update(editingItem.id, formDataToSend);
            } else {
                await masterAPI.create(backendType, formDataToSend);
            }

            setIsModalOpen(false);
            setEditingItem(null);
            resetForm();
            fetchData();
        } catch (error) {
            console.error("Save failed:", error);
            alert("Failed to save record");
        }
    };

    const resetForm = () => {
        setFormData({
            name: '',
            cropDays: '',
            fungas: [],
            weeds: [],
            insect: [],
            description: '',
            crop: '',
            warnings: '',
            image: null
        });
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-foreground uppercase">{config.title} Management</h1>
                    <p className="text-muted-foreground font-medium">Manage organization-wide {config.title.toLowerCase()} configurations and master records.</p>
                </div>
                <button
                    onClick={() => {
                        setEditingItem(null);
                        resetForm();
                        setIsModalOpen(true);
                    }}
                    className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-2xl text-sm font-black transition-all shadow-xl shadow-primary/20 hover:scale-105 active:scale-95"
                >
                    <Plus size={20} />
                    Add New {config.title}
                </button>
            </div>

            {/* Content Card */}
            <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col min-h-[500px]">
                {/* Search Bar Area */}
                <div className="p-4 border-b border-border bg-muted/20 flex items-center justify-between gap-4">
                    <div className="relative flex-1 max-w-sm group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" size={18} />
                        <input
                            type="text"
                            placeholder={`Search by ${config.title.toLowerCase()} name...`}
                            className="w-full bg-background border border-border rounded-xl pl-10 pr-4 py-2.5 text-sm font-black focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {/* Table Component */}
                {isLoading ? (
                    <div className="flex-1 flex flex-col items-center justify-center p-20 space-y-4">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                        <p className="text-muted-foreground font-medium uppercase tracking-widest text-xs">Synchronizing {config.title} Data...</p>
                    </div>
                ) : (
                    <MasterTable
                        data={data}
                        type={type}
                        config={config}
                        searchTerm={searchTerm}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />
                )}

                {/* Pagination */}
                <div className="border-t border-border mt-auto bg-muted/10">
                    <Pagination
                        currentPage={currentPage}
                        totalPages={Math.ceil(data.length / pageSize) || 1}
                        pageSize={pageSize}
                        onPageChange={setCurrentPage}
                        onPageSizeChange={setPageSize}
                        totalEntries={data.length}
                        startEntry={data.length > 0 ? (currentPage - 1) * pageSize + 1 : 0}
                        endEntry={Math.min(currentPage * pageSize, data.length)}
                    />
                </div>
            </div>

            {/* Form Modal Component */}
            <MasterModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                editingItem={editingItem}
                formData={formData}
                setFormData={setFormData}
                onSubmit={handleSubmit}
                type={type}
                config={config}
                MOCK_OPTIONS={masterOptions}
            />
        </div>
    );
};

export default MasterList;
