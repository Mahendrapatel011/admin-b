import React, { useState } from 'react';
import { X, Search, User, FileText, AlertCircle, Save } from 'lucide-react';
import { cn } from '../../lib/utils';

const ComplaintForm = ({ onCancel, onSubmit }) => {
    const [formData, setFormData] = useState({
        farmerId: '',
        farmerName: '',
        complaintType: '',
        subject: '',
        description: '',
        priority: 'Medium',
        registeredBy: 'Admin', // Default for this form
        registeredByType: 'admin'
    });

    const complaintTypes = [
        'Product Quality',
        'Delivery Issue',
        'Payment Issue',
        'Service Related',
        'Others'
    ];

    const priorities = ['Low', 'Medium', 'High', 'Urgent'];

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Farmer Selection (Simulated) */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                        <User size={16} className="text-primary" />
                        Farmer Name
                    </label>
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search & Select Farmer"
                            className="w-full bg-background border border-border rounded-lg pl-3 pr-10 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                            value={formData.farmerName}
                            onChange={(e) => setFormData({ ...formData, farmerName: e.target.value })}
                            required
                        />
                        <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                    </div>
                </div>

                {/* Complaint Type */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                        <AlertCircle size={16} className="text-primary" />
                        Complaint Type
                    </label>
                    <select
                        className="w-full bg-background border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none"
                        value={formData.complaintType}
                        onChange={(e) => setFormData({ ...formData, complaintType: e.target.value })}
                        required
                    >
                        <option value="">Select Type</option>
                        {complaintTypes.map(type => (
                            <option key={type} value={type}>{type}</option>
                        ))}
                    </select>
                </div>

                {/* Subject */}
                <div className="md:col-span-2 space-y-2">
                    <label className="text-sm font-semibold text-foreground flex items-center gap-2">
                        <FileText size={16} className="text-primary" />
                        Subject
                    </label>
                    <input
                        type="text"
                        placeholder="Brief summary of the issue"
                        className="w-full bg-background border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        required
                    />
                </div>

                {/* Description */}
                <div className="md:col-span-2 space-y-2">
                    <label className="text-sm font-semibold text-foreground">Description</label>
                    <textarea
                        placeholder="Detailed explanation of the complaint..."
                        rows={4}
                        className="w-full bg-background border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        required
                    />
                </div>

                {/* Priority */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">Priority</label>
                    <div className="flex flex-wrap gap-2">
                        {priorities.map(p => (
                            <button
                                key={p}
                                type="button"
                                onClick={() => setFormData({ ...formData, priority: p })}
                                className={cn(
                                    "px-4 py-1.5 rounded-full text-xs font-medium border transition-all",
                                    formData.priority === p
                                        ? "bg-primary border-primary text-primary-foreground shadow-md"
                                        : "bg-background border-border text-muted-foreground hover:border-primary/50"
                                )}
                            >
                                {p}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-6 border-t border-border">
                <button
                    type="button"
                    onClick={onCancel}
                    className="px-6 py-2.5 rounded-lg border border-border text-sm font-semibold text-foreground hover:bg-muted transition-all"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
                >
                    <Save size={18} />
                    Register Complaint
                </button>
            </div>
        </form>
    );
};

export default ComplaintForm;
