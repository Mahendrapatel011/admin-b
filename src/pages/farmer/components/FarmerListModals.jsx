import React, { useState } from 'react';
import Modal from '../../../components/ui/Modal';
import AddFarmerForm from '../../../components/features/farmer/AddFarmerForm';
import { cn } from '../../../lib/utils';
import { farmerAPI } from '../../../services/api';

const FarmerListModals = ({
    isAddModalOpen,
    setIsAddModalOpen,
    isVisitsModalOpen,
    setIsVisitsModalOpen,
    isDemosModalOpen,
    setIsDemosModalOpen,
    visitsHistory = [],
    demosHistory = [],
    onFarmerAdded
}) => {
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleAddFarmer = async (formData) => {
        setIsSubmitting(true);
        try {
            const farmerData = {
                profileImage: formData.profileImage || '',
                farmerName: formData.farmerName,
                farmerFatherName: formData.farmerFatherName || '',
                mobileNumber: formData.mobileNumber,
                whatsappNumber: formData.whatsappNumber || formData.mobileNumber,
                email: formData.email || '',
                crops: formData.crops || [],
                sizeOfLand: formData.sizeOfLand || '',
                reference: formData.reference || 'Self',
                referenceId: formData.referenceId || '',
                address: {
                    pincode: formData.pincode || '',
                    state: formData.state || '',
                    district: formData.district || '',
                    city: formData.city || '',
                    tehsil: formData.tehsil || '',
                    village: formData.village || '',
                    fullAddress: formData.fullAddress || ''
                }
            };

            await farmerAPI.create(farmerData);
            console.log('✅ Farmer created successfully');
            setIsAddModalOpen(false);
            
            if (onFarmerAdded) {
                onFarmerAdded();
            }
            
            alert('Farmer Registered Successfully!');
        } catch (error) {
            console.error('❌ Failed to create farmer:', error);
            alert(error.response?.data?.message || 'Failed to register farmer. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            <Modal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                title="Add New Farmer"
                maxWidth="max-w-2xl"
            >
                <AddFarmerForm
                    onCancel={() => setIsAddModalOpen(false)}
                    onSubmit={async () => {
                        setIsAddModalOpen(false);
                        if (onFarmerAdded) {
                            await onFarmerAdded();
                        }
                    }}
                />
            </Modal>

            <Modal
                isOpen={isVisitsModalOpen}
                onClose={() => setIsVisitsModalOpen(false)}
                title="Visits History (Last 12 Months)"
                maxWidth="max-w-3xl"
            >
                <div className="overflow-hidden border border-border rounded-lg">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
                            <tr>
                                <th className="px-4 py-3">Month</th>
                                <th className="px-4 py-3">Total Visits</th>
                                <th className="px-4 py-3">Completed</th>
                                <th className="px-4 py-3">Pending</th>
                                <th className="px-4 py-3">Growth</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {visitsHistory.length > 0 ? visitsHistory.map((item, idx) => (
                                <tr key={idx} className="hover:bg-muted/20 transition-colors">
                                    <td className="px-4 py-3 font-medium text-foreground">{item.month || 'N/A'}</td>
                                    <td className="px-4 py-3">{item.total || 0}</td>
                                    <td className="px-4 py-3 text-emerald-600 font-medium">{item.completed || 0}</td>
                                    <td className="px-4 py-3 text-amber-600 font-medium">{item.pending || 0}</td>
                                    <td className="px-4 py-3">
                                        <span className={cn(
                                            "px-2 py-0.5 rounded-full text-xs font-bold",
                                            (item.growth || '').toString().startsWith('+') ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"
                                        )}>
                                            {item.growth || '0%'}
                                        </span>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">
                                        No visit history available
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </Modal>

            <Modal
                isOpen={isDemosModalOpen}
                onClose={() => setIsDemosModalOpen(false)}
                title="Demos History (Last 12 Months)"
                maxWidth="max-w-3xl"
            >
                <div className="overflow-hidden border border-border rounded-lg">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
                            <tr>
                                <th className="px-4 py-3">Month</th>
                                <th className="px-4 py-3">Total Demos</th>
                                <th className="px-4 py-3">Completed</th>
                                <th className="px-4 py-3">Pending</th>
                                <th className="px-4 py-3">Growth</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {demosHistory.length > 0 ? demosHistory.map((item, idx) => (
                                <tr key={idx} className="hover:bg-muted/20 transition-colors">
                                    <td className="px-4 py-3 font-medium text-foreground">{item.month || 'N/A'}</td>
                                    <td className="px-4 py-3">{item.total || 0}</td>
                                    <td className="px-4 py-3 text-emerald-600 font-medium">{item.completed || 0}</td>
                                    <td className="px-4 py-3 text-amber-600 font-medium">{item.pending || 0}</td>
                                    <td className="px-4 py-3">
                                        <span className={cn(
                                            "px-2 py-0.5 rounded-full text-xs font-bold",
                                            (item.growth || '').toString().startsWith('+') ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"
                                        )}>
                                            {item.growth || '0%'}
                                        </span>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">
                                        No demo history available
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </Modal>
        </>
    );
};

export default FarmerListModals;