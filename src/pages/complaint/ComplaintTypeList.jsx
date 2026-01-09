import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit2, Trash2, AlertCircle } from 'lucide-react';
import { cn } from '../../lib/utils';
import Modal from '../../components/ui/Modal';
import Pagination from '../../components/ui/Pagination';
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import EmptyState from '../../components/ui/EmptyState';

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

const MOCK_COMPLAINT_TYPES = [
    { id: 1, name: 'Product Quality' },
    { id: 2, name: 'Delivery Delay' },
    { id: 3, name: 'Payment Issue' },
    { id: 4, name: 'Stock Issue' },
    { id: 5, name: 'App Bug' },
];

const ComplaintTypeList = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(50);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({ name: '' });
    const [data, setData] = useState(MOCK_COMPLAINT_TYPES);

    const filteredData = data.filter(item =>
        (item.name || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleEdit = (item) => {
        setEditingItem(item);
        setFormData({ name: item.name });
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this complaint type?')) return;
        try {
            setData(data.filter(item => item.id !== id));
            console.log("✅ Complaint type deleted");
        } catch (error) {
            console.error("❌ Failed to delete:", error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!formData.name.trim()) {
            alert('Please enter a type name');
            return;
        }

        try {
            const newItem = {
                id: editingItem ? editingItem.id : Date.now(),
                name: formData.name.trim(),
            };

            if (editingItem) {
                setData(data.map(item => item.id === editingItem.id ? newItem : item));
                console.log("✅ Complaint type updated");
            } else {
                setData([...data, newItem]);
                console.log("✅ Complaint type created");
            }
            
            setIsModalOpen(false);
            setEditingItem(null);
            setFormData({ name: '' });
        } catch (error) {
            console.error("❌ Failed to save:", error);
            alert("Failed to save complaint type");
        }
    };

    const openAddModal = () => {
        setEditingItem(null);
        setFormData({ name: '' });
        setIsModalOpen(true);
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">
            <PageHeader
                title="Complaint Type Management"
                description="Configure and manage different categories of complaints."
                actions={[
                    {
                        icon: Plus,
                        label: "Add New Type",
                        variant: "primary",
                        onClick: openAddModal
                    }
                ]}
            />

            <Card className="overflow-hidden">
                <div className="p-4 border-b border-border bg-muted/30 flex items-center justify-between gap-4">
                    <div className="relative flex-1 max-w-sm">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                        <input
                            type="text"
                            placeholder="Search complaint types..."
                            className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="text-sm text-muted-foreground">
                        Total: <span className="font-bold text-foreground">{data.length}</span> types
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-muted/30 text-xs uppercase tracking-wider text-muted-foreground">
                                <th className="px-6 py-4 font-semibold w-24">S.N.</th>
                                <th className="px-6 py-4 font-semibold uppercase">Type</th>
                                <th className="px-6 py-4 font-semibold text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {filteredData.length > 0 ? (
                                filteredData.map((item, idx) => (
                                    <tr key={item.id} className="hover:bg-muted/20 transition-colors group">
                                        <td className="px-6 py-4 font-medium text-muted-foreground">{idx + 1}</td>
                                        <td className="px-6 py-4 font-bold text-primary">{item.name}</td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button
                                                    onClick={() => handleEdit(item)}
                                                    className="p-2 rounded-lg hover:bg-primary/10 text-primary transition-colors"
                                                    title="Edit"
                                                >
                                                    <Edit2 size={16} />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(item.id)}
                                                    className="p-2 rounded-lg hover:bg-destructive/10 text-destructive transition-colors"
                                                    title="Delete"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="3" className="px-6 py-12">
                                        <EmptyState
                                            icon={AlertCircle}
                                            title="No complaint types found"
                                            description={searchTerm ? "Try adjusting your search." : "Add a new complaint type to get started."}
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
            </Card>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingItem ? "Edit Complaint Type" : "Add New Complaint Type"}
                maxWidth="max-w-md"
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Type Name"
                        required
                        placeholder="e.g. Product Quality, Delivery Delay"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />

                    <div className="pt-4 flex gap-3">
                        <button
                            type="button"
                            onClick={() => setIsModalOpen(false)}
                            className="flex-1 px-4 py-2 border border-border rounded-lg text-sm font-semibold hover:bg-muted transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
                        >
                            {editingItem ? 'Update' : 'Save'} Type
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default ComplaintTypeList;