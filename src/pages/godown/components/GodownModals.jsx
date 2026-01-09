import React from 'react';
import { User, Plus, Trash2 } from 'lucide-react';
import Modal from '../../../components/ui/Modal';
import SearchableSelect from '../../../components/ui/SearchableSelect';
import ActionButton from '../../../components/ui/ActionButton';

const GodownModals = ({
    modals,
    setModals,
    godownData,
    mockManagers,
    mockAreaManagers,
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
    onCreateChallan
}) => {
    const close = (name) => setModals(prev => ({ ...prev, [name]: false }));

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
                                <p className="font-bold text-foreground">{godownData.manager.name}</p>
                                <p className="text-xs text-muted-foreground">{godownData.manager.role}</p>
                            </div>
                        </div>
                    </div>

                    <SearchableSelect
                        label="Select New Manager"
                        placeholder="Search for an employee..."
                        options={mockManagers.map(m => m.name)}
                        value={mockManagers.find(m => m.id === newManagerId)?.name || ''}
                        onChange={(e) => {
                            const selectedName = e.target.value;
                            const manager = mockManagers.find(m => m.name === selectedName);
                            setNewManagerId(manager ? manager.id : '');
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
                                    Mfg. Price / Cost <span className="text-destructive">*</span>
                                </label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">₹</span>
                                    <input
                                        type="number"
                                        className="w-full bg-background border border-border rounded-lg pl-7 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                        placeholder="0.00"
                                        value={updatePrice}
                                        onChange={(e) => setUpdatePrice(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-muted-foreground block mb-1.5">
                                    Batch Number <span className="text-destructive">*</span>
                                </label>
                                <input
                                    type="text"
                                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                    placeholder="e.g. BATCH001"
                                    value={updateBatchNumber}
                                    onChange={(e) => setUpdateBatchNumber(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="text-sm font-medium text-muted-foreground block mb-1.5">
                                    Expiry Date <span className="text-destructive">*</span>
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
                                label="Inward Stock"
                                variant="primary"
                                onClick={onStockUpdate}
                                disabled={!updateQty || !updatePrice || !updateBatchNumber || !updateExpiryDate}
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
                            <div className="col-span-4">
                                <label className="text-xs font-medium text-muted-foreground block mb-1">Select Product</label>
                                <select
                                    className="w-full bg-background border border-border rounded-md px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                    onChange={(e) => {
                                        const product = inventory.find(i => i.id === parseInt(e.target.value));
                                        setSelectedStockItem(product);
                                        setSelectedBatch(null);
                                    }}
                                    value={selectedStockItem ? selectedStockItem.id : ''}
                                >
                                    <option value="">Choose product...</option>
                                    {inventory.filter(i =>
                                        i.status === 'Available' || i.status === 'Low Stock'
                                    ).map(item => (
                                        <option key={item.id} value={item.id}>
                                            {item.product} ({item.sku})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-span-2">
                                <label className="text-xs font-medium text-muted-foreground block mb-1">SKU</label>
                                <div className="w-full bg-muted border border-border rounded-md px-2 py-1.5 text-sm text-foreground/70">
                                    {selectedStockItem ? selectedStockItem.sku : '-'}
                                </div>
                            </div>

                            <div className="col-span-3">
                                <label className="text-xs font-medium text-muted-foreground block mb-1">Select Batch</label>
                                <select
                                    className="w-full bg-background border border-border rounded-md px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                    disabled={!selectedStockItem}
                                    onChange={(e) => {
                                        const batch = selectedStockItem.batches.find(b => b.batchNumber === e.target.value);
                                        setSelectedBatch(batch);
                                    }}
                                    value={selectedBatch ? selectedBatch.batchNumber : ''}
                                >
                                    <option value="">Choose Batch...</option>
                                    {selectedStockItem && selectedStockItem.batches?.filter(b =>
                                        b.quantity > 0 &&
                                        !challanItems.some(item => item.product.id === selectedStockItem.id && item.batch.batchNumber === b.batchNumber)
                                    ).map((batch, idx) => (
                                        <option key={idx} value={batch.batchNumber}>
                                            {batch.batchNumber} (Qty: {batch.quantity})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-span-2">
                                <label className="text-xs font-medium text-muted-foreground block mb-1">Qty</label>
                                <input
                                    type="number"
                                    className="w-full bg-background border border-border rounded-md px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                    placeholder={selectedBatch ? `Max ${selectedBatch.quantity}` : 'Qty'}
                                    disabled={!selectedBatch}
                                    value={currentChallanQty}
                                    onChange={(e) => setCurrentChallanQty(e.target.value)}
                                />
                            </div>
                            <div className="col-span-1">
                                <button
                                    onClick={() => {
                                        if (selectedStockItem && selectedBatch && currentChallanQty > 0) {
                                            if (parseInt(currentChallanQty) > selectedBatch.quantity) {
                                                alert(`Error: Quantity exceeds batch availability (${selectedBatch.quantity})`);
                                                return;
                                            }
                                            setChallanItems([...challanItems, {
                                                product: selectedStockItem,
                                                batch: selectedBatch,
                                                quantity: parseInt(currentChallanQty)
                                            }]);
                                            setSelectedStockItem(null);
                                            setSelectedBatch(null);
                                            setCurrentChallanQty('');
                                        }
                                    }}
                                    disabled={!selectedStockItem || !selectedBatch || !currentChallanQty}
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
                                        <th className="px-3 py-2 text-center font-medium text-muted-foreground">Batch Info</th>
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
                                            <td className="px-3 py-2 text-center">
                                                <div className="font-mono text-xs bg-muted px-2 py-0.5 rounded inline-block">
                                                    {item.batch.batchNumber}
                                                </div>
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
                                {mockAreaManagers.map(am => (
                                    <option key={am.id} value={am.id}>{am.name}</option>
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
                                    <label className="text-sm font-medium text-muted-foreground block mb-1.5">Transport Name</label>
                                    <input
                                        type="text"
                                        className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                                        placeholder="e.g. Fast Cargo"
                                        value={transportForm.transportName}
                                        onChange={(e) => setTransportForm({ ...transportForm, transportName: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-muted-foreground block mb-1.5">Bilty Number</label>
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
                            label={`Create Challan (${challanItems.length})`}
                            variant="primary"
                            onClick={onCreateChallan}
                            disabled={challanItems.length === 0 || !transportForm.to}
                        />
                    </div>
                </div>
            </Modal>
        </>
    );
};

export default GodownModals;
