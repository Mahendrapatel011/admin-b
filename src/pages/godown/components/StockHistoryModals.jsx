import React from 'react';
import Modal from '../../../components/ui/Modal';
import Input from '../../../components/ui/Input';
import ActionButton from '../../../components/ui/ActionButton';

const StockHistoryModals = ({
    isEditModalOpen,
    setIsEditModalOpen,
    isDeleteModalOpen,
    setIsDeleteModalOpen,
    selectedTransaction,
    editForm,
    handleEditFormChange,
    handleSaveEdit,
    handleConfirmDelete
}) => {
    return (
        <>
            {/* Edit Transaction Modal */}
            <Modal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                title="Edit Transaction"
            >
                {selectedTransaction && (
                    <div className="space-y-6">
                        <div className="bg-muted/30 p-4 rounded-lg border border-border">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-xs text-muted-foreground">Transaction ID</p>
                                    <p className="font-bold text-foreground">{selectedTransaction.id}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Type</p>
                                    <span className={`
                                        inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold uppercase
                                        ${selectedTransaction.type === 'Inward' ? 'bg-emerald-50 text-emerald-700' :
                                            selectedTransaction.type === 'Outward' ? 'bg-rose-50 text-rose-700' :
                                                'bg-orange-50 text-orange-700'}
                                    `}>
                                        {selectedTransaction.type}
                                    </span>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Date</p>
                                    <p className="text-sm font-medium">{selectedTransaction.date}</p>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="Batch Number"
                                value={editForm.batchNumber}
                                onChange={(e) => handleEditFormChange('batchNumber', e.target.value)}
                                required
                            />
                            <Input
                                label="Mfg. Price"
                                type="number"
                                value={editForm.mfgPrice}
                                onChange={(e) => handleEditFormChange('mfgPrice', e.target.value)}
                                required
                            />
                            <Input
                                label="Expiry Date"
                                type="month"
                                value={editForm.expiryDate}
                                onChange={(e) => handleEditFormChange('expiryDate', e.target.value)}
                                required
                            />
                            <Input
                                label="Quantity"
                                type="number"
                                value={editForm.quantity}
                                onChange={(e) => handleEditFormChange('quantity', e.target.value)}
                                required
                            />
                        </div>

                        <div className="flex justify-end gap-3 pt-2">
                            <ActionButton
                                label="Cancel"
                                variant="outline"
                                onClick={() => setIsEditModalOpen(false)}
                            />
                            <ActionButton
                                label="Save Changes"
                                variant="primary"
                                onClick={handleSaveEdit}
                            />
                        </div>
                    </div>
                )}
            </Modal>

            {/* Delete Confirmation Modal */}
            <Modal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                title="Delete Transaction"
            >
                {selectedTransaction && (
                    <div className="space-y-6">
                        <div className="bg-rose-50 border border-rose-200 p-4 rounded-lg">
                            <p className="text-sm text-rose-900 font-medium">
                                Are you sure you want to delete this transaction? This action cannot be undone.
                            </p>
                        </div>

                        <div className="bg-muted/30 p-4 rounded-lg border border-border space-y-2">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-xs text-muted-foreground">Transaction ID</p>
                                    <p className="font-bold text-foreground">{selectedTransaction.id}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Type</p>
                                    <p className="font-bold text-foreground">{selectedTransaction.type}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Batch Number</p>
                                    <p className="font-mono text-sm font-bold">{selectedTransaction.batchNumber}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Quantity</p>
                                    <p className="font-bold text-foreground">{selectedTransaction.quantity}</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 pt-2">
                            <ActionButton
                                label="Cancel"
                                variant="outline"
                                onClick={() => setIsDeleteModalOpen(false)}
                            />
                            <ActionButton
                                label="Delete"
                                variant="danger"
                                onClick={handleConfirmDelete}
                            />
                        </div>
                    </div>
                )}
            </Modal>
        </>
    );
};

export default StockHistoryModals;
