import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Plus, Package, Layers, Tag, FileText } from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader';
import Modal from '../../components/ui/Modal';
import ProductForm from '../../components/features/product/ProductForm';
import ProductListAnalytics from './components/ProductListAnalytics';
import ProductListTable from './components/ProductListTable';
import ProductDetailModal from './components/ProductDetailModal';
import { productAPI } from '../../services/api';

const ProductList = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(50);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedStatus, setSelectedStatus] = useState('All');
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            setIsLoading(true);
            const data = await productAPI.getAll();
            const productList = Array.isArray(data) ? data : (data?.data || data?.products || []);

            const mappedProducts = productList.map(p => ({
                id: p._id || p.productId || p.id,
                name: p.productName || p.name,
                hindiName: p.hindiName || '',
                category: p.productCategory || p.category || 'Uncategorized',
                subCategory: p.productSubCategory || p.subCategory || '',
                technical: p.technicalName || p.technical || '',
                sku: p.productId || p.sku || 'N/A',
                skus: p.skuPacking || p.skus || [],
                mrp: p.pricing?.mrpWithGst || p.mrp || 0,
                price: p.pricing?.displayPriceWithGst || p.price || 0,
                stock: p.stock || 100,
                status: p.status || 'Active',
                image: p.productImages?.[0] || p.image || '',
                crops: p.crops || [],
                description: p.productDescription || p.description || '',
                hsnCode: p.hsnSacCode || p.hsnCode || '',
                batchNumber: p.batchNumber || '',
                ...p
            }));

            if (mappedProducts.length === 0) {
                setProducts([]);
            } else {
                setProducts(mappedProducts);
            }
            console.log("✅ Products loaded:", mappedProducts.length);
        } catch (error) {
            console.error("❌ Failed to fetch products", error);
            setProducts([]);
        } finally {
            setIsLoading(false);
        }
    };

    const dashboardFilter = location.state?.filter;

    const stats = useMemo(() => [
        { label: 'Total Products', value: products.length, icon: Package, color: 'text-primary', bg: 'bg-primary/10', filter: 'all' },
        { label: 'Active Categories', value: new Set(products.map(p => p.category)).size, icon: Layers, color: 'text-blue-600', bg: 'bg-blue-50', filter: 'active' },
        { label: 'Sub Categories', value: new Set(products.map(p => p.subCategory).filter(Boolean)).size, icon: Tag, color: 'text-emerald-600', bg: 'bg-emerald-50', filter: 'active-sub' },
        { label: 'SKU Variants', value: products.reduce((acc, p) => acc + (Array.isArray(p.skus) ? p.skus.length : 0), 0), icon: Tag, color: 'text-amber-600', bg: 'bg-amber-50', filter: 'sku' },
        { label: 'Low Stock Items', value: products.filter(p => (p.stock || 0) < 100).length, icon: FileText, color: 'text-purple-600', bg: 'bg-purple-50', filter: 'schema' },
    ], [products]);

    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            const searchLower = searchTerm.toLowerCase();

            const matchesSearch =
                (product.name || '').toLowerCase().includes(searchLower) ||
                (product.technical || '').toLowerCase().includes(searchLower) ||
                (product.sku || '').toLowerCase().includes(searchLower);

            const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
            const matchesStatus = selectedStatus === 'All' || product.status === selectedStatus;

            if (dashboardFilter === 'active' && product.status !== 'Active') return false;
            if (dashboardFilter === 'out-of-stock' && (product.stock || 0) > 0) return false;

            return matchesSearch && matchesCategory && matchesStatus;
        });
    }, [products, searchTerm, selectedCategory, selectedStatus, dashboardFilter]);

    const handleClearFilters = () => {
        setSearchTerm('');
        setSelectedCategory('All');
        setSelectedStatus('All');
        navigate('/product/list', { state: {} });
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await productAPI.delete(id);
                setProducts(p => p.filter(x => x.id !== id && x._id !== id));
                console.log("✅ Product deleted:", id);
            } catch (error) {
                console.error("❌ Failed to delete product", error);
                setProducts(p => p.filter(x => x.id !== id));
            }
        }
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-8 space-y-8">
            <PageHeader
                title="Consolidated Catalog"
                description="Command center for managing your product portfolio, pricing structures, and technical specifications."
                actions={[
                    { icon: Plus, label: "Add New Product", variant: "primary", onClick: () => { setSelectedProduct(null); setIsFormOpen(true); } }
                ]}
            />

            <ProductListAnalytics
                stats={stats}
                monthlySales={[]} // No sales API yet
                categories={(() => {
                    const counts = products.reduce((acc, p) => {
                        const cat = p.category || 'Uncategorized';
                        acc[cat] = (acc[cat] || 0) + 1;
                        return acc;
                    }, {});
                    const total = products.length || 1;
                    const colors = ['bg-emerald-500', 'bg-blue-500', 'bg-rose-500', 'bg-amber-500', 'bg-purple-500'];

                    return Object.entries(counts)
                        .map(([name, count], index) => ({
                            name,
                            count,
                            percentage: Math.round((count / total) * 100),
                            color: colors[index % colors.length]
                        }))
                        .sort((a, b) => b.count - a.count)
                        .slice(0, 5);
                })()}
                dashboardFilter={dashboardFilter}
            />

            <ProductListTable
                products={filteredProducts}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                selectedStatus={selectedStatus}
                setSelectedStatus={setSelectedStatus}
                onView={(p) => { setSelectedProduct(p); setIsDetailModalOpen(true); }}
                onEdit={(p) => { setSelectedProduct(p); setIsFormOpen(true); }}
                onDelete={handleDelete}
                onClearFilters={handleClearFilters}
                isLoading={isLoading}
                pagination={{
                    currentPage,
                    totalPages: Math.ceil(filteredProducts.length / pageSize) || 1,
                    pageSize,
                    onPageChange: setCurrentPage,
                    onPageSizeChange: setPageSize,
                    totalEntries: filteredProducts.length,
                    startEntry: filteredProducts.length > 0 ? (currentPage - 1) * pageSize + 1 : 0,
                    endEntry: Math.min(currentPage * pageSize, filteredProducts.length)
                }}
            />

            <ProductDetailModal
                isOpen={isDetailModalOpen}
                onClose={() => setIsDetailModalOpen(false)}
                product={selectedProduct}
            />

            <Modal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                title={selectedProduct ? "Edit Product Technicalities" : "Initiate New Product"}
                maxWidth="max-w-5xl"
            >
                <div className="max-h-[80vh] overflow-y-auto px-1 custom-scrollbar">
                    <ProductForm
                        key={selectedProduct ? selectedProduct.id : 'new-product'}
                        product={selectedProduct}
                        onSuccess={() => {
                            setIsFormOpen(false);
                            fetchProducts();
                        }}
                    />
                </div>
            </Modal>
        </div>
    );
};

export default ProductList;