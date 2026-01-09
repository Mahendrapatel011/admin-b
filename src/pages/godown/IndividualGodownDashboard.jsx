import React, { useState, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Edit, FileText } from 'lucide-react';

// Components
import PageHeader from '../../components/ui/PageHeader';
import MetricsGrid from '../../components/ui/MetricsGrid';
import { Package, TrendingUp, ShieldCheck, AlertTriangle } from 'lucide-react';
import GodownInfoSection from './components/GodownInfoSection';
import InventoryTableSection from './components/InventoryTableSection';
import StockProtSection from './components/StockProtSection';
import GodownModals from './components/GodownModals';

// Mock Data
import {
    getGodownData,
    INITIAL_INVENTORY,
    MOCK_MANAGERS,
    MOCK_AREA_MANAGERS,
    MOCK_INWARD_REQUESTS,
    MOCK_OUTWARD_SHIPMENTS,
    STOCK_FILTERS,
    applyAutoExpiry
} from './mockData';

const IndividualGodownDashboard = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    // Data State
    const [godownData] = useState(getGodownData(id));
    const [inventory, setInventory] = useState(() => applyAutoExpiry(INITIAL_INVENTORY));

    // UI State
    const [stockFilter, setStockFilter] = useState('Available');
    const [inventorySearchTerm, setInventorySearchTerm] = useState('');
    const [inventoryCurrentPage, setInventoryCurrentPage] = useState(1);
    const [inventoryItemsPerPage, setInventoryItemsPerPage] = useState(10);
    const [activeActionMenu, setActiveActionMenu] = useState(null);

    // Modal State
    const [modals, setModals] = useState({
        changeManager: false,
        updateStock: false,
        transport: false
    });

    // Sub-data for Modals
    const [newManagerId, setNewManagerId] = useState('');
    const [selectedStockItem, setSelectedStockItem] = useState(null);
    const [selectedBatch, setSelectedBatch] = useState(null);
    const [challanItems, setChallanItems] = useState([]);
    const [currentChallanQty, setCurrentChallanQty] = useState('');

    // Update Stock Form
    const [updateQty, setUpdateQty] = useState('');
    const [updatePrice, setUpdatePrice] = useState('');
    const [updateBatchNumber, setUpdateBatchNumber] = useState('');
    const [updateExpiryDate, setUpdateExpiryDate] = useState('');

    // Transport Form
    const [transportForm, setTransportForm] = useState({
        to: '',
        quantity: '',
        vehicleNumber: '',
        driverName: '',
        driverMobile: '',
        transportName: '',
        biltyNumber: '',
        transportType: 'personal'
    });


    // Dynamic filters
    const availableFilters = godownData.name === 'Central Warehouse A'
        ? STOCK_FILTERS.filter(f => f.value !== 'Prot')
        : STOCK_FILTERS;

    // Inventory filtering & pagination
    const filteredInventory = inventory.filter(item => {
        const matchesStatus = stockFilter === 'Available'
            ? (item.status === 'Available' || item.status === 'Low Stock')
            : item.status === stockFilter;

        const matchesSearch = inventorySearchTerm.trim() !== '' ? (
            item.product.toLowerCase().includes(inventorySearchTerm.toLowerCase()) ||
            item.sku.toLowerCase().includes(inventorySearchTerm.toLowerCase()) ||
            item.category.toLowerCase().includes(inventorySearchTerm.toLowerCase())
        ) : true;

        return matchesStatus && matchesSearch;
    });

    const totalInventoryPages = Math.ceil(filteredInventory.length / inventoryItemsPerPage);
    const inventoryStartIndex = (inventoryCurrentPage - 1) * inventoryItemsPerPage;
    const paginatedInventory = filteredInventory.slice(inventoryStartIndex, inventoryStartIndex + inventoryItemsPerPage);

    // Handlers
    const handleUpdateManager = useCallback(() => {
        alert(`Manager Updated to ID: ${newManagerId} `);
        setModals(prev => ({ ...prev, changeManager: false }));
    }, [newManagerId]);

    const handleStockUpdate = useCallback(() => {
        setInventory(prev => prev.map(item => {
            if (item.id === selectedStockItem.id) {
                const currentDate = new Date();
                const currentYearMonth = currentDate.toISOString().slice(0, 7);
                let newStatus = updateExpiryDate && updateExpiryDate < currentYearMonth ? 'Expired' : 'Available';
                return { ...item, quantity: parseInt(updateQty), status: newStatus, batchNumber: updateBatchNumber, expiryDate: updateExpiryDate };
            }
            return item;
        }));
        setModals(prev => ({ ...prev, updateStock: false }));
        // Reset form
        setUpdateQty(''); setUpdatePrice(''); setUpdateBatchNumber(''); setUpdateExpiryDate('');
    }, [selectedStockItem, updateQty, updateBatchNumber, updateExpiryDate]);

    const handleCreateChallan = useCallback(() => {
        alert(`Delivery Challan created for ${challanItems.length} items!`);
        setModals(prev => ({ ...prev, transport: false }));
    }, [challanItems.length]);

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <PageHeader
                title={godownData.name}
                description={`${godownData.type} Godown • Warehouse ID: #${id} • Detailed Inventory & status`}
                backButton={true}
                actions={[
                    { label: "Edit Details", icon: Edit, variant: "outline", onClick: () => { } },
                    {
                        label: "Delivery Challan",
                        icon: FileText,
                        variant: "primary",
                        onClick: () => {
                            setSelectedStockItem(null); setSelectedBatch(null); setChallanItems([]); setCurrentChallanQty('');
                            setTransportForm({ to: '', transportType: 'personal', vehicleNumber: '', driverName: '', driverMobile: '', transportName: '', biltyNumber: '' });
                            setModals(prev => ({ ...prev, transport: true }));
                        }
                    }
                ]}
            />

            <MetricsGrid
                stats={[
                    { label: "Total Inventory", value: godownData.stats.totalItems, icon: Package, color: "text-blue-600", bg: "bg-blue-50" },
                    { label: "Stock Value", value: godownData.stats.stockValue, icon: TrendingUp, color: "text-emerald-600", bg: "bg-emerald-50" },
                    { label: "Storage Capacity", value: godownData.stats.capacityUsed, icon: ShieldCheck, color: "text-indigo-600", bg: "bg-indigo-50" },
                    { label: "Low Stock Alerts", value: godownData.stats.lowStockItems, icon: AlertTriangle, color: "text-rose-600", bg: "bg-rose-50", trend: "down" }
                ]}
                cols={4}
            />

            <GodownInfoSection
                manager={godownData.manager}
                address={godownData.address}
                onChangeManager={() => setModals(prev => ({ ...prev, changeManager: true }))}
            />

            {stockFilter === 'Prot' && godownData.name !== 'Central Warehouse A' ? (
                <StockProtSection
                    inwardRequests={MOCK_INWARD_REQUESTS}
                    outwardShipments={MOCK_OUTWARD_SHIPMENTS}
                />
            ) : (
                <InventoryTableSection
                    inventory={paginatedInventory}
                    stockFilter={stockFilter}
                    setStockFilter={setStockFilter}
                    stockFilters={availableFilters}
                    searchTerm={inventorySearchTerm}
                    setSearchTerm={setInventorySearchTerm}
                    pagination={{
                        currentPage: inventoryCurrentPage,
                        totalPages: totalInventoryPages,
                        onPageChange: setInventoryCurrentPage,
                        pageSize: inventoryItemsPerPage,
                        onPageSizeChange: setInventoryItemsPerPage,
                        totalEntries: filteredInventory.length,
                        startEntry: inventoryStartIndex + 1,
                        endEntry: Math.min(inventoryStartIndex + inventoryItemsPerPage, filteredInventory.length)
                    }}
                    onUpdateStock={(item) => {
                        setSelectedStockItem(item);
                        setUpdateQty(item.quantity);
                        setModals(prev => ({ ...prev, updateStock: true }));
                    }}
                    onViewHistory={(item) => navigate(`/ godown / ${id} /stock/${item.id} `, { state: { product: item } })}
                    activeActionMenu={activeActionMenu}
                    setActiveActionMenu={setActiveActionMenu}
                />
            )}

            <GodownModals
                modals={modals}
                setModals={setModals}
                godownData={godownData}
                mockManagers={MOCK_MANAGERS}
                mockAreaManagers={MOCK_AREA_MANAGERS}
                inventory={inventory}
                newManagerId={newManagerId}
                setNewManagerId={setNewManagerId}
                selectedStockItem={selectedStockItem}
                setSelectedStockItem={setSelectedStockItem}
                selectedBatch={selectedBatch}
                setSelectedBatch={setSelectedBatch}
                challanItems={challanItems}
                setChallanItems={setChallanItems}
                currentChallanQty={currentChallanQty}
                setCurrentChallanQty={setCurrentChallanQty}
                updateQty={updateQty}
                setUpdateQty={setUpdateQty}
                updatePrice={updatePrice}
                setUpdatePrice={setUpdatePrice}
                updateBatchNumber={updateBatchNumber}
                setUpdateBatchNumber={setUpdateBatchNumber}
                updateExpiryDate={updateExpiryDate}
                setUpdateExpiryDate={setUpdateExpiryDate}
                transportForm={transportForm}
                setTransportForm={setTransportForm}
                onUpdateManager={handleUpdateManager}
                onStockUpdate={handleStockUpdate}
                onCreateChallan={handleCreateChallan}
            />
        </div>
    );
};

export default IndividualGodownDashboard;
