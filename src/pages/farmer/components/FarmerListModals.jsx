import React from 'react';
import Modal from '../../../components/ui/Modal';
import AddFarmerForm from '../../../components/features/farmer/AddFarmerForm';
import { cn } from '../../../lib/utils';

const FarmerListModals = ({
    isAddModalOpen,
    setIsAddModalOpen,
    isVisitsModalOpen,
    setIsVisitsModalOpen,
    isDemosModalOpen,
    setIsDemosModalOpen,
    visitsHistory,
    demosHistory
}) => {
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
                    onSubmit={(data) => {
                        console.log('New Farmer:', data);
                        setIsAddModalOpen(false);
                        alert('Farmer Registered Successfully! (Mock)');
                    }}
                />
            </Modal>

            {/* Visits History Modal */}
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
                            {visitsHistory.map((item, idx) => (
                                <tr key={idx} className="hover:bg-muted/20 transition-colors">
                                    <td className="px-4 py-3 font-medium text-foreground">{item.month}</td>
                                    <td className="px-4 py-3">{item.total}</td>
                                    <td className="px-4 py-3 text-emerald-600 font-medium">{item.completed}</td>
                                    <td className="px-4 py-3 text-amber-600 font-medium">{item.pending}</td>
                                    <td className="px-4 py-3">
                                        <span className={cn(
                                            "px-2 py-0.5 rounded-full text-xs font-bold",
                                            item.growth.startsWith('+') ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"
                                        )}>
                                            {item.growth}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Modal>

            {/* Demos History Modal */}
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
                            {demosHistory.map((item, idx) => (
                                <tr key={idx} className="hover:bg-muted/20 transition-colors">
                                    <td className="px-4 py-3 font-medium text-foreground">{item.month}</td>
                                    <td className="px-4 py-3">{item.total}</td>
                                    <td className="px-4 py-3 text-emerald-600 font-medium">{item.completed}</td>
                                    <td className="px-4 py-3 text-amber-600 font-medium">{item.pending}</td>
                                    <td className="px-4 py-3">
                                        <span className={cn(
                                            "px-2 py-0.5 rounded-full text-xs font-bold",
                                            item.growth.startsWith('+') ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"
                                        )}>
                                            {item.growth}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Modal>
        </>
    );
};

export default FarmerListModals;
