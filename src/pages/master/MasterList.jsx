import React, { useState } from 'react';
import { Plus, Search, Database } from 'lucide-react';

// Components
import MasterTable from './components/MasterTable';
import MasterModal from './components/MasterModal';
import Pagination from '../../components/ui/Pagination';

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

    const MOCK_OPTIONS = {
        crops: [],
        fungas: [],
        weeds: [],
        insect: [],
    };


    const handleEdit = (item) => {
        setEditingItem(item);
        setFormData({ ...item });
        setIsModalOpen(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this record?')) {
            setData(data.filter(item => item.id !== id));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newItem = {
            id: editingItem ? editingItem.id : Math.floor(e.timeStamp),
            ...formData,
            status: editingItem ? editingItem.status : 'Active'
        };

        if (editingItem) {
            setData(data.map(item => item.id === editingItem.id ? newItem : item));
        } else {
            setData([...data, newItem]);
        }
        setIsModalOpen(false);
        setEditingItem(null);
        resetForm();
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
                    <h1 className="text-3xl font-black tracking-tight text-foreground">{config.title} Management</h1>
                    <p className="text-muted-foreground font-medium">Manage {config.title.toLowerCase()} records in your master data repository.</p>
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
                    Add {config.title}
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
                            className="w-full bg-background border border-border rounded-xl pl-10 pr-4 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {/* Table Component */}
                <MasterTable
                    data={data}
                    type={type}
                    config={config}
                    searchTerm={searchTerm}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />

                {/* Pagination */}
                <div className="border-t border-border mt-auto bg-muted/10">
                    <Pagination
                        currentPage={currentPage}
                        totalPages={1}
                        pageSize={pageSize}
                        onPageChange={setCurrentPage}
                        onPageSizeChange={setPageSize}
                        totalEntries={data.length}
                        startEntry={data.length > 0 ? 1 : 0}
                        endEntry={data.length}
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
                MOCK_OPTIONS={MOCK_OPTIONS}
            />
        </div>
    );
};

export default MasterList;
