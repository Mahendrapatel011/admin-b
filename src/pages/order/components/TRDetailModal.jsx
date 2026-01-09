import React from 'react';
import { User, QrCode, Hash, Clock, Camera, Upload } from 'lucide-react';
import Modal from '../../../components/ui/Modal';
import ActionButton from '../../../components/ui/ActionButton';

/**
 * TRDetailModal - Capture online transaction evidence
 * 
 * @component
 */
const TRDetailModal = ({
    isOpen,
    onClose,
    selectedQR,
    trData,
    setTrData
}) => {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Transaction Details"
            maxWidth="max-w-md"
        >
            <div className="space-y-5">
                {selectedQR && (
                    <div className="p-3 bg-primary/5 border border-primary/20 rounded-xl space-y-1">
                        <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Payment Destination</div>
                        <div className="flex items-center gap-2">
                            <QrCode size={14} className="text-primary" />
                            <span className="text-sm font-bold text-foreground">{selectedQR.bankName}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <User size={12} />
                            <span>{selectedQR.accountHolder}</span>
                        </div>
                    </div>
                )}

                <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-1.5">
                        <Hash size={12} />
                        Transaction ID / TR ID
                    </label>
                    <input
                        type="text"
                        placeholder="Enter TR ID"
                        className="w-full bg-muted/20 border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-mono"
                        value={trData.id}
                        onChange={(e) => setTrData({ ...trData, id: e.target.value })}
                    />
                </div>

                <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-1.5">
                        <Clock size={12} />
                        Date & Time
                    </label>
                    <input
                        type="datetime-local"
                        className="w-full bg-muted/20 border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                        value={trData.dateTime}
                        onChange={(e) => setTrData({ ...trData, dateTime: e.target.value })}
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-1.5">
                        <Camera size={12} />
                        Upload Photo / Screenshot
                    </label>
                    <div className="relative group cursor-pointer">
                        <input
                            type="file"
                            accept="image/*"
                            className="absolute inset-0 w-full h-full opacity-0 z-10 cursor-pointer"
                            onChange={(e) => {
                                const file = e.target.files[0];
                                if (file) {
                                    setTrData({ ...trData, image: URL.createObjectURL(file) });
                                }
                            }}
                        />
                        <div className="border-2 border-dashed border-border rounded-2xl p-8 flex flex-col items-center justify-center space-y-3 group-hover:border-primary/50 transition-colors bg-muted/5">
                            {trData.image ? (
                                <div className="relative">
                                    <img src={trData.image} alt="TR Preview" className="w-32 h-32 object-cover rounded-xl shadow-lg" />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center rounded-xl transition-opacity">
                                        <Upload className="text-white" size={24} />
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                        <Upload size={24} />
                                    </div>
                                    <div className="text-center">
                                        <span className="text-xs font-bold text-foreground block">Click to Upload</span>
                                        <span className="text-[10px] text-muted-foreground">Supports JPG, PNG</span>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                <div className="flex gap-3 pt-2">
                    <ActionButton
                        label="Cancel"
                        variant="secondary"
                        className="flex-1"
                        onClick={onClose}
                    />
                    <ActionButton
                        label="Save Details"
                        variant="primary"
                        className="flex-1"
                        onClick={onClose}
                    />
                </div>
            </div>
        </Modal>
    );
};

export default TRDetailModal;
