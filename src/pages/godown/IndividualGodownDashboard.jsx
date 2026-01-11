import React, { useState, useCallback, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Edit, FileText } from 'lucide-react';
import { godownAPI, stockAPI, employeeAPI, salesOfficerAPI, productAPI } from '../../services/api';

// Components
import PageHeader from '../../components/ui/PageHeader';
import MetricsGrid from '../../components/ui/MetricsGrid';
import { Package, TrendingUp, ShieldCheck, AlertTriangle } from 'lucide-react';
import GodownInfoSection from './components/GodownInfoSection';
import InventoryTableSection from './components/InventoryTableSection';
import StockProtSection from './components/StockProtSection';
import GodownModals from './components/GodownModals';
import Loader from '../../components/ui/Loader';

const STOCK_FILTERS = [
    { label: 'Available Stock', value: 'Available', color: 'bg-emerald-500' },
    { label: 'Expired Stock', value: 'Expired', color: 'bg-rose-500' },
    { label: 'Damaged Stock', value: 'Damaged', color: 'bg-orange-500' },
    { label: 'Loss Stock', value: 'Loss', color: 'bg-purple-500' },
    { label: 'Finish Stock', value: 'Finish_Stock', color: 'bg-red-500' },
    { label: 'Order Stock', value: 'Order', color: 'bg-cyan-500' },
];

