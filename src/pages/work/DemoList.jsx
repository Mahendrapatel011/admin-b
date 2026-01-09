import React, { useState, useEffect, useMemo } from 'react';
import { Search, Plus, List as ListIcon, LayoutGrid, Filter, Download, FlaskConical, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { cn } from '../../lib/utils';

import Modal from '../../components/ui/Modal';
import DemoManager from './DemoManager';
import EmptyState from '../../components/ui/EmptyState';
import DemoStats from './components/DemoStats';
import DemoTable from './components/DemoTable';
import DemoGrid from './components/DemoGrid';
import DemoDetailModal from './components/DemoDetailModal';

import { MOCK_DEMOS } from './mockData';
import { demoAPI } from '../../services/api';

const DemoList = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const filterId = searchParams.get('employeeId');
    const filterScope = searchParams.get('scope');

    const [searchTerm, setSearchTerm] = useState('');
    const [viewMode, setViewMode] = useState('list');
    const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
    const [selectedDemo, setSelectedDemo] = useState(null);
    const [demos, setDemos] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchDemos();
    }, [filterId]);

    const fetchDemos = async () => {
        try {
            setIsLoading(true);

            if (filterId) {
                const response = await demoAPI.getByEntityId(filterId);
                const demosData = response?.data || response?.demos || (Array.isArray(response) ? response : []);
                const mappedDemos = mapDemosData(demosData);
                setDemos(mappedDemos);
                console.log("✅ Demos by entity loaded:", mappedDemos.length);
            } else {
                const response = await demoAPI.getFarmerCount();
                const demosData = response?.data || response?.demos || (Array.isArray(response) ? response : []);
                const mappedDemos = mapDemosData(demosData);

                if (mappedDemos.length > 0) {
                    setDemos(mappedDemos);
                    console.log("✅ All demos loaded:", mappedDemos.length);
                } else {
                    setDemos(MOCK_DEMOS);
                    console.log("ℹ️ Using mock demos data");
                }
            }
        } catch (error) {
            console.error("❌ Failed to fetch demos:", error);
            setDemos(MOCK_DEMOS);
        } finally {
            setIsLoading(false);
        }
    };

    const mapDemosData = (data) => {
        if (!Array.isArray(data)) return [];
        return data.map(d => ({
            id: d._id || d.id,
            date: d.date || (d.createdAt ? new Date(d.createdAt).toISOString().split('T')[0] : ''),
            visitBy: d.salesOfficerId?.name || d.salesOfficerName || 'Unknown',
            officerId: d.salesOfficerId?._id || d.salesOfficerId || '',
            farmerId: d.farmerId || [],
            farmersCount: Array.isArray(d.farmerId) ? d.farmerId.length : 1,
            tehsil: d.location || '',
            location: d.location || '',
            product: Array.isArray(d.products) ? d.products.join(', ') : (d.products || ''),
            products: d.products || [],
            crop: Array.isArray(d.crops) ? d.crops.join(', ') : (d.crops || ''),
            crops: d.crops || [],
            startTime: d.startTime || '',
            endTime: d.endTime || '',
            status: d.endTime ? 'Completed' : 'Scheduled',
            duration: calculateDuration(d.startTime, d.endTime),
            createdAt: d.createdAt,
            ...d
        }));
    };

    const calculateDuration = (start, end) => {
        if (!start || !end) return 'Ongoing';
        try {
            const [sh, sm] = start.split(':').map(Number);
            const [eh, em] = end.split(':').map(Number);
            const diffMins = (eh * 60 + em) - (sh * 60 + sm);
            if (diffMins < 60) return `${diffMins} mins`;
            return `${Math.floor(diffMins / 60)}h ${diffMins % 60}m`;
        } catch {
            return 'N/A';
        }
    };

    const filteredDemos = useMemo(() => {
        return demos.filter(demo => {
            const searchLower = searchTerm.toLowerCase();
            const matchesSearch =
                (demo.visitBy || '').toLowerCase().includes(searchLower) ||
                (demo.tehsil || '').toLowerCase().includes(searchLower) ||
                (demo.id || '').toLowerCase().includes(searchLower) ||
                (demo.product || '').toLowerCase().includes(searchLower) ||
                (demo.crop || '').toLowerCase().includes(searchLower);

            let matchesContext = true;
            if (filterId && !searchParams.get('employeeId')) {
                if (filterScope === 'team') {
                    matchesContext = demo.officerId === filterId || ['SO101', 'SO102', 'SO103'].includes(demo.officerId);
                } else {
                    matchesContext = demo.officerId === filterId;
                }
            }

            return matchesSearch && matchesContext;
        });
    }, [demos, searchTerm, filterId, filterScope]);

    const handleClearFilters = () => {
        setSearchTerm('');
        setSearchParams({});
    };

    const handleDemoCreated = () => {
        setIsDemoModalOpen(false);
        fetchDemos();
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-primary mx-auto"></div>
                    <p className="mt-4 text-lg font-medium text-foreground">Loading Demos...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-foreground">Demo History</h1>
                    <p className="text-muted-foreground font-medium flex items-center gap-2">
                        <FlaskConical size={16} className="text-primary" />
                        Track and manage all product demonstration activities
                    </p>
                </div>
                <button
                    onClick={() => setIsDemoModalOpen(true)}
                    className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-2xl font-black transition-all shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 whitespace-nowrap"
                >
                    <Plus size={20} />
                    Start New Demo
                </button>
            </div>

            {filterId && (
                <div className="flex items-center gap-2 px-4 py-2 bg-purple-50 border border-purple-200 rounded-lg text-sm text-purple-700 animate-in fade-in slide-in-from-top-2">
                    <span className="font-bold">Filtered View:</span>
                    <span>Showing demos for <span className="font-black">{filterId}</span> ({filterScope === 'team' ? 'Team View' : 'Individual View'})</span>
                    <button onClick={handleClearFilters} className="ml-auto p-1 hover:bg-purple-100 rounded-full transition-colors"><X size={16} /></button>
                </div>
            )}

            <DemoStats demos={demos} />

            <div className="bg-card border border-border rounded-2xl p-4 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="relative w-full md:w-96 group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/50 group-focus-within:text-primary transition-colors" size={18} />
                    <input
                        type="text"
                        placeholder="Search by ID, Officer, Product, or Crop..."
                        className="w-full bg-background border border-border rounded-xl pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto">
                    <div className="flex items-center bg-muted/30 p-1 rounded-xl border border-border">
                        <button
                            onClick={() => setViewMode('list')}
                            className={cn(
                                "p-2 rounded-lg transition-all",
                                viewMode === 'list' ? "bg-white text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            <ListIcon size={18} />
                        </button>
                        <button
                            onClick={() => setViewMode('grid')}
                            className={cn(
                                "p-2 rounded-lg transition-all",
                                viewMode === 'grid' ? "bg-white text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            <LayoutGrid size={18} />
                        </button>
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2.5 border border-border rounded-xl text-xs font-black hover:bg-muted transition-all">
                        <Filter size={16} />
                        Filter
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2.5 bg-muted/50 border border-border rounded-xl text-xs font-black hover:bg-muted transition-all">
                        <Download size={16} />
                        Export
                    </button>
                </div>
            </div>

            {viewMode === 'list' ? (
                <DemoTable demos={filteredDemos} onSelectDemo={setSelectedDemo} />
            ) : (
                <DemoGrid demos={filteredDemos} onSelectDemo={setSelectedDemo} />
            )}

            {filteredDemos.length === 0 && (
                <EmptyState
                    icon={FlaskConical}
                    title="No demos found"
                    description="Try adjusting your search terms or start a new demo activity."
                />
            )}

            <Modal
                isOpen={isDemoModalOpen}
                onClose={() => setIsDemoModalOpen(false)}
                title="Field Demo Manager"
                maxWidth="max-w-7xl"
            >
                <DemoManager isModal={true} onClose={handleDemoCreated} />
            </Modal>

            <DemoDetailModal
                isOpen={!!selectedDemo}
                onClose={() => setSelectedDemo(null)}
                demo={selectedDemo}
            />
        </div>
    );
};

export default DemoList;