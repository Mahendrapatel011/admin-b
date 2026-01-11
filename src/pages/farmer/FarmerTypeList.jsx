import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit2, Trash2, ChevronDown, Award, Loader2 } from 'lucide-react';
import { cn } from '../../lib/utils';
import Modal from '../../components/ui/Modal';
import Pagination from '../../components/ui/Pagination';
import EmptyState from '../../components/ui/EmptyState';
import { farmerTypeAPI } from '../../services/api';

const Input = ({ label, required, ...props }) => (
    <div className="space-y-1.5 text-left">
        <label className="text-sm font-semibold text-foreground/80">
            {label} {required && <span className="text-destructive">*</span>}
        </label>
        <input
            className={cn(
                "w-full bg-background border border-border rounded-lg px-3 py-2 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary",
                "placeholder:text-muted-foreground/50 hover:border-primary/50"
            )}
            {...props}
        />
    </div>
);

const FarmerTypeList = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isByBackendLoading, setIsByBackendLoading] = useState(false);
    const [isActionLoading, setIsActionLoading] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(50);

    const [formData, setFormData] = useState({
        type: '',
        abovePurchase: ''
    });

    const [data, setData] = useState([]);

    useEffect(() => {
        fetchFarmerTypes();
    }, []);

    const fetchFarmerTypes = async () => {
        try {
            setIsByBackendLoading(true);
            const res = await farmerTypeAPI.getAll();
            if (res.success) {
                setData(res.data || []);
            }
        } catch (error) {
            console.error("Failed to fetch farmer types:", error);
        } finally {
            setIsByBackendLoading(false);
        }
    };

    const filteredData = data.filter(item =>
        (item.type || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleEdit = (item) => {
        setEditingItem(item);
        setFormData({
            type: item.type,
            abovePurchase: item.abovePurchase
        });
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (!confirm("Are you sure you want to delete this farmer type?")) return;
        try {
            setIsActionLoading(true);
            const res = await farmerTypeAPI.delete(id);
            if (res.success) {
                setData(data.filter(item => item._id !== id));
            }
        } catch (error) {
            console.error("Failed to delete farmer type:", error);
            alert("Failed to delete farmer type");
        } finally {
            setIsActionLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setIsActionLoading(true);
            const payload = {
                type: formData.type,
                abovePurchase: Number(formData.abovePurchase)
            };

            if (editingItem) {
                const res = await farmerTypeAPI.update(editingItem._id, payload);
                if (res.success) {
                    setData(data.map(item => item._id === editingItem._id ? res.data : item));
                }
            } else {
                const res = await farmerTypeAPI.create(payload);
                if (res.success) {
                    setData([...data, res.data]);
                }
            }
            setIsModalOpen(false);
            setEditingItem(null);
            setFormData({ type: '', abovePurchase: '' });
        } catch (error) {
            console.error("Failed to save farmer type:", error);
            alert(error.response?.data?.message || "Failed to save farmer type");
        } finally {
            setIsActionLoading(false);
        }
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-foreground">Farmer Type Management</h1>
                    <p className="text-muted-foreground">Configure farmer types based on purchase thresholds.</p>
                </div>
                <button
                    onClick={() => {
                        setEditingItem(null);
                        setFormData({ type: '', abovePurchase: '' });
                        setIsModalOpen(true);
                    }}
                    className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg text-sm font-semibold transition-all shadow-lg shadow-primary/20"
                >
                    <Plus size={18} />
                    Add Type
                </button>
            </div>

            <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden flex flex-col">
                <div className="p-4 border-b border-border bg-muted/30 flex items-center justify-between gap-4">
                    <div className="relative flex-1 max-w-sm">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                        <input
                            type="text"
                            placeholder="Search farmer type..."
                            className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="overflow-x-auto flex-1">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-muted/30 text-xs uppercase tracking-wider text-muted-foreground">
                                <th className="px-6 py-4 font-semibold">S.N.</th>
                                <th className="px-6 py-4 font-semibold uppercase">Type</th>
                                <th className="px-6 py-4 font-semibold uppercase">Above Purchase</th>
                                <th className="px-6 py-4 font-semibold text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {isByBackendLoading ? (
                                <tr>
                                    <td colSpan="4" className="px-6 py-12 text-center text-muted-foreground">
                                        <Loader2 className="animate-spin mx-auto mb-2 text-primary" size={24} />
                                        Loading farmer types...
                                    </td>
                                </tr>
                            ) : filteredData.length > 0 ? (
                                filteredData.map((item, idx) => (
                                    <tr key={item._id} className="hover:bg-muted/20 transition-colors group">
                                        <td className="px-6 py-4 font-medium text-muted-foreground">{idx + 1}</td>
                                        <td className="px-6 py-4 font-bold text-primary">{item.type}</td>
                                        <td className="px-6 py-4 font-medium text-foreground">₹ {Number(item.abovePurchase).toLocaleString()}</td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button
                                                    onClick={() => handleEdit(item)}
                                                    className="p-2 rounded-lg hover:bg-primary/10 text-primary transition-colors"
                                                >
                                                    <Edit2 size={16} />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(item._id)}
                                                    className="p-2 rounded-lg hover:bg-destructive/10 text-destructive transition-colors"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="px-6 py-12">
                                        <EmptyState
                                            icon={Award}
                                            title="No farmer types found"
                                            description="Try adjusting your search or add a new farmer type."
                                            variant="compact"
                                        />
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <Pagination
                    currentPage={currentPage}
                    totalPages={Math.ceil(filteredData.length / pageSize) || 1}
                    pageSize={pageSize}
                    onPageChange={setCurrentPage}
                    onPageSizeChange={setPageSize}
                    totalEntries={filteredData.length}
                    startEntry={filteredData.length > 0 ? (currentPage - 1) * pageSize + 1 : 0}
                    endEntry={Math.min(currentPage * pageSize, filteredData.length)}
                />
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingItem ? "Edit Farmer Type" : "Add New Farmer Type"}
                maxWidth="max-w-md"
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Type"
                        required
                        placeholder="e.g. Regular, Gold, etc."
                        value={formData.type}
                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    />
                    <Input
                        label="Above Purchase Amount (₹)"
                        required
                        type="number"
                        placeholder="Enter threshold amount"
                        value={formData.abovePurchase}
                        onChange={(e) => setFormData({ ...formData, abovePurchase: e.target.value })}
                    />

                    <div className="pt-4 flex gap-3">
                        <button
                            type="button"
                            onClick={() => setIsModalOpen(false)}
                            disabled={isActionLoading}
                            className="flex-1 px-4 py-2 border border-border rounded-lg text-sm font-semibold hover:bg-muted transition-colors disabled:opacity-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isActionLoading}
                            className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                            {isActionLoading ? <Loader2 className="animate-spin" size={16} /> : (editingItem ? 'Update' : 'Save')} Type
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default FarmerTypeList;
