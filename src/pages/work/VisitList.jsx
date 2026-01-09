import React, { useState, useEffect, useMemo } from 'react';
import { Search, Plus, List as ListIcon, LayoutGrid, Filter, Download, History, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { cn } from '../../lib/utils';

import Modal from '../../components/ui/Modal';
import VisitManager from './VisitManager';
import EmptyState from '../../components/ui/EmptyState';
import VisitStats from './components/VisitStats';
import VisitTable from './components/VisitTable';
import VisitGrid from './components/VisitGrid';
import VisitDetailModal from './components/VisitDetailModal';

import { MOCK_VISITS } from './mockData';
import { visitAPI } from '../../services/api';

const VisitList = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const filterId = searchParams.get('employeeId');
    const filterScope = searchParams.get('scope');

    const [searchTerm, setSearchTerm] = useState('');
    const [viewMode, setViewMode] = useState('list');
    const [isVisitModalOpen, setIsVisitModalOpen] = useState(false);
    const [selectedVisit, setSelectedVisit] = useState(null);
    const [visits, setVisits] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchVisits();
    }, [filterId]);

    const fetchVisits = async () => {
        try {
            setIsLoading(true);

            if (filterId) {
                const response = await visitAPI.getByEntityId(filterId);
                const visitsData = response?.data || response?.visits || (Array.isArray(response) ? response : []);
                const mappedVisits = mapVisitsData(visitsData);
                setVisits(mappedVisits);
                console.log("✅ Visits by entity loaded:", mappedVisits.length);
            } else {
                const response = await visitAPI.getFarmerVisitCount();
                const visitsData = response?.data || response?.visits || (Array.isArray(response) ? response : []);
                const mappedVisits = mapVisitsData(visitsData);
                
                if (mappedVisits.length > 0) {
                    setVisits(mappedVisits);
                    console.log("✅ All visits loaded:", mappedVisits.length);
                } else {
                    setVisits(MOCK_VISITS);
                    console.log("ℹ️ Using mock visits data");
                }
            }
        } catch (error) {
            console.error("❌ Failed to fetch visits:", error);
            setVisits(MOCK_VISITS);
        } finally {
            setIsLoading(false);
        }
    };

    const mapVisitsData = (data) => {
        if (!Array.isArray(data)) return [];
        return data.map(v => ({
            id: v._id || v.id,
            date: v.date || (v.createdAt ? new Date(v.createdAt).toISOString().split('T')[0] : ''),
            visitBy: v.salesOfficerId?.name || v.salesOfficerName || 'Unknown',
            officerId: v.salesOfficerId?._id || v.salesOfficerId || '',
            farmerIds: v.farmerIds || [],
            farmersCount: v.farmerIds?.length || 0,
            tehsil: v.location || '',
            location: v.location || '',
            startTime: v.startTime || '',
            endTime: v.endTime || '',
            status: v.endTime ? 'Completed' : 'In Progress',
            duration: calculateDuration(v.startTime, v.endTime),
            createdAt: v.createdAt,
            ...v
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

    const filteredVisits = useMemo(() => {
        return visits.filter(visit => {
            const matchesSearch =
                (visit.visitBy || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                (visit.tehsil || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                (visit.id || '').toLowerCase().includes(searchTerm.toLowerCase());

            let matchesContext = true;
            if (filterId && !searchParams.get('employeeId')) {
                if (filterScope === 'team') {
                    matchesContext = visit.officerId === filterId || ['SO101', 'SO102', 'SO103'].includes(visit.officerId);
                } else {
                    matchesContext = visit.officerId === filterId;
                }
            }

            return matchesSearch && matchesContext;
        });
    }, [visits, searchTerm, filterId, filterScope]);

    const handleClearFilters = () => {
        setSearchTerm('');
        setSearchParams({});
    };

    const handleVisitCreated = () => {
        setIsVisitModalOpen(false);
        fetchVisits();
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-primary mx-auto"></div>
                    <p className="mt-4 text-lg font-medium text-foreground">Loading Visits...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-foreground">Visit History</h1>
                    <p className="text-muted-foreground font-medium flex items-center gap-2">
                        <History size={16} className="text-primary" />
                        Track and manage all field visit activities
                    </p>
                </div>
                <button
                    onClick={() => setIsVisitModalOpen(true)}
                    className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-2xl font-black transition-all shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 whitespace-nowrap"
                >
                    <Plus size={20} />
                    Start New Visit
                </button>
            </div>

            {filterId && (
                <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-700 animate-in fade-in slide-in-from-top-2">
                    <span className="font-bold">Filtered View:</span>
                    <span>Showing visits for <span className="font-black">{filterId}</span> ({filterScope === 'team' ? 'Team View' : 'Individual View'})</span>
                    <button onClick={handleClearFilters} className="ml-auto p-1 hover:bg-blue-100 rounded-full transition-colors"><X size={16} /></button>
                </div>
            )}

            <VisitStats visits={visits} />

            <div className="bg-card border border-border rounded-2xl p-4 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="relative w-full md:w-96 group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/50 group-focus-within:text-primary transition-colors" size={18} />
                    <input
                        type="text"
                        placeholder="Search by ID, Officer, or Tehsil..."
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
                <VisitTable visits={filteredVisits} onSelectVisit={setSelectedVisit} />
            ) : (
                <VisitGrid visits={filteredVisits} onSelectVisit={setSelectedVisit} />
            )}

            {filteredVisits.length === 0 && (
                <EmptyState
                    icon={History}
                    title="No visits found"
                    description="Try adjusting your search terms or start a new visit activity."
                />
            )}

            <Modal
                isOpen={isVisitModalOpen}
                onClose={() => setIsVisitModalOpen(false)}
                title="Field Visit Manager"
                maxWidth="max-w-7xl"
            >
                <VisitManager isModal={true} onClose={handleVisitCreated} />
            </Modal>

            <VisitDetailModal
                isOpen={!!selectedVisit}
                onClose={() => setSelectedVisit(null)}
                visit={selectedVisit}
            />
        </div>
    );
};

export default VisitList;