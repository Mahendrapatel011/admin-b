import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Info, Download, TrendingUp, AlertTriangle } from 'lucide-react';
import { cn } from '../../lib/utils';

import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import InventoryTable from '../../components/features/product/shared/InventoryTable';
import StockProtTable from './components/StockProtTable';
import { stockAPI, salesOfficerAPI } from '../../services/api';

const STOCK_FILTERS = [
    { label: 'Available Stock', value: 'Available', color: 'bg-emerald-500' },
    { label: 'Expired Stock', value: 'Expired', color: 'bg-rose-500' },
    { label: 'Damaged Stock', value: 'Damaged', color: 'bg-orange-500' },
    { label: 'Finish Stock', value: 'Finish', color: 'bg-red-500' },
    { label: 'Stock Prot', value: 'Prot', color: 'bg-indigo-500' },
];

const EmployeeStockView = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [activeFilter, setActiveFilter] = useState('Available');
    const [isLoading, setIsLoading] = useState(true);
    const [employee, setEmployee] = useState(null);
    const [stock, setStock] = useState([]);
    const [stockRequests, setStockRequests] = useState([]);
    const [shipments, setShipments] = useState([]);

    useEffect(() => {
        loadStockData();
    }, [id]);

    const loadStockData = async () => {
        setIsLoading(true);
        try {
            const [empRes, stockRes, requestsRes, shipmentsRes] = await Promise.all([
                salesOfficerAPI.getAll(),
                stockAPI.getEmployeeStock(id),
                stockAPI.getRequests(id),
                stockAPI.getShipments(id)
            ]);

            if (empRes.success) {
                const emp = empRes.response.find(e => e._id === id);
                setEmployee(emp || { name: 'Employee', designation: 'Staff' });
            }

            if (stockRes.success) {
                setStock(stockRes.data || []);
            }

            if (requestsRes.success) {
                setStockRequests(requestsRes.data || []);
            }

            if (shipmentsRes.success) {
                setShipments(shipmentsRes.data || []);
            }
        } catch (error) {
            console.error("Failed to load stock data:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const possessionStock = useMemo(() => {
        return stock.filter(item => {
            if (activeFilter === 'Finish') return item.quantity === 0;
            if (activeFilter === 'Prot') return false;
            return item.status === activeFilter;
        });
    }, [stock, activeFilter]);

    const handleConfirmReceipt = async (shipmentId) => {
        try {
            await stockAPI.confirmShipment(shipmentId);
            loadStockData();
        } catch (error) {
            console.error("Failed to confirm shipment:", error);
        }
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                    <p className="text-muted-foreground">Loading stock data...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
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
                    description={`Auditing physical stock currently held by ${employee?.name} (${employee?.designation}).`}
                    actions={[
                        { label: "Possession Audit Report", icon: Download, variant: "outline", onClick: () => { } }
                    ]}
                />
            </div>

            <Card className="p-6 border-border/60 shadow-xl shadow-primary/[0.02]">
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
                            requests={stockRequests}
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
