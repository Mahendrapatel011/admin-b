import React, { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { Truck, Clock, CheckCircle2, XCircle, Package } from 'lucide-react';

// Components
import FarmerHeader from './components/FarmerHeader';
import FarmerStatsGrid from './components/FarmerStatsGrid';
import FarmerDetailsRow from './components/FarmerDetailsRow';
import FarmerTabsSection from './components/FarmerTabsSection';
import FarmerModals from './components/FarmerModals';

// Mock Data
import {
    getFarmerData,
    INITIAL_FARMER_STATE,
    MOCK_ORDERS,
    MOCK_VISIT_HISTORY,
    MOCK_DEMO_HISTORY,
    MOCK_CROP_DETAILS,
    MOCK_PENDING_HISTORY,
    MONTHLY_PURCHASE,
    MONTHLY_ORDERS,
    MOCK_TRAINING_STATS,
    MOCK_COMPLAINTS
} from './mockData';

/**
 * FarmerProfile - 360-degree view of a farmer
 * 
 * Refactored to use modular components and a separate mock data source.
 */
const FarmerProfile = () => {
    const { id } = useParams();

    // State for farmer info
    const [farmer, setFarmer] = useState(() => getFarmerData(id));
    const [activeTab, setActiveTab] = useState('orders');
    const [dateRange, setDateRange] = useState({ start: '', end: '' });

    // Modals state
    const [modals, setModals] = useState({
        transfer: false,
        edit: false,
        ltv: false,
        orders: false,
        visits: false,
        demos: false,
        pending: false,
        payment: false,
        transferHistory: false,
        crops: false,
        addCrop: false
    });

    // Sub-data state
    const [recentOrders] = useState(MOCK_ORDERS);
    const [visitHistory] = useState(MOCK_VISIT_HISTORY);
    const [demoHistory] = useState(MOCK_DEMO_HISTORY);
    const [cropDetails] = useState(MOCK_CROP_DETAILS);
    const [pendingHistory, setPendingHistory] = useState(MOCK_PENDING_HISTORY);
    const [complaints] = useState(MOCK_COMPLAINTS);
    const [transferData, setTransferData] = useState({ isTransferred: false });

    // QR Data
    const activeQRs = useMemo(() => {
        const saved = JSON.parse(localStorage.getItem('samraddhi_qr_data') || '[]');
        return saved.filter(qr => qr.isActive);
    }, []);
    const [selectedQR, setSelectedQR] = useState(null);

    // Payment state
    const [selectedPendingOrder, setSelectedPendingOrder] = useState(null);
    const [paymentAmount, setPaymentAmount] = useState('');
    const [paymentMode, setPaymentMode] = useState('Cash');
    const [paymentNotes, setPaymentNotes] = useState('');


    // Handlers
    const handleAction = (type) => {
        if (type === 'toggleStatus') {
            const newStatus = farmer.status === 'Active' ? 'Inactive' : 'Active';
            const message = newStatus === 'Inactive'
                ? "Are you sure? Deactivating the farmer will restrict their access to the app."
                : "Are you sure you want to reactivate this farmer's account?";

            if (window.confirm(message)) {
                setFarmer(prev => ({ ...prev, status: newStatus }));
            }
            return;
        }
        setModals(prev => ({ ...prev, [type]: true }));
    };

    const handleTransferSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        setTransferData({
            isTransferred: true,
            transferDate: new Date().toLocaleDateString('en-GB'),
            salesOfficer: { name: formData.get('salesOfficer'), id: 'SO-NEW', mobile: '9999999999' },
            areaManager: { name: formData.get('areaManager'), id: 'AM-NEW', mobile: '8888888888' }
        });
        setModals(prev => ({ ...prev, transfer: false }));
    };

    const handleConfirmPayment = (e) => {
        e.preventDefault();
        const amount = parseFloat(paymentAmount);
        if (isNaN(amount) || amount <= 0) return;

        setPendingHistory(prev => prev.map(item => {
            if (item.id === selectedPendingOrder.id) {
                const newPaid = item.paid + amount;
                const newBalance = Math.max(0, item.total - newPaid);
                return { ...item, paid: newPaid, balance: newBalance };
            }
            return item;
        }).filter(item => item.balance > 0));

        setFarmer(prev => {
            const currentVal = parseFloat(prev.stats.pendingAmount.replace('₹', '').replace(',', ''));
            return {
                ...prev,
                stats: { ...prev.stats, pendingAmount: `₹${Math.max(0, currentVal - amount).toLocaleString()}` }
            };
        });

        setModals(prev => ({ ...prev, payment: false }));
    };

    const getFilteredData = (data) => {
        if (dateRange.start && dateRange.end) {
            const start = new Date(dateRange.start);
            const end = new Date(dateRange.end);
            end.setHours(23, 59, 59, 999);
            return data.filter(item => {
                const itemDate = new Date(item.date);
                return itemDate >= start && itemDate <= end;
            });
        }
        return data;
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Delivered': return CheckCircle2;
            case 'In Transit': return Truck;
            case 'Pending': return Clock;
            case 'Cancelled': return XCircle;
            default: return Package;
        }
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6 pb-12">
            <FarmerHeader
                farmer={farmer}
                onExport={() => { }}
                onEdit={() => handleAction('edit')}
            />

            <FarmerStatsGrid
                farmer={farmer}
                onAction={handleAction}
            />

            <FarmerDetailsRow
                farmer={farmer}
                transferData={transferData}
            />

            <FarmerTabsSection
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                dateRange={dateRange}
                setDateRange={setDateRange}
                filteredOrders={getFilteredData(recentOrders)}
                filteredVisits={getFilteredData(visitHistory)}
                filteredDemos={getFilteredData(demoHistory)}
                filteredPayments={getFilteredData(pendingHistory.filter(p => p.balance > 0))}
                filteredComplaints={getFilteredData(complaints)}
                filterText={dateRange.start && dateRange.end ? `${dateRange.start} to ${dateRange.end}` : 'All Records'}
                getStatusIcon={getStatusIcon}
                onPay={(payment) => {
                    setSelectedPendingOrder(payment);
                    setPaymentAmount(payment.balance.toString());
                    setModals(prev => ({ ...prev, payment: true }));
                }}
            />

            <FarmerModals
                modals={modals}
                setModals={setModals}
                farmer={farmer}
                setFarmer={setFarmer}
                onTransferSubmit={handleTransferSubmit}
                monthlyPurchase={MONTHLY_PURCHASE}
                monthlyOrders={MONTHLY_ORDERS}
                monthlyVisits={MOCK_TRAINING_STATS.visits}
                monthlyDemos={MOCK_TRAINING_STATS.demos}
                transferHistory={[]}
                cropDetails={cropDetails}
                onSaveCrop={() => handleAction('crops')}
                pendingHistory={pendingHistory}
                setPendingHistory={setPendingHistory}
                selectedPendingOrder={selectedPendingOrder}
                setSelectedPendingOrder={setSelectedPendingOrder}
                paymentAmount={paymentAmount}
                setPaymentAmount={setPaymentAmount}
                paymentMode={paymentMode}
                setPaymentMode={setPaymentMode}
                paymentNotes={paymentNotes}
                setPaymentNotes={setPaymentNotes}
                onConfirmPayment={handleConfirmPayment}
                activeQRs={activeQRs}
                selectedQR={selectedQR}
                setSelectedQR={setSelectedQR}
            />
        </div>
    );
};

export default FarmerProfile;
