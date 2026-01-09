import React from 'react';
import Modal from '../../../components/ui/Modal';
import Input from '../../../components/ui/Input';
import ActionButton from '../../../components/ui/ActionButton';

const ComplaintAddModal = ({ isOpen, onClose }) => {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Register New Complaint"
        >
            <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest pl-1">Target Persona</label>
                        <select className="w-full h-12 bg-muted/30 border border-border rounded-xl px-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all">
                            <option>Farmer</option>
                            <option>Sales Officer</option>
                            <option>Area Manager</option>
                        </select>
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest pl-1">Identity Verification</label>
                        <Input
                            placeholder="User ID / Phone Number"
                            className="bg-muted/30 border-border h-12 rounded-xl text-sm font-bold"
                            required
                        />
                    </div>
                </div>

                <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest pl-1">Primary Category</label>
                    <select className="w-full h-12 bg-muted/30 border border-border rounded-xl px-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all">
                        <option>Product Quality</option>
                        <option>Delivery Delay</option>
                        <option>Billing Issue</option>
                        <option>App Bug</option>
                    </select>
                </div>

                <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest pl-1">Detailed Log</label>
                    <textarea
                        className="w-full min-h-[140px] bg-muted/30 border border-border rounded-2xl p-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none transition-all placeholder:text-muted-foreground/50"
                        placeholder="Provide deep technical/behavioral details about the reported issue..."
                    />
                </div>

                <div className="flex gap-3 pt-2">
                    <ActionButton
                        label="Abort Filing"
                        onClick={onClose}
                        variant="ghost"
                        className="flex-1 h-12 rounded-2xl"
                    />
                    <ActionButton
                        label="File Report"
                        variant="primary"
                        className="flex-1 h-12 rounded-2xl shadow-lg shadow-primary/20"
                    />
                </div>
            </div>
        </Modal>
    );
};

export default ComplaintAddModal;
