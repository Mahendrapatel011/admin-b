import React, { useState, useMemo, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Truck, Clock, CheckCircle2, XCircle, Package } from 'lucide-react';
import FarmerHeader from './components/FarmerHeader';
import FarmerStatsGrid from './components/FarmerStatsGrid';
import FarmerDetailsRow from './components/FarmerDetailsRow';
import FarmerTabsSection from './components/FarmerTabsSection';
import FarmerModals from './components/FarmerModals';
import {
    INITIAL_FARMER_STATE
} from './mockData';
import { farmerAPI, orderAPI, visitAPI, demoAPI, complaintAPI } from '../../services/api';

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
    const [cropDetails, setCropDetails] = useState([]);
    const [pendingHistory, setPendingHistory] = useState([]);
    const [complaints, setComplaints] = useState([]);
    const [monthlyPurchase, setMonthlyPurchase] = useState([]);
    const [monthlyOrders, setMonthlyOrders] = useState([]);
    const [monthlyVisits, setMonthlyVisits] = useState([]);
    const [monthlyDemos, setMonthlyDemos] = useState([]);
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
                    reference: f.reference || 'Admin',
                    referenceId: f.referenceId || null,
                    address: f.address || {},
                    createdAt: f.createdAt,
                    location: {
                        village: f.address?.village || f.address?.city || '',
                        tehsil: f.address?.tehsil || '',
                        district: f.address?.district || '',
                        state: f.address?.state || '',
                        pincode: f.address?.pincode || '',
                        address: f.address?.fullAddress || ''
                    },
                    addedBy: f.addedBy || (f.reference ? {
                        salesOfficer: {
                            name: f.reference,
                            id: f.referenceId || 'N/A',
                            mobile: 'N/A'
                        }
                    } : null),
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
                
                if (f.crops && f.crops.length > 0) {
                    const mappedCrops = f.crops.map((crop, idx) => ({
                        id: `CRP-${idx + 1}`,
                        name: crop,
                        variety: 'N/A',
                        area: f.sizeOfLand ? `${f.sizeOfLand} Acres` : 'N/A',
                        sowingDate: 'N/A',
                        status: 'Growing',
                        stage: 'Active'
                    }));
                    setCropDetails(mappedCrops);
                } else {
                    setCropDetails([]);
                }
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
                const pendingOrders = mappedOrders.filter(o => o.status !== 'delivered' && o.status !== 'Delivered' && o.status !== 'cancelled' && o.status !== 'Cancelled');
                const pendingAmount = pendingOrders.reduce((sum, o) => sum + (o.total || 0), 0);
                
                setPendingHistory(pendingOrders.map(o => ({
                    id: o.id,
                    date: o.date,
                    total: o.total || 0,
                    paid: 0,
                    balance: o.total || 0
                })));

                setFarmer(prev => ({
                    ...prev,
                    stats: {
                        ...prev.stats,
                        totalOrders: mappedOrders.length,
                        totalPurchases: `₹${totalPurchases.toLocaleString()}`,
                        pendingAmount: `₹${pendingAmount.toLocaleString()}`,
                        ltv: `₹${totalPurchases.toLocaleString()}`
                    }
                }));
                console.log("✅ Orders loaded:", mappedOrders.length);
            } else {
                setPendingHistory([]);
            }
        } catch (error) {
            console.error("❌ Failed to fetch orders:", error);
        }

        try {
            const visitsRes = await visitAPI.getByFarmerId(id);
            const visitData = visitsRes?.data || visitsRes;
            if (visitData && visitData.visits && Array.isArray(visitData.visits)) {
                const mappedVisits = visitData.visits.map((v, idx) => ({
                    id: v._id || `visit-${idx}`,
                    date: v.date || '',
                    officer: 'Sales Officer',
                    officerId: '',
                    location: '',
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
            } else {
                setVisitHistory([]);
            }
        } catch (error) {
            console.error("❌ Failed to fetch visits:", error);
            setVisitHistory([]);
        }

        try {
            const demosRes = await demoAPI.getByFarmerId(id);
            const demoData = demosRes?.data || demosRes;
            if (demoData && demoData.demos && Array.isArray(demoData.demos)) {
                const mappedDemos = demoData.demos.map((d, idx) => ({
                    id: d._id || `demo-${idx}`,
                    date: d.date || '',
                    officer: 'Sales Officer',
                    officerId: '',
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
            } else {
                setDemoHistory([]);
            }
        } catch (error) {
            console.error("❌ Failed to fetch demos:", error);
            setDemoHistory([]);
        }

        try {
            const complaintsRes = await complaintAPI.getAll();
            const allComplaints = complaintsRes?.data || complaintsRes || [];
            const farmerComplaints = Array.isArray(allComplaints) 
                ? allComplaints.filter(c => c.farmerId?._id === id || c.farmerId === id)
                : [];
            const mappedComplaints = farmerComplaints.map(c => ({
                id: c._id || c.id,
                subject: c.title || '',
                status: c.status === 'resolved' ? 'Resolved' : 'Pending',
                date: c.createdAt ? new Date(c.createdAt).toISOString().split('T')[0] : '',
                priority: c.priority || 'Medium',
                description: c.description || '',
                farmer: c.farmerName || c.farmerId?.name || ''
            }));
            setComplaints(mappedComplaints);
            console.log("✅ Complaints loaded:", mappedComplaints.length);
        } catch (error) {
            console.error("❌ Failed to fetch complaints:", error);
            setComplaints([]);
        }

        setIsLoading(false);
    };

    useEffect(() => {
        if (recentOrders.length > 0 || visitHistory.length > 0 || demoHistory.length > 0) {
            calculateMonthlyStats();
        }
    }, [recentOrders, visitHistory, demoHistory]);

    const calculateMonthlyStats = () => {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        
        const purchaseData = {};
        const ordersData = {};
        const visitsData = {};
        const demosData = {};

        recentOrders.forEach(order => {
            if (order.date) {
                const date = new Date(order.date);
                const monthKey = date.toLocaleString('default', { month: 'short' });
                purchaseData[monthKey] = (purchaseData[monthKey] || 0) + (order.total || 0);
                ordersData[monthKey] = ordersData[monthKey] || { total: 0, delivered: 0, pending: 0 };
                ordersData[monthKey].total++;
                if (order.status === 'delivered' || order.status === 'Delivered') {
                    ordersData[monthKey].delivered++;
                } else {
                    ordersData[monthKey].pending++;
                }
            }
        });

        visitHistory.forEach(visit => {
            if (visit.date) {
                const date = new Date(visit.date);
                const monthKey = date.toLocaleString('default', { month: 'short' });
                visitsData[monthKey] = visitsData[monthKey] || { total: 0, completed: 0, pending: 0 };
                visitsData[monthKey].total++;
                if (visit.status === 'Completed') {
                    visitsData[monthKey].completed++;
                } else {
                    visitsData[monthKey].pending++;
                }
            }
        });

        demoHistory.forEach(demo => {
            if (demo.date) {
                const date = new Date(demo.date);
                const monthKey = date.toLocaleString('default', { month: 'short' });
                demosData[monthKey] = demosData[monthKey] || { total: 0, completed: 0, pending: 0 };
                demosData[monthKey].total++;
                if (demo.status === 'Completed') {
                    demosData[monthKey].completed++;
                } else {
                    demosData[monthKey].pending++;
                }
            }
        });

        const currentMonth = new Date().getMonth();
        const last6Months = [];
        for (let i = 5; i >= 0; i--) {
            const monthIndex = (currentMonth - i + 12) % 12;
            const monthName = months[monthIndex];
            last6Months.push({
                month: monthName,
                amount: purchaseData[monthName] || 0
            });
        }
        setMonthlyPurchase(last6Months);

        const ordersLast6Months = [];
        for (let i = 5; i >= 0; i--) {
            const monthIndex = (currentMonth - i + 12) % 12;
            const monthName = months[monthIndex];
            ordersLast6Months.push({
                month: monthName,
                total: ordersData[monthName]?.total || 0,
                delivered: ordersData[monthName]?.delivered || 0,
                pending: ordersData[monthName]?.pending || 0
            });
        }
        setMonthlyOrders(ordersLast6Months);

        const visitsLast6Months = [];
        for (let i = 5; i >= 0; i--) {
            const monthIndex = (currentMonth - i + 12) % 12;
            const monthName = months[monthIndex];
            const prevMonthIndex = (currentMonth - i - 1 + 12) % 12;
            const prevMonthName = months[prevMonthIndex];
            const currentTotal = visitsData[monthName]?.total || 0;
            const prevTotal = visitsData[prevMonthName]?.total || 0;
            const growth = prevTotal > 0 ? `${((currentTotal - prevTotal) / prevTotal * 100).toFixed(0)}%` : '0%';
            visitsLast6Months.push({
                month: monthName,
                total: currentTotal,
                completed: visitsData[monthName]?.completed || 0,
                pending: visitsData[monthName]?.pending || 0,
                growth: currentTotal > prevTotal ? `+${growth}` : growth
            });
        }
        setMonthlyVisits(visitsLast6Months);

        const demosLast6Months = [];
        for (let i = 5; i >= 0; i--) {
            const monthIndex = (currentMonth - i + 12) % 12;
            const monthName = months[monthIndex];
            const prevMonthIndex = (currentMonth - i - 1 + 12) % 12;
            const prevMonthName = months[prevMonthIndex];
            const currentTotal = demosData[monthName]?.total || 0;
            const prevTotal = demosData[prevMonthName]?.total || 0;
            const growth = prevTotal > 0 ? `${((currentTotal - prevTotal) / prevTotal * 100).toFixed(0)}%` : '0%';
            demosLast6Months.push({
                month: monthName,
                total: currentTotal,
                completed: demosData[monthName]?.completed || 0,
                pending: demosData[monthName]?.pending || 0,
                growth: currentTotal > prevTotal ? `+${growth}` : growth
            });
        }
        setMonthlyDemos(demosLast6Months);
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
                monthlyPurchase={monthlyPurchase}
                monthlyOrders={monthlyOrders}
                monthlyVisits={monthlyVisits}
                monthlyDemos={monthlyDemos}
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