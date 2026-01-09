import React from 'react';
import { Search, Package, Plus } from 'lucide-react';
import Modal from '../../../components/ui/Modal';

/**
 * ProductBrowseModal - Searchable catalog to add products to order
 * 
 * @component
 */
const ProductBrowseModal = ({
    isOpen,
    onClose,
    searchTerm,
    onSearchChange,
    products,
    onAddProduct
}) => {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Select Products to Add"
            maxWidth="max-w-3xl"
        >
            <div className="space-y-6">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    <input
                        type="text"
                        placeholder="Search products..."
                        className="w-full bg-background border border-border rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                        value={searchTerm}
                        onChange={(e) => onSearchChange(e.target.value)}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                    {products
                        .filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
                        .map(product => (
                            <div key={product.id} className="border border-border rounded-2xl p-4 bg-muted/10 space-y-3">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                                        <Package size={20} />
                                    </div>
                                    <h6 className="font-bold text-sm text-foreground">{product.name}</h6>
                                </div>
                                <div className="grid grid-cols-1 gap-2">
                                    {product.skus.map(sku => (
                                        <button
                                            key={sku.id}
                                            onClick={() => onAddProduct(product, sku)}
                                            className="group flex items-center justify-between p-3 bg-white border border-border rounded-xl hover:border-primary hover:shadow-sm transition-all text-left"
                                        >
                                            <div>
                                                <div className="text-xs font-bold text-foreground">{sku.name}</div>
                                                <div className="text-[10px] text-muted-foreground">Price: ₹{sku.price.toLocaleString()} | GST: {sku.gst}%</div>
                                            </div>
                                            <div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Plus size={16} />
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))}
                </div>
            </div>
        </Modal>
    );
};

export default ProductBrowseModal;
