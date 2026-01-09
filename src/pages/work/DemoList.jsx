import React, { useState } from 'react';
import { Search, Plus, List as ListIcon, LayoutGrid, Filter, Download, FlaskConical, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { cn } from '../../lib/utils';

// Components
import Modal from '../../components/ui/Modal';
import DemoManager from './DemoManager';
import EmptyState from '../../components/ui/EmptyState';
import DemoStats from './components/DemoStats';
import DemoTable from './components/DemoTable';
import DemoGrid from './components/DemoGrid';
import DemoDetailModal from './components/DemoDetailModal';

// Mock Data
import { MOCK_DEMOS } from './mockData';

/**
 * DemoList - Product demonstration tracking
 * Orchestrates specialized components for showcasing product efficacy history.
 * 
 * @component
 */
const DemoList = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const filterId = searchParams.get('employeeId');
    const filterScope = searchParams.get('scope');

    const [searchTerm, setSearchTerm] = useState('');
    const [viewMode, setViewMode] = useState('list');
    const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
    const [selectedDemo, setSelectedDemo] = useState(null);

    const filteredDemos = MOCK_DEMOS.filter(demo => {
        // 1. Text Search
        const searchLower = searchTerm.toLowerCase();
        const matchesSearch =
            demo.visitBy.toLowerCase().includes(searchLower) ||
            demo.tehsil.toLowerCase().includes(searchLower) ||
            demo.id.toLowerCase().includes(searchLower) ||
            demo.product.toLowerCase().includes(searchLower) ||
            demo.crop.toLowerCase().includes(searchLower);

        // 2. Employee Context Filter
        let matchesContext = true;
        if (filterId) {
            if (filterScope === 'team') {
                matchesContext = demo.officerId === filterId || ['SO101', 'SO102', 'SO103'].includes(demo.officerId);
            } else {
                matchesContext = demo.officerId === filterId;
            }
        }

        return matchesSearch && matchesContext;
    });

    const handleClearFilters = () => {
        setSearchTerm('');
        setSearchParams({});
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
            {/* Header Section */}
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

            {/* Statistics Row Component */}
            <DemoStats demos={MOCK_DEMOS} />

            {/* Filters & Actions Bar */}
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

            {/* Content Section (List or Grid) */}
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

            {/* Demo Manager Modal (Using Existing Component) */}
            <Modal
                isOpen={isDemoModalOpen}
                onClose={() => setIsDemoModalOpen(false)}
                title="Field Demo Manager"
                maxWidth="max-w-7xl"
            >
                <DemoManager isModal={true} onClose={() => setIsDemoModalOpen(false)} />
            </Modal>

            {/* Demo Details Modal Component */}
            <DemoDetailModal
                isOpen={!!selectedDemo}
                onClose={() => setSelectedDemo(null)}
                demo={selectedDemo}
            />
        </div>
    );
};

export default DemoList;
