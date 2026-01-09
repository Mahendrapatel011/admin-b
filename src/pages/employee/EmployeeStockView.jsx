import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Info, Download, TrendingUp, AlertTriangle } from 'lucide-react';
import { cn } from '../../lib/utils';

// Components
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import InventoryTable from '../../components/features/product/shared/InventoryTable';
import StockProtTable from './components/StockProtTable';

// Mock Data
import { MOCK_EMPLOYEE_STOCK, MOCK_STOCK_REQUESTS, MOCK_INWARD_SHIPMENTS, STOCK_FILTERS } from './employeeStockMock';

/**
 * EmployeeStockView - Inventory possession tracking for specific employee
 * Orchestrates possession tables, requests, and shipment confirmations.
 * 
 * @component
 * @returns {JSX.Element} EmployeeStockView page component
 */
const EmployeeStockView = () => {
    useParams();
    const navigate = useNavigate();
    const [activeFilter, setActiveFilter] = useState('Available');
    const [shipments, setShipments] = useState(MOCK_INWARD_SHIPMENTS);

    // Mock Employee Context (Consistent with profile)
    const employee = { name: 'Amit Patel', role: 'Area Manager' };

    // Filtering logic for POSSESSION stock
    const possessionStock = useMemo(() => {
        return MOCK_EMPLOYEE_STOCK.filter(item => {
            if (activeFilter === 'Finish') return item.quantity === 0;
            if (activeFilter === 'Prot') return false; // Handled by specialized table
            return item.status === activeFilter;
        });
    }, [activeFilter]);

    const handleConfirmReceipt = (shipmentId) => {
        alert(`Confirming physical receipt for shipment: ${shipmentId}`);
        setShipments(prev => prev.filter(s => s.id !== shipmentId));
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
            {/* Contextual Navigation */}
            <div>
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-4 transition-colors font-bold text-[10px] uppercase tracking-widest"
                >
                    <ChevronLeft size={16} />
                    <span>Back to Employee Profile</span>
                </button>
                <PageHeader
                    title="Possession Inventory"
                    description={`Auditing physical stock currently held by ${employee.name} (${employee.role}).`}
                    actions={[
                        { label: "Possession Audit Report", icon: Download, variant: "outline", onClick: () => { } }
                    ]}
                />
            </div>

            <Card className="p-6 border-border/60 shadow-xl shadow-primary/[0.02]">
                {/* Status Segment Control */}
                <div className="flex flex-wrap bg-muted/50 p-1.5 rounded-2xl gap-1 mb-8 w-fit border border-border/50">
                    {STOCK_FILTERS.map(filter => (
                        <button
                            key={filter.value}
                            onClick={() => setActiveFilter(filter.value)}
                            className={cn(
                                "px-6 py-2.5 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all flex items-center gap-2.5",
                                activeFilter === filter.value
                                    ? "bg-background text-foreground shadow-lg scale-[1.02] border border-border/50"
                                    : "text-muted-foreground hover:text-foreground opacity-70 hover:opacity-100"
                            )}
                        >
                            <div className={cn("w-2 h-2 rounded-full transition-all", filter.color)} />
                            {filter.label}
                        </button>
                    ))}
                </div>

                <div className="space-y-6">
                    {activeFilter === 'Prot' ? (
                        <StockProtTable
                            requests={MOCK_STOCK_REQUESTS}
                            shipments={shipments}
                            onConfirmReceipt={handleConfirmReceipt}
                        />
                    ) : (
                        <InventoryTable
                            data={possessionStock}
                            activeFilter={activeFilter}
                            title={`${activeFilter} Stock Possession`}
                        />
                    )}
                </div>
            </Card>

            {/* Regulatory & Compliance Guidelines */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: "Possession Rule", icon: Info, text: "Verify physical quantity before confirming inward shipments.", color: "primary" },
                    { label: "Stock Request", icon: TrendingUp, text: "Raise replenishment requests 48 hours prior to stock out.", color: "indigo" },
                    { label: "Damage Protocol", icon: AlertTriangle, text: "Submit geo-tagged photos for all damage claims.", color: "rose" }
                ].map((item, idx) => (
                    <div key={idx} className={cn("p-5 rounded-2xl border flex items-center gap-4 shadow-sm bg-white", `border-${item.color}-100`)}>
                        <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center text-white shrink-0 shadow-lg", `bg-${item.color}-500 shadow-${item.color}-200`)}>
                            <item.icon size={24} />
                        </div>
                        <div>
                            <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest mb-0.5">{item.label}</p>
                            <p className="text-xs font-bold text-foreground leading-snug">{item.text}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default EmployeeStockView;
