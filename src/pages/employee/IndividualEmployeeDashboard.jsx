import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import ProfileSection from './components/ProfileSection';
import PerformanceMetrics from './components/PerformanceMetrics';
import NavigationGrid from './components/NavigationGrid';
import PayrollPolicySection from './components/PayrollPolicySection';
import DashboardModals from './components/DashboardModals';
import EmployeeTabsSection from './components/EmployeeTabsSection';
import TeamListSection from './components/TeamListSection';
import OrderPaymentModal from '../order/components/OrderPaymentModal';
import OrderDetailModal from '../order/components/OrderDetailModal';
import VisitDetailModal from '../work/components/VisitDetailModal';
import DemoDetailModal from '../work/components/DemoDetailModal';
import ComplaintDetailModal from '../complaint/components/ComplaintDetailModal';
import {
    employeeAPI,
    orderAPI,
    visitAPI,
    demoAPI,
    complaintAPI,
    stockAPI,
    salesOfficerAPI,
    paymentAPI,
    attendanceAPI,
    teamAPI
} from '../../services/api';

const IndividualEmployeeDashboard = () => {
    const { id } = useParams();
    const [isLoading, setIsLoading] = useState(true);
    const [employee, setEmployee] = useState(null);
    const [orders, setOrders] = useState([]);
    const [ordersReceived, setOrdersReceived] = useState([]);
    const [visits, setVisits] = useState([]);
    const [demos, setDemos] = useState([]);
    const [complaints, setComplaints] = useState([]);
    const [stock, setStock] = useState([]);
    const [stockRequests, setStockRequests] = useState([]);
    const [inwardShipments, setInwardShipments] = useState([]);
    const [teamMembers, setTeamMembers] = useState([]);
    const [attendance, setAttendance] = useState([]);
    const [payments, setPayments] = useState([]);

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
    const [leaveHistory, setLeaveHistory] = useState([]);
    const [areaFormData, setAreaFormData] = useState({ state: '', district: '', tehsil: '', villages: [] });

    const [paymentModalOpen, setPaymentModalOpen] = useState(false);
    const [viewModalOpen, setViewModalOpen] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [visitViewModalOpen, setVisitViewModalOpen] = useState(false);
    const [selectedVisit, setSelectedVisit] = useState(null);
    const [demoViewModalOpen, setDemoViewModalOpen] = useState(false);
    const [selectedDemo, setSelectedDemo] = useState(null);
    const [complaintViewModalOpen, setComplaintViewModalOpen] = useState(false);
    const [selectedComplaint, setSelectedComplaint] = useState(null);

    useEffect(() => {
        loadEmployeeData();
    }, [id]);

    const loadEmployeeData = async () => {
        setIsLoading(true);
        try {
            const empRes = await employeeAPI.getById(id);
            if (empRes.success) {
                const emp = empRes.data;
                setEmployee({
                    ...emp,
                    id: emp._id,
                    role: emp.designation,
                    email: emp.mailId,
                    mobile: emp.mobileNo,
                    location: emp.location?.fullAddress || 'N/A',
                    joinDate: new Date(emp.createdAt).toLocaleDateString(),
                    reportingManager: emp.reportingManagerName || 'N/A',
                    status: emp.isActive ? 'Active' : 'Inactive',
                    stats: {
                        todayVisits: 0,
                        monthlyVisits: 0,
                        farmersAdded: 0,
                        salesTarget: '100',
                        salesActual: '0',
                        salesTotal: '₹0',
                        visitTarget: '0',
                        visitActual: 0,
                        visitTotal: 0,
                        demoTarget: '0',
                        demoActual: 0,
                        demoTotal: 0,
                        totalDemos: 0
                    }
                });
                setReportingManager(emp.reportingManagerName || 'N/A');
            }

            // Fetch all data in parallel
            const [
                ordersRes,
                visitsRes,
                demosRes,
                complaintsRes,
                stockRes,
                requestsRes,
                shipmentsRes,
                allEmpRes,
                paymentsRes,
                attendanceRes,
                allTeamsRes
            ] = await Promise.all([
                orderAPI.getAll().catch(() => ({ success: false, data: [] })),
                visitAPI.getAll().catch(() => ({ success: false, data: [] })),
                demoAPI.getAll().catch(() => ({ success: false, data: [] })),
                complaintAPI.getAll().catch(() => ({ success: false, data: [] })),
                stockAPI.getEmployeeStock(id).catch(() => ({ success: false, data: [] })),
                stockAPI.getRequests(id).catch(() => ({ success: false, data: [] })),
                stockAPI.getShipments(id).catch(() => ({ success: false, data: [] })),
                salesOfficerAPI.getAll().catch(() => ({ success: false, response: [] })),
                paymentAPI.getByEmployeeId(id).catch(() => ({ success: false, data: [] })),
                attendanceAPI.getByEmployeeId(id).catch(() => ({ success: false, data: [] })),
                teamAPI.getAll().catch(() => ({ success: false, data: [] }))
            ]);

            // Set all orders (created by this employee)
            if (ordersRes.success) {
                const allOrders = ordersRes.data || [];
                setOrders(allOrders);

                // Filter orders assigned to (received by) this employee
                const receivedOrders = allOrders.filter(order =>
                    order.salesOfficerId === id ||
                    order.assignedTo === id ||
                    order.employee === id
                );
                setOrdersReceived(receivedOrders);
            }

            // Set visits
            if (visitsRes.success) {
                const allVisits = visitsRes.data || [];
                const employeeVisits = allVisits.filter(visit =>
                    visit.salesOfficer?._id === id ||
                    visit.salesOfficerId === id
                );
                setVisits(employeeVisits);
            }

            // Set demos
            if (demosRes.success) {
                const allDemos = demosRes.data || [];
                const employeeDemos = allDemos.filter(demo =>
                    demo.salesOfficer?._id === id ||
                    demo.salesOfficerId === id
                );
                setDemos(employeeDemos);
            }

            // Set complaints
            if (complaintsRes.success) {
                const allComplaints = complaintsRes.data || [];
                const employeeComplaints = allComplaints.filter(complaint =>
                    complaint.handlerId === id ||
                    complaint.createdBy === id
                );
                setComplaints(employeeComplaints);
            }

            // Set stock data
            if (stockRes.success) {
                setStock(stockRes.data || []);
            }

            if (requestsRes.success) {
                setStockRequests(requestsRes.data || []);
            }

            if (shipmentsRes.success) {
                setInwardShipments(shipmentsRes.data || []);
            }

            // Set team members (employees reporting to this person)
            let directReports = [];
            if (allEmpRes.success) {
                const allEmployees = allEmpRes.response || [];
                directReports = allEmployees.filter(emp =>
                    emp.reportingManagerId === id ||
                    emp.reportingManager === id
                );
            }

            // Also get members from Team model where this employee is handler
            let teamModelMembers = [];
            if (allTeamsRes.success) {
                const myTeams = (allTeamsRes.data || []).filter(t =>
                    t.handler?._id === id || t.handler === id
                );
                // Flatten all members from all teams handled by this manager
                myTeams.forEach(t => {
                    if (t.members && Array.isArray(t.members)) {
                        teamModelMembers = [...teamModelMembers, ...t.members];
                    }
                });
            }

            // Merge and remove duplicates by ID
            const combinedTeam = [...directReports, ...teamModelMembers];
            const uniqueTeam = Array.from(new Map(combinedTeam.map(emp => [emp._id || emp.id, emp])).values());

            setTeamMembers(uniqueTeam);

            if (paymentsRes.success) {
                setPayments(paymentsRes.data || []);
            }

            if (attendanceRes.success) {
                setAttendance(attendanceRes.data || []);
            }

        } catch (error) {
            console.error("Failed to load employee data:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const filterData = (data) => {
        if (!dateRange.start || !dateRange.end) return data;
        const start = new Date(dateRange.start);
        const end = new Date(dateRange.end);
        end.setHours(23, 59, 59, 999);
        return data.filter(item => {
            const itemDate = new Date(item.date || item.createdAt);
            return itemDate >= start && itemDate <= end;
        });
    };

    const handleToggleStatus = async () => {
        try {
            await employeeAPI.toggleStatus(id);
            loadEmployeeData();
        } catch (error) {
            console.error("Failed to toggle status:", error);
        }
    };

    const handleAction = (type) => setModals(prev => ({ ...prev, [type]: true }));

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
    const handleTeamAction = () => { };

    const handlePay = (order) => {
        setSelectedOrder(order);
        setPaymentModalOpen(true);
    };

    const handleConfirmPayment = (orderId, paymentDetails) => {
        setOrders(prev => prev.map(order => {
            if (order._id === orderId) {
                const newPaid = (order.advance || 0) + paymentDetails.amount;
                const newRemaining = Math.max(0, (order.remaining || 0) - paymentDetails.amount);
                return { ...order, advance: newPaid, remaining: newRemaining };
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

    if (isLoading || !employee) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                    <p className="text-muted-foreground">Loading employee data...</p>
                </div>
            </div>
        );
    }

    const isManager = employee.designation !== 'SO' && employee.designation !== 'AM';
    const canSeeStock = employee.designation === 'AM' || employee.designation === 'SO';

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6 pb-8">
            <PageHeader
                title="Employee Profile"
                description={`Viewing performance and details for ${employee.name}`}
                backButton={true}
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <ProfileSection
                    employee={employee}
                    isAM={employee.designation === 'AM'}
                    onAction={handleAction}
                    onToggleStatus={handleToggleStatus}
                />

                <div className="lg:col-span-2 space-y-6">
                    <PayrollPolicySection
                        employee={employee}
                        isAM={employee.designation === 'AM'}
                        onViewRules={() => handleAction('policy')}
                        attendanceData={attendance}
                    />

                    <PerformanceMetrics
                        stats={employee.stats}
                        onMetricClick={handleMetricClick}
                    />
                </div>
            </div>

            <NavigationGrid
                id={id}
                isAM={employee.designation === 'AM'}
                isSO={employee.designation === 'SO'}
                hasTeam={isManager}
                canSeeStock={canSeeStock}
                stockCount={stock.length}
                inwardCount={inwardShipments.length}
                teamCount={teamMembers.length}
                onTeamClick={() => handleAction('team')}
            />

            {isManager ? (
                <TeamListSection team={teamMembers} />
            ) : (
                <EmployeeTabsSection
                    isAM={employee.designation === 'AM'}
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    dateRange={dateRange}
                    setDateRange={setDateRange}
                    filteredOrders={filterData(orders)}
                    filteredVisits={filterData(visits)}
                    filteredDemos={filterData(demos)}
                    filteredPayments={filterData(payments)}
                    filteredComplaints={filterData(complaints)}
                    filteredChallans={[]}
                    filteredOrdersReceived={filterData(ordersReceived)}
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
            )}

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
                targetHistory={[]}
                visitHistory={filterData(visits)}
                demoHistory={filterData(demos)}
                team={teamMembers}
                onAddTeamMember={handleTeamAction}
                onRemoveTeamMember={handleTeamAction}
            />
        </div>
    );
};

export default IndividualEmployeeDashboard;
