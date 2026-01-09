import React from 'react';
import { CreditCard, CheckCircle2, QrCode, Camera, AlertCircle } from 'lucide-react';
import Card from '../ui/Card';
import Input from '../ui/Input';
import { cn } from '../../lib/utils';

/**
 * PaymentSelection - Manage advance payment and mode
 * Reusable component for selecting payment amount and method (Cash/Online).
 * 
 * @component
 */
export const PaymentSelection = ({
    advancePaid,
    setAdvancePaid,
    paymentMode,
    paymentModeSetter, // Standardizing prop name or keeping original if easy. Let's keep original setPaymentMode for compatibility if possible, but component uses setPaymentMode.
    setPaymentMode,
    activeQRs = [],
    selectedQR,
    setSelectedQR,
    trData = {},
    onOpenTRModal,
    remainingBalance,
    label = "Payment Terms", // Allow custom title
    amountLabel = "Payments (₹)" // Allow custom label for amount
}) => {
    return (
        <Card title={label} icon={CreditCard}>
            <div className="p-6 space-y-4">
                <Input
                    label={amountLabel}
                    type="number"
                    value={advancePaid}
                    onChange={(e) => setAdvancePaid(parseFloat(e.target.value) || 0)}
                    placeholder="0"
                />

                <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Payment Mode</label>
                    <div className="grid grid-cols-2 gap-2">
                        <button
                            type="button"
                            onClick={() => setPaymentMode('Cash')}
                            className={cn(
                                "py-2 rounded-lg text-xs font-bold border transition-all flex items-center justify-center gap-2",
                                paymentMode === 'Cash'
                                    ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20"
                                    : "bg-background text-muted-foreground border-border hover:border-primary/50"
                            )}
                        >
                            <CreditCard size={14} />
                            Cash
                        </button>
                        <button
                            type="button"
                            onClick={() => setPaymentMode('Online')}
                            className={cn(
                                "py-2 rounded-lg text-xs font-bold border transition-all flex items-center justify-center gap-2",
                                paymentMode === 'Online'
                                    ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20"
                                    : "bg-background text-muted-foreground border-border hover:border-primary/50"
                            )}
                        >
                            <CheckCircle2 size={14} />
                            Online
                        </button>
                    </div>
                </div>

                {paymentMode === 'Online' && (
                    <div className="space-y-4 p-6 bg-primary/5 border border-primary/20 rounded-xl animate-in zoom-in-95 duration-300">
                        <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 text-primary">
                                <QrCode size={16} />
                                <span className="text-xs font-bold uppercase tracking-wider">Select Bank QR</span>
                            </div>
                            {onOpenTRModal && (
                                <button
                                    type="button"
                                    onClick={onOpenTRModal}
                                    className={cn(
                                        "flex items-center gap-1.5 px-3 py-1 rounded-lg border text-[10px] font-bold uppercase tracking-wider transition-all",
                                        trData.id ? "bg-primary text-primary-foreground border-primary" : "bg-white text-primary border-primary/30 hover:bg-primary/5"
                                    )}
                                >
                                    <Camera size={12} />
                                    {trData.id ? "TR Added" : "TR Detail"}
                                </button>
                            )}
                        </div>
                        <div className="grid grid-cols-1 gap-2">
                            {activeQRs.length > 0 ? (
                                activeQRs.map(qr => (
                                    <button
                                        key={qr.id}
                                        type="button"
                                        onClick={() => setSelectedQR && setSelectedQR(qr.id === selectedQR?.id ? null : qr)}
                                        className={cn(
                                            "flex items-center gap-3 p-3 rounded-xl border transition-all text-left",
                                            selectedQR?.id === qr.id
                                                ? "bg-white border-primary shadow-sm ring-1 ring-primary/20"
                                                : "bg-white/50 border-border hover:border-primary/50"
                                        )}
                                    >
                                        <div className="w-10 h-10 rounded-lg border border-border p-1 bg-white shrink-0">
                                            <img src={qr.qrImage} alt="QR" className="w-full h-full object-contain" />
                                        </div>
                                        <div className="flex-1 overflow-hidden">
                                            <div className="text-[10px] font-bold text-foreground truncate">{qr.bankName}</div>
                                            <div className="text-[8px] text-muted-foreground truncate">{qr.accountHolder}</div>
                                        </div>
                                        {selectedQR?.id === qr.id && (
                                            <CheckCircle2 className="text-primary shrink-0" size={14} />
                                        )}
                                    </button>
                                ))
                            ) : (
                                <div className="text-center p-4 text-xs text-muted-foreground italic">No QR codes available</div>
                            )}
                        </div>
                        {selectedQR && (
                            <div className="flex flex-col items-center justify-center p-4 bg-white rounded-xl border border-primary/10 shadow-inner">
                                <div className="w-32 h-32 border border-border rounded-lg p-2 bg-white">
                                    <img src={selectedQR.qrImage} alt="Selected QR" className="w-full h-full object-contain" />
                                </div>
                                <p className="mt-2 text-[10px] font-bold text-primary">{selectedQR.bankName}</p>
                                <p className="text-[8px] text-muted-foreground">{selectedQR.accountHolder}</p>
                            </div>
                        )}
                    </div>
                )}

                {remainingBalance !== undefined && (
                    <div className="p-4 bg-muted/30 border border-border rounded-xl">
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-muted-foreground italic">Balance Payment</span>
                            <span className="font-bold text-rose-600">₹{remainingBalance.toLocaleString()}</span>
                        </div>
                        <div className="mt-2 text-[9px] text-muted-foreground italic flex items-start gap-1">
                            <AlertCircle size={10} className="shrink-0 mt-0.5" />
                            <span>Balance will be collected upon delivery.</span>
                        </div>
                    </div>
                )}
            </div>
        </Card>
    );
};
