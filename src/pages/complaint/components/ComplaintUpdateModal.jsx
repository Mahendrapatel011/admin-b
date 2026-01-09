import React from 'react';
import { AlertCircle } from 'lucide-react';
import Modal from '../../../components/ui/Modal';
import ActionButton from '../../../components/ui/ActionButton';

const ComplaintUpdateModal = ({ isOpen, onClose, complaint }) => {
    if (!complaint) return null;

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={`Update Complaint Status - ${complaint.id}`}
        >
            <div className="space-y-6">
                <div className="space-y-4 p-4 bg-amber-50 rounded-2xl border border-amber-100 shadow-sm">
                    <div className="flex items-center gap-3">
                        <AlertCircle className="text-amber-600" size={20} />
                        <h4 className="font-black text-amber-900">Current Status: {complaint.status}</h4>
                    </div>
                    <p className="text-[11px] text-amber-700 font-bold leading-relaxed">
                        Updating the status will automatically notify the creator (<span className="text-amber-900 font-black">{complaint.creator}</span>) regarding the progress of their reported issue.
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest pl-1">Assign Handler</label>
                        <select className="w-full h-12 bg-muted/30 border border-border rounded-xl px-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all">
                            <option>Amit Shah</option>
                            <option>Rahul Verma</option>
                            <option>Sanjay Gupta</option>
                            <option>Priya Sharma</option>
                        </select>
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest pl-1">New Status</label>
                        <select
                            className="w-full h-12 bg-muted/30 border border-border rounded-xl px-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                            defaultValue={complaint.status}
                        >
                            <option>Pending</option>
                            <option>In Progress</option>
                            <option>Resolved</option>
                            <option>Closed</option>
                        </select>
                    </div>
                </div>

                <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest pl-1">Resolution / Update Remark</label>
                    <textarea
                        className="w-full min-h-[140px] bg-muted/30 border border-border rounded-2xl p-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none transition-all placeholder:text-muted-foreground/50"
                        placeholder="Provide specific details about the update or the final resolution..."
                    />
                </div>

                <div className="flex gap-3 pt-2">
                    <ActionButton
                        label="Discard Changes"
                        onClick={onClose}
                        variant="ghost"
                        className="flex-1 h-12 rounded-2xl"
                    />
                    <ActionButton
                        label="Push Update"
                        variant="primary"
                        className="flex-1 h-12 rounded-2xl shadow-lg shadow-primary/20"
                    />
                </div>
            </div>
        </Modal>
    );
};

export default ComplaintUpdateModal;
