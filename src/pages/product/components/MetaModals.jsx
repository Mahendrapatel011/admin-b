import React from 'react';
import { Upload } from 'lucide-react';
import Modal from '../../../components/ui/Modal';
import Input from '../../../components/ui/Input';

/**
 * MetaModals - Consolidated modal windows for product metadata CRUD operations
 * 
 * @component
 */
const MetaModals = ({
    isOpen,
    onClose,
    type,
    config,
    onSubmit,
    categories = [],
    products = [],
    skus = []
}) => {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={`Add ${config.title}`}
            maxWidth="max-w-md"
        >
            <form className="space-y-4" onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.target);
                const data = Object.fromEntries(formData.entries());
                // Handle file input manually if needed, but standard FormData handles it.
                // However, for file input with id 'sub-cat-image-comp', we need to check if it has a file
                const fileInput = e.target.querySelector('input[type="file"]');
                if (fileInput && fileInput.files[0]) {
                    data.image = fileInput.files[0];
                }
                onSubmit(data);
            }}>
                {type !== 'sku' && type !== 'schemas' && (
                    <div>
                        <label className="block text-sm font-medium text-muted-foreground mb-1">
                            {config.title} Name <span className="text-destructive">*</span>
                        </label>
                        <input
                            type="text"
                            name="name"
                            placeholder={`Enter ${type.replace('-', ' ')} name`}
                            className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-semibold"
                            required
                        />
                    </div>
                )}

                {type === 'sku' && (
                    <>
                        <div>
                            <label className="block text-sm font-medium text-muted-foreground mb-1">
                                Amount <span className="text-destructive">*</span>
                            </label>
                            <input
                                type="number"
                                name="amount"
                                placeholder="Enter amount"
                                className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-semibold"
                                required
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-muted-foreground mb-1">
                                    Unit <span className="text-destructive">*</span>
                                </label>
                                <select
                                    name="unit"
                                    className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-semibold"
                                    required
                                >
                                    <option value="">Select Unit</option>
                                    <option value="kg">Kg</option>
                                    <option value="gram">Gram</option>
                                    <option value="ml">Ml</option>
                                    <option value="ltr">Ltr</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-muted-foreground mb-1">
                                    Packing <span className="text-destructive">*</span>
                                </label>
                                <select
                                    name="packing"
                                    className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-semibold"
                                    required
                                >
                                    <option value="">Select Packing</option>
                                    <option value="Pouch">Pouch</option>
                                    <option value="Bottle">Bottle</option>
                                    <option value="Bag">Bag</option>
                                    <option value="Box">Box</option>
                                </select>
                            </div>
                        </div>
                    </>
                )}

                {type === 'schemas' && (
                    <>
                        <div>
                            <label className="block text-sm font-medium text-muted-foreground mb-1">
                                Select Product <span className="text-destructive">*</span>
                            </label>
                            <select
                                name="product"
                                className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-semibold"
                                required
                            >
                                <option value="">Select a product</option>
                                {products.map(p => (
                                    <option key={p._id || p.productId} value={p._id || p.productId}>
                                        {p.productName}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-muted-foreground mb-1">
                                Select SKU <span className="text-destructive">*</span>
                            </label>
                            <select
                                name="sku"
                                className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-semibold"
                                required
                            >
                                <option value="">Select SKU</option>
                                {skus.map(s => (
                                    <option key={s._id} value={s._id}>
                                        {s.amount} {s.unit} - {s.packing}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-muted-foreground mb-1">
                                    Purchase Quantity <span className="text-destructive">*</span>
                                </label>
                                <input
                                    type="number"
                                    name="purchaseCount"
                                    placeholder="Qty"
                                    className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-semibold"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-muted-foreground mb-1">
                                    Free Quantity <span className="text-destructive">*</span>
                                </label>
                                <input
                                    type="number"
                                    name="freeCount"
                                    placeholder="Free Qty"
                                    className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-semibold"
                                    required
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-muted-foreground mb-1">
                                    Start Time <span className="text-destructive">*</span>
                                </label>
                                <input
                                    type="date"
                                    name="startTime"
                                    className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-semibold"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-muted-foreground mb-1">
                                    End Time <span className="text-destructive">*</span>
                                </label>
                                <input
                                    type="date"
                                    name="endTime"
                                    className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-semibold"
                                    required
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-muted-foreground mb-1">
                                Status <span className="text-destructive">*</span>
                            </label>
                            <select
                                name="status"
                                className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-semibold"
                                required
                            >
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>
                        </div>
                    </>
                )}

                {type === 'sub-category' && (
                    <>
                        <div>
                            <label className="block text-sm font-medium text-muted-foreground mb-1">
                                Select Category <span className="text-destructive">*</span>
                            </label>
                            <select
                                name="category"
                                className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-semibold"
                                required
                            >
                                <option value="">Select a category</option>
                                {categories.map(c => (
                                    <option key={c._id || c.id} value={c.categorie || c.name || c.categoryName}>
                                        {c.categorie || c.name || c.categoryName}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-muted-foreground mb-1">
                                Sub-Category Image
                            </label>
                            <div className="border-2 border-dashed border-border rounded-lg p-4 hover:bg-muted/50 transition-colors text-center cursor-pointer group">
                                <input type="file" name="image" className="hidden" id="sub-cat-image-comp" accept="image/*" />
                                <label htmlFor="sub-cat-image-comp" className="cursor-pointer flex flex-col items-center justify-center gap-2">
                                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                        <Upload size={20} />
                                    </div>
                                    <div className="text-xs text-muted-foreground font-semibold">
                                        <span className="font-bold text-primary">Click to upload</span> or drag and drop
                                    </div>
                                </label>
                            </div>
                        </div>
                    </>
                )}

                <div className="flex gap-3 pt-4 border-t border-border mt-6">
                    <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 px-4 py-3 border border-border rounded-xl text-xs font-black text-muted-foreground hover:bg-muted transition-colors uppercase tracking-widest"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="flex-1 px-4 py-3 bg-primary text-primary-foreground rounded-xl text-xs font-black hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 uppercase tracking-widest"
                    >
                        Save {type === 'sku' ? 'SKU' : type === 'schemas' ? 'Schema' : 'Category'}
                    </button>
                </div>
            </form>
        </Modal>
    );
};

export default MetaModals;
