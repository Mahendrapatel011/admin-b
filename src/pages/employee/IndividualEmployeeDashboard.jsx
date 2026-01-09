import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';



// Components
import ProfileSection from './components/ProfileSection';
import PerformanceMetrics from './components/PerformanceMetrics';
import NavigationGrid from './components/NavigationGrid';
import PayrollPolicySection from './components/PayrollPolicySection';
import DashboardModals from './components/DashboardModals';
import EmployeeTabsSection from './components/EmployeeTabsSection';
import OrderPaymentModal from '../order/components/OrderPaymentModal';
import OrderDetailModal from '../order/components/OrderDetailModal';
import VisitDetailModal from '../work/components/VisitDetailModal';
import DemoDetailModal from '../work/components/DemoDetailModal';
import ComplaintDetailModal from '../complaint/components/ComplaintDetailModal';

// Mock Data & Constants
import {
    getEmployeeData,
    getMockTeam,
    ATTENDANCE_DATA,
    getTargetHistory,
    getVisitHistory,
    getDemoHistory,
    MOCK_MANAGERS,
    INITIAL_LEAVE_HISTORY,
    MOCK_EMPLOYEE_STOCK,
    MOCK_INWARD_SHIPMENTS,
    MOCK_EMPLOYEE_ORDERS,
    MOCK_EMPLOYEE_VISITS,
    MOCK_EMPLOYEE_DEMOS,
    MOCK_EMPLOYEE_PAYMENTS,
    MOCK_EMPLOYEE_COMPLAINTS,
    MOCK_EMPLOYEE_CHALLANS
} from './mockData';

/**
 * IndividualEmployeeDashboard - Detailed view for a single employee
 * 
 * Features:
 * - Modularized UI components for easier maintenance
 * - Role-based performance metrics and navigation
 * - Payroll policy and attendance tracking
 */
