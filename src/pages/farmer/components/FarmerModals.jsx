import React from 'react';
import Modal from '../../../components/ui/Modal';
import AddFarmerForm from '../../../components/features/farmer/AddFarmerForm';
import EmptyState from '../../../components/ui/EmptyState';
import {
    Package, Eye, FlaskConical, History,
    Wheat, Wallet, Clock, ArrowRightLeft,
    ChevronLeft
} from 'lucide-react';
import { cn } from '../../../lib/utils';
import { PaymentSelection } from '../../../components/shared/PaymentSelection';

const FarmerModals = ({
    modals,
    setModals,
    farmer,
    setFarmer,
    onTransferSubmit,
    monthlyPurchase,
    monthlyOrders,
    monthlyVisits,
    monthlyDemos,
    transferHistory,
    cropDetails,
    onSaveCrop,
    pendingHistory,
    selectedPendingOrder,
    setSelectedPendingOrder,
    paymentAmount,
    setPaymentAmount,
    paymentMode,
    setPaymentMode,
    paymentNotes,
    setPaymentNotes,
    onConfirmPayment,
    activeQRs,
    selectedQR,
    setSelectedQR
}) => {
    const close = (name) => setModals(prev => ({ ...prev, [name]: false }));

    return (
        <>
            {/* Transfer Farmer Modal */}
            <Modal isOpen={modals.transfer} onClose={() => close('transfer')} title="Transfer Farmer" maxWidth="max-w-md">
                <form onSubmit={onTransferSubmit} className="space-y-4">
                    {!farmer.transferSelectedEmployee ? (
                        <div className="space-y-4">
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Search Employee by Number</label>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        placeholder="Enter mobile number"
                                        className="flex-1 bg-background border border-border rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20"
                                        name="searchNumber"
                                    />
                                    <button
                                        type="button"
                                        onClick={(e) => {
                                            const input = e.currentTarget.previousElementSibling;
                                            if (input.value === '9876543210') { // Mock search
                                                setFarmer(prev => ({
                                                    ...prev, transferSearchResults: [
                                                        { id: 'SO-1024', name: 'Rahul Sharma', role: 'Sales Officer', mobile: '9876543210' }
                                                    ]
                                                }));
                                            } else {
                                                setFarmer(prev => ({ ...prev, transferSearchResults: [] }));
                                            }
                                        }}
                                        className="px-4 py-2 bg-primary/10 text-primary font-bold rounded-xl hover:bg-primary/20"
                                    >
                                        Search
                                    </button>
                                </div>
                            </div>

                            {farmer.transferSearchResults?.map(emp => (
                                <div key={emp.id} className="bg-card border border-border p-3 rounded-xl flex items-center justify-between animate-in fade-in slide-in-from-top-2">
                                    <div>
                                        <p className="font-bold text-foreground">{emp.name}</p>
                                        <p className="text-xs text-muted-foreground">{emp.role} • {emp.mobile}</p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setFarmer(prev => ({ ...prev, transferSelectedEmployee: emp, transferSearchResults: null }))}
                                        className="px-3 py-1.5 bg-primary text-primary-foreground text-xs font-bold rounded-lg"
                                    >
                                        Select
                                    </button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="bg-primary/5 border border-primary/20 p-4 rounded-xl space-y-3">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-xs font-bold text-primary uppercase tracking-wider mb-1">Transfer To</p>
                                    <p className="font-bold text-lg text-foreground">{farmer.transferSelectedEmployee.name}</p>
                                    <p className="text-sm text-muted-foreground">{farmer.transferSelectedEmployee.role} • {farmer.transferSelectedEmployee.mobile}</p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setFarmer(prev => ({ ...prev, transferSelectedEmployee: null }))}
                                    className="text-xs font-bold text-rose-600 hover:underline"
                                >
                                    Change
                                </button>
                            </div>
                            <input type="hidden" name="salesOfficer" value={farmer.transferSelectedEmployee.name} />
                        </div>
                    )}

                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Reason for Transfer</label>
                        <textarea className="w-full bg-background border border-border rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20 min-h-[80px]" placeholder="Enter reason..." required />
                    </div>
                    <div className="pt-4 flex gap-3">
                        <button type="button" onClick={() => close('transfer')} className="flex-1 px-4 py-2 border border-border rounded-xl font-semibold hover:bg-muted">Cancel</button>
                        <button type="submit" disabled={!farmer.transferSelectedEmployee} className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-xl font-bold hover:bg-primary/90 shadow-lg shadow-primary/20 disabled:opacity-50 disabled:pointer-events-none">Confirm Transfer</button>
                    </div>
                </form>
            </Modal>

            {/* Edit Farmer Modal */}
            <Modal isOpen={modals.edit} onClose={() => close('edit')} title="Edit Farmer Profile" maxWidth="max-w-4xl">
                <AddFarmerForm
                    initialData={{
                        name: farmer.name,
                        mobile: farmer.mobile,
                        email: farmer.email,
                        fatherName: farmer.fatherName,
                        gender: farmer.gender,
                        whatsapp: farmer.whatsapp,
                        state: farmer.location?.state || farmer.address?.state || '',
                        district: farmer.location?.district || farmer.address?.district || '',
                        tehsil: farmer.location?.tehsil || farmer.address?.tehsil || '',
                        cityVillage: farmer.location?.village || farmer.address?.village || farmer.address?.city || '',
                        pincode: farmer.location?.pincode || farmer.address?.pincode || '',
                        address: farmer.location?.address || farmer.address?.fullAddress || '',
                        selectedCrops: farmer.stats?.crops || farmer.crops || [],
                        totalLand: farmer.totalLand || farmer.sizeOfLand || '',
                        landType: farmer.landType || ''
                    }}
                    onCancel={() => close('edit')}
                    onSubmit={(updatedData) => {
                        setFarmer(prev => ({
                            ...prev,
                            name: updatedData.name,
                            mobile: updatedData.mobile,
                            email: updatedData.email,
                            fatherName: updatedData.fatherName,
                            gender: updatedData.gender,
                            whatsapp: updatedData.whatsapp,
                            location: {
                                ...(prev.location || {}),
                                state: updatedData.state,
                                district: updatedData.district,
                                tehsil: updatedData.tehsil,
                                village: updatedData.cityVillage,
                                pincode: updatedData.pincode,
                                address: updatedData.address
                            },
                            address: {
                                ...(prev.address || {}),
                                state: updatedData.state,
                                district: updatedData.district,
                                tehsil: updatedData.tehsil,
                                village: updatedData.cityVillage,
                                city: updatedData.cityVillage,
                                pincode: updatedData.pincode,
                                fullAddress: updatedData.address
                            },
                            stats: {
                                ...(prev.stats || {}),
                                crops: updatedData.selectedCrops,
                                land: `${updatedData.totalLand} Acres`
                            },
                            totalLand: updatedData.totalLand,
                            landType: updatedData.landType
                        }));
                        close('edit');
                    }}
                />
            </Modal>

            {/* LTV History Modal */}
            <Modal isOpen={modals.ltv} onClose={() => close('ltv')} title="Purchase History" maxWidth="max-w-lg">
                <div className="overflow-hidden border border-border rounded-lg">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
                            <tr><th className="px-4 py-3">Month</th><th className="px-4 py-3 text-right">Purchase Amount</th></tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {monthlyPurchase.map((item, idx) => (
                                <tr key={idx} className="hover:bg-muted/20 transition-colors">
                                    <td className="px-4 py-3 font-medium text-foreground">{item.month}</td>
                                    <td className="px-4 py-3 text-right font-bold text-primary">₹{(item.amount || 0).toLocaleString()}</td>
                                </tr>
                            ))}
                            <tr className="bg-muted/30 font-bold border-t border-border">
                                <td className="px-4 py-3 text-foreground">Total</td>
                                <td className="px-4 py-3 text-right text-primary">₹{(monthlyPurchase.reduce((acc, curr) => acc + (curr.amount || 0), 0)).toLocaleString()}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </Modal>

            {/* Order History Modal */}
            <Modal isOpen={modals.orders} onClose={() => close('orders')} title="Order History" maxWidth="max-w-xl">
                <div className="overflow-hidden border border-border rounded-lg">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
                            <tr>
                                <th className="px-4 py-3">Month</th>
                                <th className="px-4 py-3 text-center">Total Orders</th>
                                <th className="px-4 py-3 text-center">Delivered</th>
                                <th className="px-4 py-3 text-center">Pending</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {monthlyOrders.map((item, idx) => (
                                <tr key={idx} className="hover:bg-muted/20 transition-colors">
                                    <td className="px-4 py-3 font-medium text-foreground">{item.month}</td>
                                    <td className="px-4 py-3 text-center font-bold">{item.total}</td>
                                    <td className="px-4 py-3 text-center text-emerald-600 font-medium">{item.delivered}</td>
                                    <td className="px-4 py-3 text-center text-amber-600 font-medium">{item.pending}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Modal>

            {/* Visits History Modal */}
            <Modal isOpen={modals.visits} onClose={() => close('visits')} title="Visits History" maxWidth="max-w-3xl">
                <div className="overflow-hidden border border-border rounded-lg">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
                            <tr><th className="px-4 py-3">Month</th><th className="px-4 py-3">Total Visits</th><th className="px-4 py-3">Completed</th><th className="px-4 py-3">Pending</th><th className="px-4 py-3">Growth</th></tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {monthlyVisits.map((item, idx) => (
                                <tr key={idx} className="hover:bg-muted/20 transition-colors">
                                    <td className="px-4 py-3 font-medium text-foreground">{item.month}</td>
                                    <td className="px-4 py-3">{item.total}</td>
                                    <td className="px-4 py-3 text-emerald-600 font-medium">{item.completed || 0}</td>
                                    <td className="px-4 py-3 text-amber-600 font-medium">{item.pending || 0}</td>
                                    <td className="px-4 py-3"><span className={cn("px-2 py-0.5 rounded-full text-xs font-bold", item.growth?.startsWith('+') ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600")}>{item.growth || '0%'}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Modal>

            {/* Demos History Modal */}
            <Modal isOpen={modals.demos} onClose={() => close('demos')} title="Demos History" maxWidth="max-w-3xl">
                <div className="overflow-hidden border border-border rounded-lg">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
                            <tr><th className="px-4 py-3">Month</th><th className="px-4 py-3">Total Demos</th><th className="px-4 py-3">Completed</th><th className="px-4 py-3">Pending</th><th className="px-4 py-3">Growth</th></tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {monthlyDemos.map((item, idx) => (
                                <tr key={idx} className="hover:bg-muted/20 transition-colors">
                                    <td className="px-4 py-3 font-medium text-foreground">{item.month}</td>
                                    <td className="px-4 py-3">{item.total}</td>
                                    <td className="px-4 py-3 text-emerald-600 font-medium">{item.completed || 0}</td>
                                    <td className="px-4 py-3 text-amber-600 font-medium">{item.pending || 0}</td>
                                    <td className="px-4 py-3"><span className={cn("px-2 py-0.5 rounded-full text-xs font-bold", item.growth?.startsWith('+') ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600")}>{item.growth || '0%'}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Modal>

            {/* Transfer History Modal */}
            <Modal isOpen={modals.transferHistory} onClose={() => close('transferHistory')} title="Transfer History" maxWidth="max-w-2xl">
                <div className="space-y-4">
                    {transferHistory.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground bg-muted/20 rounded-xl border border-dashed border-border"><History size={32} className="mx-auto mb-2 opacity-50" /><p>No transfer history found</p></div>
                    ) : (
                        <div className="relative border-l-2 border-primary/20 ml-3 space-y-8 my-4">
                            {transferHistory.map((item) => (
                                <div key={item.id} className="relative pl-8 group">
                                    <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-background border-2 border-primary group-hover:bg-primary group-hover:scale-110 transition-all" />
                                    <div className="bg-card border border-border p-4 rounded-xl shadow-sm hover:shadow-md transition-all">
                                        <div className="flex justify-between items-start mb-2"><span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider">{item.date}</span><span className="text-xs text-muted-foreground">by {item.by}</span></div>
                                        <div className="flex flex-col md:flex-row gap-4 md:items-center"><div><p className="text-[10px] font-bold text-muted-foreground uppercase">From</p><p className="font-bold text-rose-600">{item.from}</p></div><div className="hidden md:block text-muted-foreground"><ChevronLeft size={16} className="rotate-180" /></div><div><p className="text-[10px] font-bold text-muted-foreground uppercase">To</p><p className="font-bold text-emerald-600">{item.to}</p></div></div>
                                        <div className="mt-3 pt-3 border-t border-dashed border-border"><p className="text-xs text-muted-foreground italic">"{item.reason}"</p></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </Modal>

            {/* Crop management modals */}
            <Modal isOpen={modals.crops} onClose={() => close('crops')} title="Crop Details" maxWidth="max-w-3xl">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {cropDetails.length > 0 ? (
                        cropDetails.map((crop) => (
                            <div key={crop.id} className="bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all group">
                                <div className="h-2 bg-emerald-500 w-full" />
                                <div className="p-4">
                                    <div className="flex justify-between items-start mb-3"><h4 className="font-bold text-lg text-foreground flex items-center gap-2"><Wheat size={18} className="text-emerald-600" />{crop.name}</h4><span className={cn("px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider", crop.status === 'Growing' ? "bg-emerald-100 text-emerald-700" : crop.status === 'Flowering' ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-700")}>{crop.status}</span></div>
                                    <div className="space-y-2 text-sm">
                                        <div className="flex justify-between"><span className="text-muted-foreground">Variety</span><span className="font-medium">{crop.variety}</span></div>
                                        <div className="flex justify-between"><span className="text-muted-foreground">Area</span><span className="font-medium">{crop.area}</span></div>
                                        <div className="flex justify-between"><span className="text-muted-foreground">Sowing Date</span><span className="font-medium">{crop.sowingDate}</span></div>
                                        <div className="pt-2 mt-2 border-t border-dashed border-border flex justify-between"><span className="text-xs font-bold text-muted-foreground uppercase">Current Stage</span><span className="text-xs font-bold text-primary">{crop.stage}</span></div>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full py-8 text-center bg-muted/20 border border-dashed border-border rounded-xl"><EmptyState icon={Wheat} title="No crops added" description="No active crops recorded." variant="compact" /></div>
                    )}
                </div>
            </Modal>

            <Modal isOpen={modals.addCrop} onClose={() => close('addCrop')} title="Add New Crop" maxWidth="max-w-md">
                <form className="space-y-4" onSubmit={onSaveCrop}>
                    <div className="grid grid-cols-1 gap-4">
                        <div className="space-y-1.5"><label className="text-[10px] font-bold text-muted-foreground uppercase">Crop Name</label><select className="w-full bg-background border border-border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"><option>Select Crop</option><option>Wheat</option><option>Rice</option><option>Corn</option></select></div>
                    </div>
                    <div className="flex gap-3 pt-4 border-t border-dashed border-border mt-4"><button type="button" onClick={() => close('addCrop')} className="flex-1 px-4 py-2 border border-border rounded-xl text-sm font-bold">Cancel</button><button type="submit" className="flex-1 px-4 py-2 bg-primary text-white rounded-xl text-sm font-bold">Save Crop</button></div>
                </form>
            </Modal>

            {/* Pending Amount & Payment Modals */}
            <Modal isOpen={modals.pending} onClose={() => close('pending')} title="Pending Payment History" maxWidth="max-w-3xl">
                <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-amber-50 rounded-2xl border border-amber-100 mb-6">
                        <div><p className="text-xs font-bold text-amber-600 uppercase tracking-wider">Total Pending Balance</p><p className="text-3xl font-black text-amber-700">{farmer.stats.pendingAmount}</p></div>
                        <div className="text-right"><p className="text-xs font-medium text-amber-600">Total Unpaid Orders</p><p className="font-bold text-amber-700 text-lg">{pendingHistory.length}</p></div>
                    </div>
                    <div className="overflow-hidden border border-border rounded-xl">
                        <table className="w-full text-left border-collapse">
                            <thead><tr className="bg-muted/50 border-b border-border"><th className="px-4 py-3 text-[10px] font-bold text-muted-foreground uppercase text-right">Action</th><th className="px-4 py-3 text-[10px] font-bold text-muted-foreground uppercase text-right">Balance</th><th className="px-4 py-3 text-[10px] font-bold text-muted-foreground uppercase text-right">Paid</th><th className="px-4 py-3 text-[10px] font-bold text-muted-foreground uppercase text-right">Order Total</th><th className="px-4 py-3 text-[10px] font-bold text-muted-foreground uppercase">Order Detail</th></tr></thead>
                            <tbody className="divide-y divide-border">
                                {pendingHistory.length > 0 ? pendingHistory.map((item) => (
                                    <tr key={item.id} className="hover:bg-muted/5 transition-colors group">
                                        <td className="px-4 py-3 text-right"><button onClick={() => { setSelectedPendingOrder(item); setPaymentAmount(item.balance.toString()); setModals(prev => ({ ...prev, payment: true })); }} className="px-3 py-1 bg-primary/10 text-primary rounded-lg text-xs font-bold hover:bg-primary hover:text-white transition-all">Pay</button></td>
                                        <td className="px-4 py-3 text-right"><span className="text-sm font-black text-rose-600">₹{(item.balance || 0).toLocaleString()}</span></td>
                                        <td className="px-4 py-3 text-right"><span className="text-sm font-medium text-emerald-600">₹{(item.paid || 0).toLocaleString()}</span></td>
                                        <td className="px-4 py-3 text-right"><span className="text-sm font-medium text-muted-foreground">₹{(item.total || 0).toLocaleString()}</span></td>
                                        <td className="px-4 py-3"><p className="text-sm font-bold text-foreground">{item.id}</p><p className="text-[10px] text-muted-foreground font-medium">{item.date}</p></td>
                                    </tr>
                                )) : <tr><td colSpan="5" className="px-6 py-12"><EmptyState icon={Wallet} title="No pending payments" description="All clear." variant="compact" /></td></tr>}
                            </tbody>
                        </table>
                    </div>
                </div>
            </Modal>

            <Modal isOpen={modals.payment} onClose={() => close('payment')} title="Receive Payment" maxWidth="max-w-md">
                <form onSubmit={onConfirmPayment} className="space-y-6">
                    <div className="p-4 bg-muted/30 rounded-2xl border border-border">
                        <div className="flex justify-between items-start mb-4">
                            <div><p className="text-xs font-bold text-muted-foreground uppercase">Order ID</p><p className="text-lg font-black text-foreground">{selectedPendingOrder?.id}</p></div>
                            <div className="text-right"><p className="text-xs font-bold text-muted-foreground uppercase">Balance</p><p className="text-lg font-black text-rose-600">₹{(selectedPendingOrder?.balance || 0).toLocaleString()}</p></div>
                        </div>
                    </div>

                    <PaymentSelection
                        label="Payment Details"
                        amountLabel="Payment Amount (₹)"
                        advancePaid={paymentAmount}
                        setAdvancePaid={setPaymentAmount}
                        paymentMode={paymentMode}
                        setPaymentMode={setPaymentMode}
                        remainingBalance={Math.max(0, (selectedPendingOrder?.balance || 0) - (parseFloat(paymentAmount) || 0))}
                        activeQRs={activeQRs}
                        selectedQR={selectedQR}
                        setSelectedQR={setSelectedQR}
                    />

                    <div className="space-y-2"><label className="text-sm font-bold text-foreground/80 uppercase">Notes</label><textarea className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm min-h-[80px]" value={paymentNotes} onChange={(e) => setPaymentNotes(e.target.value)} /></div>
                    <div className="flex gap-3 pt-4"><button type="button" onClick={() => close('payment')} className="flex-1 px-4 py-3 border border-border rounded-xl font-bold text-muted-foreground">Cancel</button><button type="submit" className="flex-1 px-4 py-3 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary">Confirm</button></div>
                </form>
            </Modal>
        </>
    );
};

export default FarmerModals;
