import { useNavigate } from 'react-router-dom';
import { cn } from '../../lib/utils';
import React, { useState } from 'react';
import {
    Warehouse, Plus, Search, Filter,
    MapPin, User, Package, MoreVertical,
    Edit, Trash2, Phone
} from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import ActionButton from '../../components/ui/ActionButton';
import Input from '../../components/ui/Input';
import Modal from '../../components/ui/Modal';
import SearchableSelect from '../../components/ui/SearchableSelect';

const GodownList = () => {
    const navigate = useNavigate();
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    // Mock Data for Godown Managers (Employees)
    const MOCK_MANAGERS = [
        { id: 'emp1', name: 'Rajesh Kumar', role: 'Godown Manager', mobile: '9876543210' },
        { id: 'emp2', name: 'Suresh Singh', role: 'Godown Manager', mobile: '9876543211' },
        { id: 'emp3', name: 'Amit Patel', role: 'Godown Manager', mobile: '9876543212' },
        { id: 'emp4', name: 'Vijay Verma', role: 'Senior Godown Manager', mobile: '9876543213' },
    ];

    // Mock Data for Godowns
    const [godowns, setGodowns] = useState([
        {
            id: 1,
            name: 'Central Warehouse A',
            manager: 'Rajesh Kumar',
            managerId: 'emp1',
            address: 'Plot No. 45, Industrial Area, Indore, MP',
            capacity: '5000 Tons',
            stockCount: 1250,
            status: 'Active',
            type: 'Main'
        },
        {
            id: 2,
            name: 'Regional Godown - Dewas',
            manager: 'Suresh Singh',
            managerId: 'emp2',
            address: 'Agra-Bombay Road, Dewas, MP',
            capacity: '2000 Tons',
            stockCount: 850,
            status: 'Active',
            type: 'Sub'
        }
    ]);

    const [formData, setFormData] = useState({
        name: '',
        managerId: '',
        address: '',
        type: 'Sub'
    });

    const handleAddGodown = () => {
        const selectedManager = MOCK_MANAGERS.find(m => m.id === formData.managerId);
        const newGodown = {
            id: godowns.length + 1,
            name: formData.name,
            manager: selectedManager ? selectedManager.name : 'Unassigned',
            managerId: formData.managerId,
            address: formData.address,
            capacity: 'N/A', // Default or add field if needed
            stockCount: 0,
            status: 'Active',
            type: formData.type
        };

        setGodowns([...godowns, newGodown]);
        setFormData({ name: '', managerId: '', address: '', type: 'Sub' });
        setIsAddModalOpen(false);
    };

    const filteredGodowns = godowns.filter(g =>
        g.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        g.manager.toLowerCase().includes(searchQuery.toLowerCase()) ||
        g.address.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <PageHeader
                title="Godown Management"
                description="Manage warehouse locations and inventory points"
                actions={[
                    {
                        icon: Plus,
                        label: "Add Godown",
                        variant: "primary",
                        onClick: () => setIsAddModalOpen(true)
                    }
                ]}
            />

            {/* Statistics Row (Optional but good for dashboard feel) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6 bg-emerald-50 border-emerald-100">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-emerald-100 rounded-xl text-emerald-600">
                            <Warehouse size={24} />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-emerald-600">Total Godowns</p>
                            <h3 className="text-2xl font-bold text-emerald-700">{godowns.length}</h3>
                        </div>
                    </div>
                </Card>
                <Card className="p-6 bg-blue-50 border-blue-100">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-blue-100 rounded-xl text-blue-600">
                            <Package size={24} />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-blue-600">Total Stock Items</p>
                            <h3 className="text-2xl font-bold text-blue-700">{godowns.reduce((acc, curr) => acc + curr.stockCount, 0)}</h3>
                        </div>
                    </div>
                </Card>
                <Card className="p-6 bg-amber-50 border-amber-100">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-amber-100 rounded-xl text-amber-600">
                            <User size={24} />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-amber-600">Active Managers</p>
                            <h3 className="text-2xl font-bold text-amber-700">{new Set(godowns.map(g => g.managerId)).size}</h3>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Main Content */}
            <Card className="border-border">
                {/* Search & Filter Header */}
                <div className="p-4 border-b border-border flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                        <input
                            type="text"
                            placeholder="Search godowns, managers, address..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-muted/50 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                        />
                    </div>
                    <div className="flex gap-2 w-full md:w-auto">
                        <ActionButton
                            icon={Filter}
                            label="Filter"
                            variant="outline"
                            className="flex-1 md:flex-none"
                        />
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-muted/50">
                            <tr>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-wider text-muted-foreground">S.N.</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-wider text-muted-foreground">Godown Name</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-wider text-muted-foreground text-center">Type</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-wider text-muted-foreground">Manager</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-wider text-muted-foreground">Address</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-wider text-muted-foreground text-center">Stock Count</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-wider text-muted-foreground text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {filteredGodowns.length > 0 ? (
                                filteredGodowns.map((godown, index) => (
                                    <tr key={godown.id} className="hover:bg-muted/5 transition-colors group">
                                        <td className="px-6 py-4 text-sm font-bold text-muted-foreground">
                                            {(index + 1).toString().padStart(2, '0')}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div
                                                className="flex items-center gap-3 cursor-pointer group-hover:opacity-80 transition-opacity"
                                                onClick={() => navigate(`/godown/${godown.id}`)}
                                            >
                                                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                                    <Warehouse size={16} />
                                                </div>
                                                <span className="font-bold text-foreground group-hover:text-primary transition-colors underline-offset-4 group-hover:underline">{godown.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={cn(
                                                "inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest border",
                                                godown.type === 'Main'
                                                    ? 'bg-indigo-50 text-indigo-700 border-indigo-100'
                                                    : 'bg-blue-50 text-blue-700 border-blue-100'
                                            )}>
                                                {godown.type} Godown
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 text-xs font-bold">
                                                    {godown.manager.charAt(0)}
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-sm font-semibold">{godown.manager}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2 text-muted-foreground max-w-[200px]">
                                                <MapPin size={14} className="flex-shrink-0" />
                                                <span className="text-sm truncate" title={godown.address}>{godown.address}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                                                {godown.stockCount} Items
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button className="p-2 hover:bg-muted rounded-lg text-muted-foreground hover:text-primary transition-colors">
                                                    <Edit size={16} />
                                                </button>
                                                <button className="p-2 hover:bg-rose-50 rounded-lg text-muted-foreground hover:text-rose-600 transition-colors">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="px-6 py-12 text-center text-muted-foreground">
                                        <div className="flex flex-col items-center gap-2">
                                            <Warehouse size={32} className="opacity-20" />
                                            <p>No godowns found</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>

            {/* Add Godown Modal */}
            <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add New Godown">
                <div className="space-y-6">
                    <div className="bg-primary/5 p-4 rounded-xl border border-primary/10 flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                            <Warehouse size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-foreground">New Storage Location</h3>
                            <p className="text-xs text-muted-foreground">Create a new godown/warehouse entry.</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <Input
                            label="Godown Name"
                            placeholder="e.g., Central Warehouse - Indore"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            icon={Warehouse}
                        />

                        <div className="space-y-1.5">
                            <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Godown Type</label>
                            <div className="flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setFormData({ ...formData, type: 'Main' })}
                                    className={cn(
                                        "flex-1 py-3 rounded-xl border text-xs font-black uppercase tracking-widest transition-all",
                                        formData.type === 'Main'
                                            ? "bg-indigo-50 border-indigo-200 text-indigo-700 shadow-sm shadow-indigo-100"
                                            : "bg-muted/30 border-border text-muted-foreground hover:bg-muted/50"
                                    )}
                                >
                                    Main Godown
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setFormData({ ...formData, type: 'Sub' })}
                                    className={cn(
                                        "flex-1 py-3 rounded-xl border text-xs font-black uppercase tracking-widest transition-all",
                                        formData.type === 'Sub'
                                            ? "bg-blue-50 border-blue-200 text-blue-700 shadow-sm shadow-blue-100"
                                            : "bg-muted/30 border-border text-muted-foreground hover:bg-muted/50"
                                    )}
                                >
                                    Sub Godown
                                </button>
                            </div>
                        </div>

                        <SearchableSelect
                            label="Assigned Manager"
                            placeholder="Select Godown Manager"
                            options={MOCK_MANAGERS.map(m => `${m.name} (${m.role})`)}
                            value={MOCK_MANAGERS.find(m => m.id === formData.managerId) ? `${MOCK_MANAGERS.find(m => m.id === formData.managerId).name} (${MOCK_MANAGERS.find(m => m.id === formData.managerId).role})` : ''}
                            onChange={(e) => {
                                const selectedLabel = e.target.value;
                                const manager = MOCK_MANAGERS.find(m => `${m.name} (${m.role})` === selectedLabel);
                                setFormData({ ...formData, managerId: manager ? manager.id : '' });
                            }}
                        />

                        <div className="space-y-1.5">
                            <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Full Address</label>
                            <textarea
                                className="w-full min-h-[100px] bg-background border border-border rounded-xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                                placeholder="Enter complete address..."
                                value={formData.address}
                                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-3 pt-4 border-t border-border mt-4">
                        <ActionButton
                            label="Cancel"
                            onClick={() => setIsAddModalOpen(false)}
                            className="flex-1 h-12 uppercase tracking-widest text-xs font-bold"
                        />
                        <ActionButton
                            variant="primary"
                            label="Create Godown"
                            onClick={handleAddGodown}
                            disabled={!formData.name || !formData.managerId || !formData.address}
                            className="flex-[2] h-12 uppercase tracking-widest text-xs font-bold"
                        />
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default GodownList;