const IndividualGodownDashboard = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    // Data State
    const [isLoading, setIsLoading] = useState(true);
    const [godown, setGodown] = useState(null);
    const [managerDetails, setManagerDetails] = useState(null);
    const [inventory, setInventory] = useState([]);

    // Additional data for Modals
    const [allManagers, setAllManagers] = useState([]);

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

    useEffect(() => {
        loadData();
    }, [id]);

    const loadData = async () => {
        setIsLoading(true);
        try {
            const [godownRes, stockRes, managersRes, productsRes] = await Promise.all([
                godownAPI.getById(id),
                stockAPI.getGodownStock(id),
                salesOfficerAPI.getAll(),
                productAPI.getAll()
            ]);

            if (godownRes.success) {
                setGodown(godownRes.data);
                // Fetch manager details if managerId exists
                if (godownRes.data.managerId) {
                    try {
                        const empRes = await employeeAPI.getById(godownRes.data.managerId);
                        if (empRes.success || empRes.data) setManagerDetails(empRes.data || empRes);
                        // Note: inconsistent return structure in some APIs, handle appropriately
                    } catch (e) {
                        console.warn("Could not fetch manager details", e);
                    }
                }
            } else {
                console.error("Failed to load godown");
                // navigate('/godown'); // Optional: redirect if not found
            }

            let finalInventory = [];
            if (stockRes.success) {
                finalInventory = stockRes.data || [];
            }

            // Merge Master Products for "Finish Stock" view (Show all defined products)
            const allProducts = Array.isArray(productsRes) ? productsRes : (productsRes?.data || []);
            if (Array.isArray(allProducts)) {
                allProducts.forEach(prod => {
                    const prodName = prod.productName;
                    const skus = prod.skuPacking || [];

                    skus.forEach(skuObj => {
                        // Check if exists in inventory (fuzzy match on product/sku)
                        const exists = finalInventory.find(i =>
                            i.product === prodName &&
                            // Some inconsistency in SKU naming vs ID, try best match
                            (i.sku === skuObj.sku || i.sku === skuObj.packingSize)
                        );

                        if (!exists) {
                            finalInventory.push({
                                _id: `synth_${prod._id}_${skuObj._id || Math.random()}`,
                                product: prodName,
                                sku: skuObj.sku,
                                category: prod.productCategory || 'Uncategorized',
                                quantity: 0,
                                unit: skuObj.unit || 'Units',
                                status: 'Out of Stock', // Default status for 0 qty
                                isSynthetic: true
                            });
                        }
                    });
                });
            }

            setInventory(finalInventory);

            if (managersRes.success) {
                setAllManagers(managersRes.data || managersRes.response || []);
            }

        } catch (error) {
            console.error("Error loading dashboard data:", error);
        } finally {
            setIsLoading(false);
        }
    };


    // Dynamic filters
    const availableFilters = STOCK_FILTERS;

    // Inventory filtering & pagination
    const filteredInventory = inventory.filter(item => {
        const matchesStatus = stockFilter === 'Finish_Stock'
            ? true // Show ALL items (Master List + Inventory)
            : stockFilter === 'Available'
                ? (item.status === 'Available' || item.status === 'Low Stock' || (item.quantity > 0 && ['Expired', 'Damaged', 'Loss', 'Out of Stock'].indexOf(item.status) === -1))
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
    const handleUpdateManager = useCallback(async () => {
        // Implement Manager Update API call here
        try {
            const res = await godownAPI.update(id, { managerId: newManagerId });
            if (res.success) {
                setGodown(res.data);
                // Refresh manager details
                const empRes = await employeeAPI.getById(newManagerId);
                if (empRes.success || empRes.data) setManagerDetails(empRes.data || empRes);

                setModals(prev => ({ ...prev, changeManager: false }));
            }
        } catch (e) {
            console.error("Update manager failed", e);
        }
    }, [newManagerId, id]);

    const handleStockUpdate = useCallback(async () => {
        if (!selectedStockItem) return;

        try {
            // Handle Synthetic Items (First time stock creation)
            if (selectedStockItem.isSynthetic) {
                const payload = {
                    godownId: id,
                    product: selectedStockItem.product,
                    sku: selectedStockItem.sku,
                    category: selectedStockItem.category,
                    quantity: parseInt(updateQty),
                    unit: selectedStockItem.unit,
                    status: 'Available'
                };
                const res = await stockAPI.createStock(payload);
                if (res.success) {
                    setInventory(prev => prev.map(item => item._id === selectedStockItem._id ? res.data : item));
                    setModals(prev => ({ ...prev, updateStock: false }));
                    setUpdateQty(''); setUpdatePrice(''); setUpdateBatchNumber(''); setUpdateExpiryDate('');
                }
                return;
            }

            const updateData = {
                quantity: parseInt(updateQty),
                status: updateExpiryDate && new Date(updateExpiryDate) < new Date() ? 'Expired' : selectedStockItem.status === 'Available' ? 'Available' : selectedStockItem.status
            };

            const res = await stockAPI.updateStock(selectedStockItem._id, updateData);
            if (res.success) {
                setInventory(prev => prev.map(item => item._id === selectedStockItem._id ? res.data : item));
                setModals(prev => ({ ...prev, updateStock: false }));
                setUpdateQty(''); setUpdatePrice(''); setUpdateBatchNumber(''); setUpdateExpiryDate('');
            }
        } catch (e) {
            console.error("Stock update failed", e);
            alert("Failed to update stock");
        }
    }, [selectedStockItem, updateQty, updateBatchNumber, updateExpiryDate, id]);

    const handleCreateChallan = useCallback(async (manualItems) => {
        const itemsToProcess = Array.isArray(manualItems) ? manualItems : challanItems;

        if (itemsToProcess.length === 0 || !transportForm.to) return;

        try {
            // 1. Create Inward Shipments for the Area Manager
            const transportDetail = transportForm.transportType === 'personal'
                ? `Vehicle: ${transportForm.vehicleNumber}, Driver: ${transportForm.driverName} (${transportForm.driverMobile})`
                : `${transportForm.transportName} (Bilty: ${transportForm.biltyNumber})`;

            const shipmentPromises = itemsToProcess.map(item => {
                return stockAPI.createShipment({
                    employeeId: transportForm.to,
                    product: item.product.product, // Product Name
                    quantity: item.quantity.toString(),
                    from: `${godown?.name || 'Godown'} [${transportDetail}]`,
                    status: 'In Transit'
                });
            });

            // 2. Deduct Stock from Godown
            const deductionPromises = itemsToProcess.map(item => {
                const currentQty = item.product.quantity || 0;
                const newQty = Math.max(0, currentQty - item.quantity);
                return stockAPI.updateStock(item.product._id, { quantity: newQty });
            });

            await Promise.all([...shipmentPromises, ...deductionPromises]);

            alert(`Delivery Challan Created! ${itemsToProcess.length} items dispatched to Area Manager.`);
            setModals(prev => ({ ...prev, transport: false }));
            setChallanItems([]);
            setTransportForm({ to: '', transportType: 'personal', vehicleNumber: '', driverName: '', driverMobile: '', transportName: '', biltyNumber: '' });
            loadData(); // Refresh inventory
        } catch (e) {
            console.error("Challan creation failed", e);
            alert("Failed to process delivery challan");
        }
    }, [challanItems, transportForm, godown, id]);


    const handleInwardStock = async (data) => {
        try {
            const productName = data.product.productName || data.product.name;
            const productSku = data.product.productId || data.product.sku;

            // Check if product already exists in inventory
            const existingItem = inventory.find(i =>
                i.product === productName &&
                i.sku === productSku
            );

            if (existingItem) {
                // Update existing stock
                const newQuantity = (existingItem.quantity || 0) + parseInt(data.quantity);
                await stockAPI.updateStock(existingItem._id, { quantity: newQuantity });
                alert('Stock Updated Successfully');
            } else {
                // Create new stock
                const payload = {
                    godownId: id,
                    product: productName,
                    sku: productSku || 'N/A',
                    category: data.product.category || data.product.productCategory || 'Uncategorized',
                    quantity: parseInt(data.quantity),
                    unit: data.product.unit || (data.product.skuPacking?.[0]?.unit) || 'Units',
                    status: 'Available'
                };
                await stockAPI.createStock(payload);
                alert('Stock Inwarded Successfully');
            }
            loadData(); // Refresh
            setModals(prev => ({ ...prev, inward: false }));
        } catch (error) {
            console.error('Inward Stock Failed:', error);
            alert('Failed to inward stock');
        }
    };

    if (isLoading) return <Loader />;
    if (!godown) return <div>Godown not found</div>;

    const stats = {
        totalItems: inventory.reduce((acc, item) => acc + (item.quantity || 0), 0),
        stockValue: 'N/A',
        capacityUsed: godown.capacity || 'N/A',
        lowStockItems: inventory.filter(i => (i.status === 'Low Stock' || (i.quantity < 10 && i.status === 'Available'))).length
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <PageHeader
                title={godown.name}
                description={`${godown.type} Godown • Warehouse ID: #${id} • Detailed Inventory & status`}
                backButton={true}
                actions={[
                    { label: "Edit Details", icon: Edit, variant: "outline", onClick: () => { } },
                    {
                        label: "Inward Stock",
                        icon: Package, // Or Import/Download icon or similar
                        variant: "outline",
                        onClick: () => setModals(prev => ({ ...prev, inward: true }))
                    },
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
                    { label: "Total Stock Qty", value: stats.totalItems, icon: Package, color: "text-blue-600", bg: "bg-blue-50" },
                    { label: "Stock Value", value: stats.stockValue, icon: TrendingUp, color: "text-emerald-600", bg: "bg-emerald-50" },
                    { label: "Capacity", value: stats.capacityUsed, icon: ShieldCheck, color: "text-indigo-600", bg: "bg-indigo-50" },
                    { label: "Low Stock Alerts", value: stats.lowStockItems, icon: AlertTriangle, color: "text-rose-600", bg: "bg-rose-50", trend: "down" }
                ]}
                cols={4}
            />

            <GodownInfoSection
                manager={{
                    name: managerDetails?.name || godown.managerName || 'Unassigned',
                    role: managerDetails?.designation || 'Godown Manager',
                    contact: managerDetails?.mobileNo || 'N/A',
                    email: managerDetails?.mailId || 'N/A',
                    assignedDate: 'N/A'
                }}
                address={godown.address}
                type={godown.type}
                onChangeManager={() => setModals(prev => ({ ...prev, changeManager: true }))}
            />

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
                onViewHistory={(item) => navigate(`/godown/${id}/stock/${item._id}`, { state: { product: item } })}
                activeActionMenu={activeActionMenu}
                setActiveActionMenu={setActiveActionMenu}
            />

            <GodownModals
                modals={modals}
                setModals={setModals}
                godownData={godown}
                allManagers={allManagers}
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
                onInwardStock={handleInwardStock}
            />
        </div>
    );
};

export default IndividualGodownDashboard;
