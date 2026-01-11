import React, { useState, useEffect } from 'react';
import { User, Plus, Trash2 } from 'lucide-react';
import Modal from '../../../components/ui/Modal';
import SearchableSelect from '../../../components/ui/SearchableSelect';
import ActionButton from '../../../components/ui/ActionButton';
import { productAPI } from '../../../services/api';

const GodownModals = ({
    modals,
    setModals,
    godownData,
    allManagers, // Replaces mockManagers and mockAreaManagers
    inventory,
    newManagerId,
    setNewManagerId,
    selectedStockItem,
    setSelectedStockItem,
    selectedBatch,
    setSelectedBatch,
    challanItems,
    setChallanItems,
    currentChallanQty,
    setCurrentChallanQty,
    updateQty,
    setUpdateQty,
    updatePrice,
    setUpdatePrice,
    updateBatchNumber,
    setUpdateBatchNumber,
    updateExpiryDate,
    setUpdateExpiryDate,
    transportForm,
    setTransportForm,
    onUpdateManager,
    onStockUpdate,
    onInwardStock,
    onCreateChallan
}) => {
    const close = (name) => setModals(prev => ({ ...prev, [name]: false }));

    const [masterProducts, setMasterProducts] = useState([]);
    const [inwardForm, setInwardForm] = useState({ product: null, quantity: '' });

    useEffect(() => {
        if (modals.inward && masterProducts.length === 0) {
            const fetchProducts = async () => {
                try {
                    const res = await productAPI.getAll();
                    let prods = [];
                    if (Array.isArray(res)) prods = res;
                    else if (res.data) prods = res.data;
                    else if (res.products) prods = res.products;

                    setMasterProducts(prods);
                } catch (e) {
                    console.error("Failed to fetch products for inward", e);
                }
            };
            fetchProducts();
        }
    }, [modals.inward]);

    // Show all active employees in dropdown to avoid "Empty List" confusion
    const areaManagers = allManagers;

    return (
        <>
            {/* Change Manager Modal */}
            <Modal
                isOpen={modals.changeManager}
                onClose={() => close('changeManager')}
                title="Change Godown Manager"
            >
                <div className="space-y-6 pb-40">
                    <div className="bg-muted/30 p-4 rounded-lg border border-border">
                        <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider block mb-2">
                            Current Manager
                        </label>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <User size={20} />
                            </div>
                            <div>
                                <p className="font-bold text-foreground">{godownData?.managerName || 'Unassigned'}</p>
                                <p className="text-xs text-muted-foreground">{godownData?.managerRole || 'Manager'}</p>
                            </div>
                        </div>
                    </div>

                    <SearchableSelect
                        label="Select New Manager"
                        placeholder="Search for an employee..."
                        options={allManagers.map(m => `${m.name} (${m.designation || 'Staff'})`)}
                        value={allManagers.find(m => m._id === newManagerId) ? `${allManagers.find(m => m._id === newManagerId).name} (${allManagers.find(m => m._id === newManagerId).designation})` : ''}
                        onChange={(e) => {
                            const selectedLabel = e.target.value;
                            const manager = allManagers.find(m => `${m.name} (${m.designation || 'Staff'})` === selectedLabel);
                            setNewManagerId(manager ? manager._id : '');
                        }}
                        required
                    />

                    <div className="flex justify-end gap-3 mt-6">
                        <ActionButton
                            label="Cancel"
                            variant="outline"
                            onClick={() => close('changeManager')}
                        />
                        <ActionButton
                            label="Update Manager"
                            variant="primary"
                            onClick={onUpdateManager}
                            disabled={!newManagerId}
                        />
                    </div>
                </div>
            </Modal>

            {/* update Stock Modal */}
            <Modal
                isOpen={modals.updateStock}
                onClose={() => close('updateStock')}
                title="Update Stock"
            >
                {selectedStockItem && (
                    <div className="space-y-6">
                        <div className="bg-muted/30 p-4 rounded-lg border border-border">
                            <h4 className="font-bold text-foreground mb-1">{selectedStockItem.product}</h4>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <span className="bg-background px-2 py-0.5 rounded border border-border">SKU: {selectedStockItem.sku}</span>
                                <span>•</span>
                                <span>Category: {selectedStockItem.category}</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm font-medium text-muted-foreground block mb-1.5">
                                    New Quantity ({selectedStockItem.unit}) <span className="text-destructive">*</span>
                                </label>
                                <input
                                    type="number"
                                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                    placeholder="e.g. 100"
                                    autoFocus
                                    value={updateQty}
                                    onChange={(e) => setUpdateQty(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="text-sm font-medium text-muted-foreground block mb-1.5">
                                    Status
                                </label>
                                <input
                                    type="text"
                                    disabled
                                    className="w-full bg-muted border border-border rounded-lg px-3 py-2 text-sm text-muted-foreground"
                                    value={selectedStockItem.status}
                                />
                            </div>
                            <div>
                                <label className="text-sm font-medium text-muted-foreground block mb-1.5">
                                    Expiry Date
                                </label>
                                <input
                                    type="month"
                                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                    value={updateExpiryDate}
                                    onChange={(e) => setUpdateExpiryDate(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 pt-2">
                            <ActionButton
                                label="Cancel"
                                variant="outline"
                                onClick={() => close('updateStock')}
                            />
                            <ActionButton
                                label="Update Stock"
                                variant="primary"
                                onClick={onStockUpdate}
                                disabled={!updateQty}
                            />
                        </div>
                    </div>
                )}
            </Modal>

            {/* Transport Stock / Delivery Challan Modal */}
            <Modal
                isOpen={modals.transport}
                onClose={() => close('transport')}
                title="Create Delivery Challan"
            >
                <div className="space-y-6">
                    <div className="p-4 bg-muted/30 rounded-lg border border-border space-y-4">
                        <h4 className="text-sm font-semibold flex items-center gap-2">
                            <Plus size={16} className="text-primary" /> Add Products to Challan
                        </h4>

                        <div className="grid grid-cols-12 gap-3 items-end">
                            <div className="col-span-8">
                                <label className="text-xs font-medium text-muted-foreground block mb-1">Select Product</label>
                                <select
                                    className="w-full bg-background border border-border rounded-md px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                    onChange={(e) => {
                                        const product = inventory.find(i => i._id === e.target.value);
                                        setSelectedStockItem(product);
                                    }}
                                    value={selectedStockItem ? selectedStockItem._id : ''}
                                >
                                    <option value="">Choose product...</option>
                                    {inventory.filter(i =>
                                        i.status === 'Available' || i.status === 'Low Stock'
                                    ).map(item => (
                                        <option key={item._id} value={item._id}>
                                            {item.product} ({item.sku}) - Avail: {item.quantity} {item.unit}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-span-3">
                                <label className="text-xs font-medium text-muted-foreground block mb-1">Qty</label>
                                <input
                                    type="number"
                                    className="w-full bg-background border border-border rounded-md px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                    placeholder={selectedStockItem ? `Max ${selectedStockItem.quantity}` : 'Qty'}
                                    disabled={!selectedStockItem}
                                    value={currentChallanQty}
                                    onChange={(e) => setCurrentChallanQty(e.target.value)}
                                />
                            </div>
                            <div className="col-span-1">
                                <button
                                    onClick={() => {
                                        if (selectedStockItem && currentChallanQty > 0) {
                                            if (parseInt(currentChallanQty) > selectedStockItem.quantity) {
                                                alert(`Error: Quantity exceeds availability (${selectedStockItem.quantity})`);
                                                return;
                                            }
                                            setChallanItems([...challanItems, {
                                                product: selectedStockItem,
                                                quantity: parseInt(currentChallanQty)
                                            }]);
                                            setSelectedStockItem(null);
                                            setCurrentChallanQty('');
                                        }
                                    }}
                                    disabled={!selectedStockItem || !currentChallanQty}
                                    className="w-full bg-primary text-primary-foreground py-1.5 rounded-md text-sm font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
                                >
                                    <Plus size={16} />
                                </button>
                            </div>
                        </div>
                    </div>

                    {challanItems.length > 0 && (
                        <div className="border border-border rounded-lg overflow-hidden">
                            <table className="w-full text-sm">
                                <thead className="bg-muted/50">
                                    <tr>
                                        <th className="px-3 py-2 text-left font-medium text-muted-foreground">Product Details</th>
                                        <th className="px-3 py-2 text-center font-medium text-muted-foreground">Qty</th>
                                        <th className="px-3 py-2 text-right font-medium text-muted-foreground">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border">
                                    {challanItems.map((item, index) => (
                                        <tr key={index}>
                                            <td className="px-3 py-2">
                                                <div className="font-medium text-foreground">{item.product.product}</div>
                                                <div className="text-xs text-muted-foreground">SKU: {item.product.sku}</div>
                                            </td>
                                            <td className="px-3 py-2 text-center font-bold text-foreground">
                                                {item.quantity} <span className="text-xs text-muted-foreground font-normal">{item.product.unit}</span>
                                            </td>
                                            <td className="px-3 py-2 text-right">
                                                <button
                                                    onClick={() => {
                                                        const newItems = [...challanItems];
                                                        newItems.splice(index, 1);
                                                        setChallanItems(newItems);
                                                    }}
                                                    className="text-destructive hover:bg-destructive/10 p-1 rounded transition-colors"
                                                >
                                                    <Trash2 size={14} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    <div className="space-y-4 pt-2 border-t border-border">
                        <div>
                            <label className="text-sm font-medium text-muted-foreground block mb-1.5">
                                Transport To (Area Manager) <span className="text-destructive">*</span>
                            </label>
                            <select
                                className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                value={transportForm.to}
                                onChange={(e) => setTransportForm({ ...transportForm, to: e.target.value })}
                            >
                                <option value="">Select Area Manager</option>
                                {areaManagers.map(am => (
                                    <option key={am._id} value={am._id}>{am.name}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="text-sm font-medium text-muted-foreground block mb-1.5">
                                Transport Type <span className="text-destructive">*</span>
                            </label>
                            <div className="flex gap-4">
                                <label className="flex items-center gap-2 text-sm cursor-pointer">
                                    <input
                                        type="radio"
                                        name="transportType"
                                        value="personal"
                                        checked={transportForm.transportType === 'personal' || !transportForm.transportType}
                                        onChange={(e) => setTransportForm({ ...transportForm, transportType: e.target.value })}
                                        className="accent-primary"
                                    />
                                    Personal Vehicle
                                </label>
                                <label className="flex items-center gap-2 text-sm cursor-pointer">
                                    <input
                                        type="radio"
                                        name="transportType"
                                        value="local"
                                        checked={transportForm.transportType === 'local'}
                                        onChange={(e) => setTransportForm({ ...transportForm, transportType: e.target.value })}
                                        className="accent-primary"
                                    />
                                    Local Transport
                                </label>
                            </div>
                        </div>

                        {(transportForm.transportType === 'personal' || !transportForm.transportType) ? (
                            <>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-sm font-medium text-muted-foreground block mb-1.5">Vehicle Number</label>
                                        <input
                                            type="text"
                                            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                            placeholder="MP-09-AB-1234"
                                            value={transportForm.vehicleNumber}
                                            onChange={(e) => setTransportForm({ ...transportForm, vehicleNumber: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-muted-foreground block mb-1.5">Driver Mobile</label>
                                        <input
                                            type="tel"
                                            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                            placeholder="10-digit mobile"
                                            value={transportForm.driverMobile}
                                            onChange={(e) => setTransportForm({ ...transportForm, driverMobile: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-muted-foreground block mb-1.5">Driver Name</label>
                                    <input
                                        type="text"
                                        className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                        placeholder="Enter driver name"
                                        value={transportForm.driverName}
                                        onChange={(e) => setTransportForm({ ...transportForm, driverName: e.target.value })}
                                    />
                                </div>
                            </>
                        ) : (
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-muted-foreground block mb-1.5">Transport Name (Optional)</label>
                                    <input
                                        type="text"
                                        className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                        placeholder="e.g. Fast Cargo"
                                        value={transportForm.transportName}
                                        onChange={(e) => setTransportForm({ ...transportForm, transportName: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-muted-foreground block mb-1.5">Bilty Number (Optional)</label>
                                    <input
                                        type="text"
                                        className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                        placeholder="Enter Bilty No."
                                        value={transportForm.biltyNumber}
                                        onChange={(e) => setTransportForm({ ...transportForm, biltyNumber: e.target.value })}
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="flex justify-end gap-3 pt-2">
                        <ActionButton
                            label="Cancel"
                            variant="outline"
                            onClick={() => close('transport')}
                        />
                        <ActionButton
                            label={(challanItems.length === 0 && selectedStockItem && currentChallanQty) ? 'Create Challan (1)' : `Create Challan (${challanItems.length})`}
                            variant="primary"
                            onClick={() => {
                                if (challanItems.length === 0 && selectedStockItem && currentChallanQty > 0) {
                                    onCreateChallan([{
                                        product: selectedStockItem,
                                        quantity: parseInt(currentChallanQty)
                                    }]);
                                } else {
                                    onCreateChallan();
                                }
                            }}
                            disabled={!transportForm.to || (challanItems.length === 0 && (!selectedStockItem || !currentChallanQty))}
                        />
                    </div>
                </div>
            </Modal>

            {/* Inward Stock Modal */}
            <Modal
                isOpen={modals.inward}
                onClose={() => close('inward')}
                title="Inward New Stock"
            >
                <div className="space-y-4 pb-10">
                    <SearchableSelect
                        label="Select Product from Master"
                        placeholder="Search product..."
                        options={masterProducts.map(p => p.productName || p.name)}
                        value={inwardForm.product ? (inwardForm.product.productName || inwardForm.product.name) : ''}
                        onChange={(e) => {
                            const val = e.target.value;
                            const prod = masterProducts.find(p => (p.productName || p.name) === val);
                            setInwardForm({ ...inwardForm, product: prod });
                        }}
                        required
                    />

                    <div>
                        <label className="text-sm font-medium text-muted-foreground block mb-1.5">Quantity</label>
                        <input
                            type="number"
                            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                            placeholder="Enter quantity"
                            value={inwardForm.quantity}
                            onChange={e => setInwardForm({ ...inwardForm, quantity: e.target.value })}
                        />
                    </div>

                    <div className="flex justify-end gap-3 pt-4">
                        <ActionButton
                            label="Cancel"
                            variant="outline"
                            onClick={() => close('inward')}
                        />
                        <ActionButton
                            label="Inward Stock"
                            variant="primary"
                            onClick={() => onInwardStock(inwardForm)}
                            disabled={!inwardForm.product || !inwardForm.quantity}
                        />
                    </div>
                </div>
            </Modal>
        </>
    );
};

export default GodownModals;
