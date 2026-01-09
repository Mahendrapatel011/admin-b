import React, { useState, useMemo, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Truck, Clock, CheckCircle2, XCircle, Package } from 'lucide-react';
import FarmerHeader from './components/FarmerHeader';
import FarmerStatsGrid from './components/FarmerStatsGrid';
import FarmerDetailsRow from './components/FarmerDetailsRow';
import FarmerTabsSection from './components/FarmerTabsSection';
import FarmerModals from './components/FarmerModals';
import {
    INITIAL_FARMER_STATE,
    MOCK_CROP_DETAILS,
    MOCK_PENDING_HISTORY,
    MONTHLY_PURCHASE,
    MONTHLY_ORDERS,
    MOCK_TRAINING_STATS,
    MOCK_COMPLAINTS
} from './mockData';
import { farmerAPI, orderAPI, visitAPI, demoAPI } from '../../services/api';

const FarmerProfile = () => {
    const { id } = useParams();
    const [isLoading, setIsLoading] = useState(true);
    const [farmer, setFarmer] = useState(INITIAL_FARMER_STATE);
    const [activeTab, setActiveTab] = useState('orders');
    const [dateRange, setDateRange] = useState({ start: '', end: '' });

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

    const [recentOrders, setRecentOrders] = useState([]);
    const [visitHistory, setVisitHistory] = useState([]);
    const [demoHistory, setDemoHistory] = useState([]);
    const [cropDetails] = useState(MOCK_CROP_DETAILS);
    const [pendingHistory, setPendingHistory] = useState(MOCK_PENDING_HISTORY);
    const [complaints] = useState(MOCK_COMPLAINTS);
    const [transferData, setTransferData] = useState({ isTransferred: false });

    const activeQRs = useMemo(() => {
        const saved = JSON.parse(localStorage.getItem('samraddhi_qr_data') || '[]');
        return saved.filter(qr => qr.isActive);
    }, []);
    const [selectedQR, setSelectedQR] = useState(null);

    const [selectedPendingOrder, setSelectedPendingOrder] = useState(null);
    const [paymentAmount, setPaymentAmount] = useState('');
    const [paymentMode, setPaymentMode] = useState('Cash');
    const [paymentNotes, setPaymentNotes] = useState('');

    useEffect(() => {
        if (id) {
            fetchFarmerData();
        }
    }, [id]);

    const fetchFarmerData = async () => {
        setIsLoading(true);
        try {
            const farmerRes = await farmerAPI.getById(id);
            const f = farmerRes?.data || farmerRes;
            
            if (f) {
                setFarmer({
                    id: f._id || f.id || id,
                    name: f.farmerName || '',
                    fatherName: f.farmerFatherName || '',
                    mobile: f.mobileNumber || '',
                    whatsapp: f.whatsappNumber || '',
                    email: f.email || '',
                    profileImage: f.profileImage || '',
                    status: f.status || 'Active',
                    crops: f.crops || [],
                    sizeOfLand: f.sizeOfLand || '',
                    reference: f.reference || 'Self',
                    referenceId: f.referenceId || '',
                    address: f.address || {},
                    createdAt: f.createdAt,
                    stats: {
                        totalOrders: 0,
                        totalPurchases: '₹0',
                        pendingAmount: '₹0',
                        totalVisits: 0,
                        totalDemos: 0,
                        ltv: '₹0'
                    }
                });
                console.log("✅ Farmer loaded:", f.farmerName);
            }
        } catch (error) {
            console.error("❌ Failed to fetch farmer:", error);
        }

        try {
            const ordersRes = await orderAPI.getByFarmerId(id);
            const orders = ordersRes?.data || ordersRes || [];
            if (Array.isArray(orders) && orders.length > 0) {
                const mappedOrders = orders.map(o => ({
                    id: o.orderId || o._id,
                    date: o.createdAt ? new Date(o.createdAt).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
                    products: o.products?.length || o.selectedProductIds?.length || 0,
                    total: o.totalAmount || 0,
                    status: o.status || 'pending',
                    paymentMethod: o.paymentMethod || 'cash',
                    utrId: o.utrId || '',
                    location: o.location || ''
                }));
                setRecentOrders(mappedOrders);
                
                const totalPurchases = mappedOrders.reduce((sum, o) => sum + (o.total || 0), 0);
                setFarmer(prev => ({
                    ...prev,
                    stats: {
                        ...prev.stats,
                        totalOrders: mappedOrders.length,
                        totalPurchases: `₹${totalPurchases.toLocaleString()}`
                    }
                }));
                console.log("✅ Orders loaded:", mappedOrders.length);
            }
        } catch (error) {
            console.error("❌ Failed to fetch orders:", error);
        }

        try {
            const visitsRes = await visitAPI.getByEntityId(id);
            const visits = visitsRes?.data || visitsRes || [];
            if (Array.isArray(visits) && visits.length > 0) {
                const mappedVisits = visits.map(v => ({
                    id: v._id,
                    date: v.date || (v.createdAt ? new Date(v.createdAt).toISOString().split('T')[0] : ''),
                    officer: v.salesOfficerId?.name || 'Unknown',
                    officerId: v.salesOfficerId?._id || v.salesOfficerId,
                    location: v.location || '',
                    startTime: v.startTime || '',
                    endTime: v.endTime || '',
                    status: v.endTime ? 'Completed' : 'In Progress'
                }));
                setVisitHistory(mappedVisits);
                setFarmer(prev => ({
                    ...prev,
                    stats: {
                        ...prev.stats,
                        totalVisits: mappedVisits.length
                    }
                }));
                console.log("✅ Visits loaded:", mappedVisits.length);
            }
        } catch (error) {
            console.error("❌ Failed to fetch visits:", error);
        }

        try {
            const demosRes = await demoAPI.getByFarmerId(id);
            const demos = demosRes?.data || demosRes || [];
            if (Array.isArray(demos) && demos.length > 0) {
                const mappedDemos = demos.map(d => ({
                    id: d._id,
                    date: d.date || (d.createdAt ? new Date(d.createdAt).toISOString().split('T')[0] : ''),
                    officer: d.salesOfficerId?.name || 'Unknown',
                    officerId: d.salesOfficerId?._id || d.salesOfficerId,
                    location: d.location || '',
                    crops: d.crops || [],
                    products: d.products || [],
                    startTime: d.startTime || '',
                    endTime: d.endTime || '',
                    status: d.endTime ? 'Completed' : 'Scheduled'
                }));
                setDemoHistory(mappedDemos);
                setFarmer(prev => ({
                    ...prev,
                    stats: {
                        ...prev.stats,
                        totalDemos: mappedDemos.length
                    }
                }));
                console.log("✅ Demos loaded:", mappedDemos.length);
            }
        } catch (error) {
            console.error("❌ Failed to fetch demos:", error);
        }

        setIsLoading(false);
    };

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
        setPaymentAmount('');
        setPaymentNotes('');
    };

    const getFilteredData = (data) => {
        if (!Array.isArray(data)) return [];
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
            case 'delivered': return CheckCircle2;
            case 'confirmed': return CheckCircle2;
            case 'In Transit': return Truck;
            case 'shipped': return Truck;
            case 'Pending': return Clock;
            case 'pending': return Clock;
            case 'Cancelled': return XCircle;
            case 'cancelled': return XCircle;
            default: return Package;
        }
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                <span className="ml-3">Loading farmer profile...</span>
            </div>
        );
    }

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6 pb-12">
            <FarmerHeader
                farmer={farmer}
                onExport={() => {}}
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