import React, { useState, useEffect } from 'react';
import { Plus, Search } from 'lucide-react';

import MetaStats from './components/MetaStats';
import MetaTable from './components/MetaTable';
import MetaModals from './components/MetaModals';
import { META_CONFIGS } from './components/metaConfigs';
import { categoryAPI, subCategoryAPI, skuAPI, schemeAPI, productAPI, masterAPI } from '../../services/api';

const ProductMetaList = ({ type = 'category' }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(50);
    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [editingItem, setEditingItem] = useState(null);
    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);
    const [skus, setSkus] = useState([]);

    const config = META_CONFIGS[type] || META_CONFIGS.category;
    const isMasterDataType = ['crop', 'fungus', 'fungas', 'insect', 'weed', 'weeds', 'technical'].includes(type);
    const backendType = type === 'fungas' ? 'fungus' : (type === 'weeds' ? 'weed' : type);

    useEffect(() => {
        fetchData();
    }, [type]);

    const fetchData = async () => {
        try {
            setIsLoading(true);

            if (isMasterDataType) {
                const response = await masterAPI.getAllByType(backendType);
                const masterItems = response?.data || [];
                const mappedData = masterItems.map(item => ({
                    id: item._id || item.id,
                    name: item.name,
                    status: item.status || 'Active',
                    createdAt: item.createdAt,
                    ...item
                }));
                setData(mappedData);
                console.log(`✅ Master ${type} loaded:`, mappedData.length);
            }
            else if (type === 'category') {
                const response = await categoryAPI.getAll();
                const categories = response?.data || response?.categories || (Array.isArray(response) ? response : []);
                const mappedData = categories.map(c => ({
                    id: c._id || c.id,
                    name: c.categorie || c.name || c.categoryName,
                    productsCount: c.productsCount || 0,
                    status: c.status || 'Active',
                    createdAt: c.createdAt,
                    ...c
                }));
                setData(mappedData);
                console.log("✅ Categories loaded:", mappedData.length);
            }
            else if (type === 'sub-category') {
                const [response, catResponse] = await Promise.all([
                    subCategoryAPI.getAll(),
                    categoryAPI.getAll()
                ]);

                const subCategories = response?.data || response?.subCategories || (Array.isArray(response) ? response : []);
                const mappedData = subCategories.map(sc => ({
                    id: sc._id || sc.id,
                    name: sc.subCategorie || sc.name || sc.subCategoryName,
                    category: sc.categorie || sc.category || sc.parentCategory,
                    image: sc.image || '',
                    productsCount: sc.productsCount || 0,
                    status: sc.status || 'Active',
                    createdAt: sc.createdAt,
                    ...sc
                }));
                setData(mappedData);

                const cats = catResponse?.data || catResponse?.categories || (Array.isArray(catResponse) ? catResponse : []);
                setCategories(cats);

                console.log("✅ Sub-categories & Categories loaded");
            }
            else if (type === 'sku') {
                const response = await skuAPI.getAll();
                const skus = Array.isArray(response) ? response : (response.data || []);
                const mappedData = skus.map(s => ({
                    id: s._id || s.id,
                    name: `${s.amount} ${s.unit} - ${s.packing}`,
                    productsCount: 0,
                    status: s.status || 'Active',
                    createdAt: s.createdAt,
                    ...s
                }));
                setData(mappedData);
                console.log("✅ SKUs loaded");
            }
            else if (type === 'schemas') {
                const [response, prodRes, skuRes] = await Promise.all([
                    schemeAPI.getAll(),
                    productAPI.getAll(),
                    skuAPI.getAll()
                ]);

                const schemes = Array.isArray(response) ? response : (response.data || []);
                const mappedData = schemes.map(s => ({
                    id: s._id || s.id,
                    name: `${s.product?.productName || 'Unknown'} - ${s.sku?.amount || ''}${s.sku?.unit || ''} (Buy ${s.purchaseCount} Get ${s.freeCount})`,
                    productsCount: 0,
                    status: s.status || 'Active',
                    createdAt: s.createdAt,
                    ...s
                }));
                setData(mappedData);

                setProducts(Array.isArray(prodRes) ? prodRes : (prodRes.data || []));
                setSkus(Array.isArray(skuRes) ? skuRes : (skuRes.data || []));
                console.log("✅ Schemes loaded");
            }
            else {
                setData([]);
                console.log("ℹ️ No API for type:", type);
            }
        } catch (error) {
            console.error(`❌ Failed to fetch ${type}:`, error);
            setData([]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleAdd = () => {
        setEditingItem(null);
        setIsModalOpen(true);
    };

    const handleEdit = (item) => {
        console.log('Editing item:', item);
        setEditingItem(item);
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this record?')) return;

        try {
            if (isMasterDataType) {
                await masterAPI.delete(id);
            } else if (type === 'category') {
                await categoryAPI.delete(id);
            } else if (type === 'sub-category') {
                await subCategoryAPI.delete(id);
            } else if (type === 'sku') {
                await skuAPI.delete(id);
            } else if (type === 'schemas') {
                await schemeAPI.delete(id);
            }
            setData(prev => prev.filter(item => item.id !== id && item._id !== id));
        } catch (error) {
            console.error(`❌ Failed to delete ${type}:`, error);
            alert(`Failed to delete ${type}`);
        }
    };

    const handleSubmit = async (formData) => {
        try {
            if (isMasterDataType) {
                if (editingItem) {
                    await masterAPI.update(editingItem.id, formData);
                } else {
                    await masterAPI.create(backendType, formData);
                }
            }
            else if (type === 'category') {
                const payload = { categorie: formData.name || formData.categorie };
                await categoryAPI.create(payload);
            }
            else if (type === 'sub-category') {
                const apiFormData = new FormData();
                apiFormData.append('subCategorie', formData.name || formData.subCategorie);
                apiFormData.append('categorie', formData.category || formData.categorie);
                if (formData.image) {
                    apiFormData.append('image', formData.image);
                }
                await subCategoryAPI.create(apiFormData);
            }
            else if (type === 'sku') {
                await skuAPI.create(formData);
            }
            else if (type === 'schemas') {
                await schemeAPI.create(formData);
            }

            setIsModalOpen(false);
            setEditingItem(null);
            fetchData();
        } catch (error) {
            console.error(`❌ Failed to process ${type}:`, error);
            alert(`Failed to process ${type}`);
        }
    };

    const filteredData = data.filter(item => {
        const searchLower = searchTerm.toLowerCase();
        return (
            (item.name || '').toLowerCase().includes(searchLower) ||
            (item.category || '').toLowerCase().includes(searchLower)
        );
    });

    const dynamicStats = [
        { ...config.stats[0], value: data.length.toString() },
        { ...config.stats[1], value: data.filter(d => d.status === 'Active').length.toString() },
        ...(config.stats.slice(2) || [])
    ];

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-primary mx-auto"></div>
                    <p className="mt-4 text-lg font-medium text-foreground">Loading {config.title}...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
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

            <MetaStats stats={dynamicStats} />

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

            <MetaTable
                type={type}
                data={filteredData}
                currentPage={currentPage}
                pageSize={pageSize}
                onPageChange={setCurrentPage}
                onPageSizeChange={setPageSize}
                onEdit={handleEdit}
                onDelete={handleDelete}
                config={config}
            />

            <MetaModals
                isOpen={isModalOpen}
                onClose={() => { setIsModalOpen(false); setEditingItem(null); }}
                type={type}
                config={config}
                editingItem={editingItem}
                onSubmit={handleSubmit}
                categories={categories}
                products={products}
                skus={skus}
            />
        </div>
    );
};

export default ProductMetaList;