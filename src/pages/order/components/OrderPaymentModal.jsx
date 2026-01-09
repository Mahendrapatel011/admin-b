import React, { useState, useEffect } from 'react';
import Modal from '../../../components/ui/Modal';
import { PaymentSelection } from '../../../components/shared/PaymentSelection';

const OrderPaymentModal = ({
    isOpen,
    onClose,
    order,
    onConfirm
}) => {
    const [paymentAmount, setPaymentAmount] = useState('');
    const [paymentMode, setPaymentMode] = useState('Cash');
    const [paymentNotes, setPaymentNotes] = useState('');

    useEffect(() => {
        if (isOpen && order) {
            setPaymentAmount(order.remaining?.toString() || '');
            setPaymentMode('Cash');
            setPaymentNotes('');
        }
    }, [isOpen, order]);

    const handleSubmit = (e) => {
        e.preventDefault();
        onConfirm(order.id, {
            amount: parseFloat(paymentAmount),
            mode: paymentMode,
            notes: paymentNotes
        });
        onClose();
    };

    if (!order) return null;

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Receive Payment" maxWidth="max-w-md">
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="p-4 bg-muted/30 rounded-2xl border border-border">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-xs font-bold text-muted-foreground uppercase">Order ID</p>
                            <p className="text-lg font-black text-foreground">{order.id}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-xs font-bold text-muted-foreground uppercase">Balance</p>
                            <p className="text-lg font-black text-rose-600">₹{order.remaining?.toLocaleString()}</p>
                        </div>
                    </div>
                </div>

                <PaymentSelection
                    label="Payment Details"
                    amountLabel="Payment Amount (₹)"
                    advancePaid={paymentAmount}
                    setAdvancePaid={setPaymentAmount}
                    paymentMode={paymentMode}
                    setPaymentMode={setPaymentMode}
                    remainingBalance={Math.max(0, (order.remaining || 0) - (parseFloat(paymentAmount) || 0))}
                />

                <div className="space-y-2">
                    <label className="text-sm font-bold text-foreground/80 uppercase">Notes</label>
                    <textarea
                        className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm min-h-[80px] focus:outline-none focus:ring-2 focus:ring-primary/20"
                        value={paymentNotes}
                        onChange={(e) => setPaymentNotes(e.target.value)}
                        placeholder="Add payment notes..."
                    />
                </div>

                <div className="flex gap-3 pt-4">
                    <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 px-4 py-3 border border-border rounded-xl font-bold text-muted-foreground hover:bg-muted transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="flex-1 px-4 py-3 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary hover:bg-primary/90 transition-colors"
                    >
                        Confirm Payment
                    </button>
                </div>
            </form>
        </Modal>
    );
};

export default OrderPaymentModal;
