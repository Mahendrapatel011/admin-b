import React, { useState, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Plus, Package, Layers, Tag, FileText } from 'lucide-react';

// Components
import PageHeader from '../../components/ui/PageHeader';
import Modal from '../../components/ui/Modal';
import ProductForm from '../../components/features/product/ProductForm';
import ProductListAnalytics from './components/ProductListAnalytics';
import ProductListTable from './components/ProductListTable';
import ProductDetailModal from './components/ProductDetailModal';

// Mock Data
import { PRODUCT_MASTER_DATA, MOCK_PRODUCTS } from './mockData';
import { productAPI } from '../../services/api';

/**
 * ProductList - Master catalog management
 * Orchestrates specialized components for catalog analytics and management.
 * 
 * @component
 */
const ProductList = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // States
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(50);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedStatus, setSelectedStatus] = useState('All');
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

    // Initial products from centralized mock data
    // Initial products from centralized mock data
    // const [products, setProducts] = useState(MOCK_PRODUCTS);
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    // Fetch Products from API
    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            setIsLoading(true);
            const data = await productAPI.getAllProducts();
            // Assuming API returns an array of products directly, or { data: [...] }
            // Adjust mapping based on actual API response structure
            const productList = Array.isArray(data) ? data : (data.products || []);

            // If API is empty/fails, fallback to MOCK for demo purposes (Optional)
            // if (productList.length === 0) setProducts(MOCK_PRODUCTS);
            // else 
            setProducts(productList);
        } catch (error) {
            console.error("Failed to fetch products", error);
            // Fallback to MOCK if API fails (for development continuity)
            setProducts(MOCK_PRODUCTS);
        } finally {
            setIsLoading(false);
        }
    };

    const dashboardFilter = location.state?.filter;

    // Analytics Stats Calculation
    const stats = useMemo(() => [
        { label: 'Total Products', value: products.length, icon: Package, color: 'text-primary', bg: 'bg-primary/10', filter: 'all' },
        { label: 'Active Categories', value: new Set(products.map(p => p.category)).size, icon: Layers, color: 'text-blue-600', bg: 'bg-blue-50', filter: 'active' },
        { label: 'Sub Categories', value: new Set(products.flatMap(p => p.subCategory)).size, icon: Tag, color: 'text-emerald-600', bg: 'bg-emerald-50', filter: 'active-sub' },
        { label: 'SKU Variants', value: products.reduce((acc, p) => acc + p.skus.length, 0), icon: Tag, color: 'text-amber-600', bg: 'bg-amber-50', filter: 'sku' },
        { label: 'Low Stock Items', value: products.filter(p => p.stock < 100).length, icon: FileText, color: 'text-purple-600', bg: 'bg-purple-50', filter: 'schema' },
    ], [products]);

    // Filter Logic
    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            const searchLower = searchTerm.toLowerCase();

            const matchesSearch =
                product.name.toLowerCase().includes(searchLower) ||
                (product.technical && product.technical.toLowerCase().includes(searchLower)) ||
                product.sku.toLowerCase().includes(searchLower);

            const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
            const matchesStatus = selectedStatus === 'All' || product.status === selectedStatus;

            // Handle filters passed from dashboard
            if (dashboardFilter === 'active' && product.status !== 'Active') return false;
            if (dashboardFilter === 'out-of-stock' && product.stock > 0) return false;

            return matchesSearch && matchesCategory && matchesStatus;
        });
    }, [products, searchTerm, selectedCategory, selectedStatus, dashboardFilter]);

    const handleClearFilters = () => {
        setSearchTerm('');
        setSelectedCategory('All');
        setSelectedStatus('All');
        navigate('/product/list', { state: {} });
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            setProducts(p => p.filter(x => x.id !== id));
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

            {/* Analytics Section */}
            <ProductListAnalytics
                stats={stats}
                monthlySales={PRODUCT_MASTER_DATA.monthlySales}
                categories={PRODUCT_MASTER_DATA.topCategories}
                dashboardFilter={dashboardFilter}
            />

            {/* list Table Section */}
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
                pagination={{
                    currentPage,
                    totalPages: 1,
                    pageSize,
                    onPageChange: setCurrentPage,
                    onPageSizeChange: setPageSize,
                    totalEntries: filteredProducts.length,
                    startEntry: filteredProducts.length > 0 ? 1 : 0,
                    endEntry: filteredProducts.length
                }}
            />

            {/* Detail Modal */}
            <ProductDetailModal
                isOpen={isDetailModalOpen}
                onClose={() => setIsDetailModalOpen(false)}
                product={selectedProduct}
            />

            {/* Form Modal (Add/Edit) */}
            <Modal
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                title={selectedProduct ? "Edit Product Technicalities" : "Initiate New Product"}
                maxWidth="max-w-5xl"
            >
                <div className="max-h-[80vh] overflow-y-auto px-1 custom-scrollbar">
                    <ProductForm
                        product={selectedProduct}
                        onSuccess={() => setIsFormOpen(false)}
                    />
                </div>
            </Modal>
        </div>
    );
};

export default ProductList;
