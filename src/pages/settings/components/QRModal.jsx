import React from 'react';
import { Upload } from 'lucide-react';
import Modal from '../../../components/ui/Modal';
import Input from '../../../components/ui/Input';
import ActionButton from '../../../components/ui/ActionButton';
import { cn } from '../../../lib/utils';

const QRModal = ({ isOpen, onClose, editingQR, formData, setFormData, onSubmit }) => {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={editingQR ? "Edit QR Code" : "Add New QR Code"}
            maxWidth="max-w-md"
        >
            <form onSubmit={onSubmit} className="space-y-5">
                <Input
                    label="Bank Name"
                    placeholder="e.g. HDFC Bank, SBI"
                    value={formData.bankName}
                    onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                    required
                />
                <Input
                    label="Account Holder Name"
                    placeholder="e.g. Samraddhi Agriculture"
                    value={formData.accountHolder}
                    onChange={(e) => setFormData({ ...formData, accountHolder: e.target.value })}
                    required
                />

                <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">QR Image</label>
                    <div className="relative group cursor-pointer">
                        <input
                            type="file"
                            className="absolute inset-0 w-full h-full opacity-0 z-10 cursor-pointer"
                            onChange={(e) => {
                                const file = e.target.files[0];
                                if (file) {
                                    // Mock image preview
                                    setFormData({ ...formData, qrImage: URL.createObjectURL(file) });
                                }
                            }}
                        />
                        <div className="border-2 border-dashed border-border rounded-xl p-8 flex flex-col items-center justify-center space-y-2 group-hover:border-primary/50 transition-colors bg-muted/5">
                            {formData.qrImage ? (
                                <img src={formData.qrImage} alt="Preview" className="w-24 h-24 object-contain" />
                            ) : (
                                <>
                                    <Upload className="text-muted-foreground group-hover:text-primary transition-colors" size={32} />
                                    <span className="text-xs text-muted-foreground">Click or drag to upload QR</span>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl border border-border">
                    <div className="space-y-0.5">
                        <span className="text-sm font-bold text-foreground">Initial Status</span>
                        <p className="text-[10px] text-muted-foreground">Should this QR be active immediately?</p>
                    </div>
                    <button
                        type="button"
                        onClick={() => setFormData({ ...formData, isActive: !formData.isActive })}
                        className={cn(
                            "relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none",
                            formData.isActive ? "bg-primary" : "bg-muted"
                        )}
                    >
                        <span
                            className={cn(
                                "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
                                formData.isActive ? "translate-x-6" : "translate-x-1"
                            )}
                        />
                    </button>
                </div>

                <div className="flex gap-3 pt-2">
                    <ActionButton
                        label="Cancel"
                        variant="secondary"
                        className="flex-1"
                        onClick={onClose}
                    />
                    <ActionButton
                        label={editingQR ? "Update QR" : "Save QR"}
                        variant="primary"
                        className="flex-1"
                        type="submit"
                    />
                </div>
            </form>
        </Modal>
    );
};

export default QRModal;