const IndividualEmployeeDashboard = () => {
    const { id } = useParams();

    // State for Modals
    const [modals, setModals] = useState({
        target: false,
        history: false,
        visitHistory: false,
        demoHistory: false,
        area: false,
        hierarchy: false,
        leave: false,
        team: false,
        policy: false,
        salesHistory: false
    });

    const [activeTab, setActiveTab] = useState('orders');
    const [dateRange, setDateRange] = useState({ start: '', end: '' });

    const [reportingManager, setReportingManager] = useState('...');

    const [leaveFormData, setLeaveFormData] = useState({ fromDate: '', toDate: '', description: '' });
    const [leaveHistory, setLeaveHistory] = useState(INITIAL_LEAVE_HISTORY);
    const [areaFormData, setAreaFormData] = useState({ state: '', district: '', tehsil: '', villages: [] });

    // Payment Logic State
    const [paymentModalOpen, setPaymentModalOpen] = useState(false);
    const [viewModalOpen, setViewModalOpen] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [visitViewModalOpen, setVisitViewModalOpen] = useState(false);
    const [selectedVisit, setSelectedVisit] = useState(null);
    const [demoViewModalOpen, setDemoViewModalOpen] = useState(false);
    const [selectedDemo, setSelectedDemo] = useState(null);
    const [complaintViewModalOpen, setComplaintViewModalOpen] = useState(false);
    const [selectedComplaint, setSelectedComplaint] = useState(null);
    // Local copy of orders to support payment updates
    const [orders, setOrders] = useState(MOCK_EMPLOYEE_ORDERS);

    // Role detection
    const isSO = id?.startsWith('SO');
    const isAM = id?.startsWith('AM');
    const isManager = id?.startsWith('M') || isAM; // Includes Senior Managers (M prefix) and AMs

    // Employee State
    const [employee, setEmployee] = useState(() => getEmployeeData(id));

    const team = getMockTeam(isManager);
    const canSeeStock = employee.role === 'Area Manager' || employee.role === 'Sales Officer';

    // Helper to filter data by date range
    const filterData = (data) => {
        if (!dateRange.start || !dateRange.end) return data;

        const start = new Date(dateRange.start);
        const end = new Date(dateRange.end);
        end.setHours(23, 59, 59, 999); // Include the end date fully

        return data.filter(item => {
            const itemDate = new Date(item.date);
            return itemDate >= start && itemDate <= end;
        });
    };

    // Handlers
    const handleToggleStatus = () => {
        const newStatus = employee.status === 'Active' ? 'Inactive' : 'Active';
        const message = newStatus === 'Inactive'
            ? "Are you sure? Deactivating will restrict access to the app."
            : "Are you sure you want to reactivate this account?";

        if (window.confirm(message)) {
            setEmployee(prev => ({ ...prev, status: newStatus }));
        }
    };

    const handleAction = (type) => setModals(prev => ({ ...prev, [type]: true }));
    const handleTeamClick = () => {
        const teamSection = document.getElementById('team-section');
        if (teamSection) {
            teamSection.scrollIntoView({ behavior: 'smooth' });
        } else {
            handleAction('team');
        }
    };

    const handleMetricClick = (metric) => {
        if (metric === 'sales') setModals(prev => ({ ...prev, salesHistory: true }));
        if (metric === 'visit') setModals(prev => ({ ...prev, visitHistory: true }));
        if (metric === 'demo') setModals(prev => ({ ...prev, demoHistory: true }));

    };

    const handleLeaveAction = (id, status) => {
        setLeaveHistory(prev => prev.map(l => l.id === id ? { ...l, status } : l));
    };

    const handleApplyLeave = () => {
        const newLeave = {
            id: Date.now(),
            from: leaveFormData.fromDate,
            to: leaveFormData.toDate,
            days: 1,
            type: 'Personal',
            reason: leaveFormData.description,
            status: 'Pending'
        };
        setLeaveHistory([newLeave, ...leaveHistory]);
        setModals(prev => ({ ...prev, leave: false }));
    };

    const handleHierarchySearch = (mobile) => {
        if (mobile.length === 10) {
            const found = MOCK_MANAGERS.find(m => m.mobile === mobile);
            if (found) setReportingManager(`${found.name} (${found.role})`);
        }
    };

    const handleUpdateHierarchy = () => setModals(prev => ({ ...prev, hierarchy: false }));
    const handleSaveArea = () => setModals(prev => ({ ...prev, area: false }));
    const handleTeamAction = () => { /* Logic for adding/removing team members */ };

    // Payment Handlers
    const handlePay = (order) => {
        setSelectedOrder(order);
        setPaymentModalOpen(true);
    };

    const handleConfirmPayment = (orderId, paymentDetails) => {
        console.log('Payment confirmed:', orderId, paymentDetails);

        // Update local orders state
        setOrders(prev => prev.map(order => {
            if (order.id === orderId) {
                const newPaid = (order.advance || 0) + paymentDetails.amount;
                const newRemaining = Math.max(0, (order.remaining || 0) - paymentDetails.amount);
                return {
                    ...order,
                    advance: newPaid,
                    remaining: newRemaining,
                    // Optionally update status if fully paid? 
                    // status: newRemaining === 0 ? 'Completed' : order.status 
                };
            }
            return order;
        }));

        setPaymentModalOpen(false);
        setSelectedOrder(null);
    };

    const handleViewOrder = (order) => {
        setSelectedOrder(order);
        setViewModalOpen(true);
    };

    const handleViewVisit = (visit) => {
        setSelectedVisit(visit);
        setVisitViewModalOpen(true);
    };

    const handleViewDemo = (demo) => {
        setSelectedDemo(demo);
        setDemoViewModalOpen(true);
    };

    const handleViewComplaint = (complaint) => {
        setSelectedComplaint(complaint);
        setComplaintViewModalOpen(true);
    };


    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6 pb-8">
            <PageHeader
                title="Employee Profile"
                description={`Viewing performance and details for ${employee.name}`}
                backButton={true}
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left: Profile & Quick Actions */}
                {/* Left: Profile & Quick Actions */}
                <ProfileSection
                    employee={employee}
                    isAM={isAM}
                    onAction={handleAction}
                    onToggleStatus={handleToggleStatus}
                />

                {/* Right: Performance & Payroll */}
                <div className="lg:col-span-2 space-y-6">
                    <PayrollPolicySection
                        employee={employee}
                        isAM={isAM}
                        onViewRules={() => handleAction('policy')}
                        attendanceData={ATTENDANCE_DATA}
                    />

                    <PerformanceMetrics
                        stats={employee.stats}
                        onMetricClick={handleMetricClick}
                    />
                </div>
            </div>

            {/* Navigation Cards */}
            <NavigationGrid
                id={id}
                isAM={isAM}
                isSO={isSO}
                hasTeam={isManager}
                canSeeStock={canSeeStock}
                stockCount={MOCK_EMPLOYEE_STOCK.length}
                inwardCount={MOCK_INWARD_SHIPMENTS.length}
                teamCount={team.length}
                onTeamClick={() => handleAction('team')}
            />

            {/* Dashboard Tabs Section */}
            <EmployeeTabsSection
                isAM={isAM}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                dateRange={dateRange}
                setDateRange={setDateRange}
                filteredOrders={filterData(orders)}
                filteredVisits={filterData(MOCK_EMPLOYEE_VISITS)}
                filteredDemos={filterData(MOCK_EMPLOYEE_DEMOS)}
                filteredPayments={filterData(MOCK_EMPLOYEE_PAYMENTS)}
                filteredComplaints={filterData(MOCK_EMPLOYEE_COMPLAINTS)}
                filteredChallans={filterData(MOCK_EMPLOYEE_CHALLANS)}
                filterText={dateRange.start && dateRange.end
                    ? `period ${new Date(dateRange.start).toLocaleDateString()} - ${new Date(dateRange.end).toLocaleDateString()}`
                    : 'All Records'
                }
                onPay={handlePay}
                onView={handleViewOrder}
                onViewVisit={handleViewVisit}
                onViewDemo={handleViewDemo}
                onViewComplaint={handleViewComplaint}
            />

            <OrderPaymentModal
                isOpen={paymentModalOpen}
                onClose={() => setPaymentModalOpen(false)}
                order={selectedOrder}
                onConfirm={handleConfirmPayment}
            />

            <OrderDetailModal
                isOpen={viewModalOpen}
                onClose={() => setViewModalOpen(false)}
                order={selectedOrder}
            />

            <VisitDetailModal
                isOpen={visitViewModalOpen}
                onClose={() => setVisitViewModalOpen(false)}
                visit={selectedVisit}
            />

            <DemoDetailModal
                isOpen={demoViewModalOpen}
                onClose={() => setDemoViewModalOpen(false)}
                demo={selectedDemo}
            />

            <ComplaintDetailModal
                isOpen={complaintViewModalOpen}
                onClose={() => setComplaintViewModalOpen(false)}
                complaint={selectedComplaint}
            />

            {/* All Modals */}
            <DashboardModals
                modals={modals}
                setModals={setModals}
                employee={employee}
                leaveFormData={leaveFormData}
                setLeaveFormData={setLeaveFormData}
                leaveHistory={leaveHistory}
                onApplyLeave={handleApplyLeave}
                onLeaveAction={handleLeaveAction}
                reportingManager={reportingManager}
                onHierarchySearch={handleHierarchySearch}
                onUpdateHierarchy={handleUpdateHierarchy}
                areaFormData={areaFormData}
                setAreaFormData={setAreaFormData}
                onSaveArea={handleSaveArea}
                targetHistory={getTargetHistory(isSO)}
                visitHistory={getVisitHistory(isSO)}
                demoHistory={getDemoHistory(isSO)}
                team={team}
                onAddTeamMember={handleTeamAction}
                onRemoveTeamMember={handleTeamAction}
            />
        </div>
    );
};

export default IndividualEmployeeDashboard;
