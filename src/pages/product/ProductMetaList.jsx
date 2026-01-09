import React, { useState } from 'react';
import { Plus, Search } from 'lucide-react';


// Components
import MetaStats from './components/MetaStats';
import MetaTable from './components/MetaTable';
import MetaModals from './components/MetaModals';
import { META_CONFIGS } from './components/metaConfigs';

/**
 * ProductMetaList - Management of product categories and metadata
 * Orchestrates specialized components for handling Categories, Sub-categories, SKUs, and Schemas.
 * 
 * @component
 * @param {Object} props
 * @param {string} props.type - The metadata type to manage ('category', 'sub-category', 'sku', 'schemas')
 * @returns {JSX.Element} ProductMetaList page component
 */
const ProductMetaList = ({ type = 'category' }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(50);
    const [data] = useState([]);

    const config = META_CONFIGS[type] || META_CONFIGS.category;


    const handleAdd = () => setIsModalOpen(true);
    const handleEdit = (item) => {
        console.log('Editing item:', item);
        setIsModalOpen(true);
    };
    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this record?')) {
            console.log('Deleting item with id:', id);
        }
    };
    const handleSubmit = () => {
        console.log('Form submitted for type:', type);
        setIsModalOpen(false);
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-black tracking-tighter text-foreground uppercase">{config.title} Management</h1>
                    <p className="text-muted-foreground font-medium">Manage your product {type.replace('-', ' ')} and global configurations.</p>
                </div>
                <button
                    onClick={handleAdd}
                    className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-2xl text-sm font-black transition-all shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 whitespace-nowrap"
                >
                    <Plus size={20} />
                    Add New {type.replace('-', ' ')}
                </button>
            </div>

            {/* Statistics Section */}
            <MetaStats stats={config.stats} />

            {/* Search Bar */}
            <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col mb-6">
                <div className="p-4 bg-muted/30 flex items-center justify-between gap-4">
                    <div className="relative flex-1 max-w-sm group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/50 group-focus-within:text-primary transition-colors" size={18} />
                        <input
                            type="text"
                            placeholder={`Search ${type.replace('-', ' ')}...`}
                            className="w-full bg-background border border-border rounded-xl pl-10 pr-4 py-2.5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Data Table Section */}
            <MetaTable
                type={type}
                data={data}
                currentPage={currentPage}
                pageSize={pageSize}
                onPageChange={setCurrentPage}
                onPageSizeChange={setPageSize}
                onEdit={handleEdit}
                onDelete={handleDelete}
                config={config}
            />

            {/* Specialized Modal Forms */}
            <MetaModals
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                type={type}
                config={config}
                onSubmit={handleSubmit}
            />
        </div>
    );
};

export default ProductMetaList;
