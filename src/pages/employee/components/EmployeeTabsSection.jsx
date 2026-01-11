import { Package, Eye, FlaskConical, Wheat, Wallet, AlertCircle, IndianRupee, Activity, Clock, CheckCircle, Calendar, MapPin, TrendingUp, Truck } from 'lucide-react';
import { cn } from '../../../lib/utils';
import DatePickerRange from '../../../components/ui/DatePickerRange';
import EmptyState from '../../../components/ui/EmptyState';
import StatusBadge from '../../../components/ui/StatusBadge';
import React, { useState } from 'react';
import DataListRow from '../../../components/shared/DataListRow';
import Pagination from '../../../components/ui/Pagination';
import VisitTable from '../../work/components/VisitTable';
import DemoTable from '../../work/components/DemoTable';
import ComplaintTable from '../../complaint/components/ComplaintTable';


const EmployeeTabsSection = ({
    activeTab,
    setActiveTab,
    dateRange,
    setDateRange,
    filteredOrders,
    filteredVisits,
    filteredDemos,
    filteredPayments,
    filteredComplaints,
    filteredChallans,
    filteredOrdersReceived,
    filterText,
    isAM,
    onPay,

    onView,
    onViewVisit,
    onViewDemo,
    onViewComplaint
}) => {
    // Local state for ComplaintTable filters
    // Local state for ComplaintTable filters
    const [complaintSearch, setComplaintSearch] = useState('');
    const [complaintStatus, setComplaintStatus] = useState('All');
    // Local state for Payments Tab
    const [isPendingView, setIsPendingView] = useState(false);

    // Filter orders with pending amount
    const pendingOrders = filteredOrders.filter(order => order.remaining > 0);
    const tabs = [
        { id: 'orders', label: 'Orders', icon: Package },
        { id: 'visits', label: 'Visits', icon: Eye },
        { id: 'demos', label: 'Demos', icon: FlaskConical },
        { id: 'complaints', label: 'Complaints', icon: AlertCircle },
        { id: 'payments', label: 'Payments', icon: Wallet },
        { id: 'ordersReceived', label: 'Orders Received', icon: TrendingUp },
        ...(isAM ? [{ id: 'challans', label: 'Delivery Challan', icon: Truck }] : []),
    ];

    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);

    // Reset page when tab changes
    React.useEffect(() => {
        setCurrentPage(1);
    }, [activeTab, filterText, dateRange]);

    const getPaginatedData = (data) => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        return data ? data.slice(startIndex, startIndex + itemsPerPage) : [];
    };

    const paginatedOrders = getPaginatedData(filteredOrders);
    const paginatedVisits = getPaginatedData(filteredVisits);
    const paginatedDemos = getPaginatedData(filteredDemos);
    const paginatedPayments = getPaginatedData(filteredPayments);
    const paginatedComplaints = getPaginatedData(filteredComplaints);
    const paginatedChallans = getPaginatedData(filteredChallans);
    const paginatedOrdersReceived = getPaginatedData(filteredOrdersReceived || []);

    // Helper to get stats based on active tab
    const getTabStats = () => {
        const currentMonth = new Date().toLocaleString('default', { month: 'long' });
        const lastMonthDate = new Date();
        lastMonthDate.setMonth(lastMonthDate.getMonth() - 1);
        const lastMonth = lastMonthDate.toLocaleString('default', { month: 'long' });

        switch (activeTab) {
            case 'orders':
                return [
                    {
                        label: 'All Orders',
                        value: filteredOrders.length,
                        icon: Package,
                        color: 'text-primary',
                        bg: 'bg-primary/10'
                    },
                    {
                        label: 'Pending',
                        value: filteredOrders.filter(o => o.status === 'Pending').length,
                        icon: Clock,
                        color: 'text-amber-600',
                        bg: 'bg-amber-50'
                    },
                    {
                        label: 'Delivered',
                        value: filteredOrders.filter(o => o.status === 'Delivered').length,
                        icon: CheckCircle,
                        color: 'text-emerald-600',
                        bg: 'bg-emerald-50'
                    }
                ];
            case 'visits':
                return [
                    {
                        label: 'All Visits',
                        value: filteredVisits.length,
                        icon: Eye,
                        color: 'text-cyan-600',
                        bg: 'bg-cyan-50'
                    },
                    {
                        label: 'Current Month',
                        value: filteredVisits.filter(v => v.date.includes(currentMonth) || v.date.includes(new Date().getMonth() + 1)).length,
                        icon: Calendar,
                        color: 'text-blue-600',
                        bg: 'bg-blue-50'
                    },
                    {
                        label: 'Last Month',
                        value: filteredVisits.filter(v => v.date.includes(lastMonth)).length,
                        icon: Calendar,
                        color: 'text-indigo-600',
                        bg: 'bg-indigo-50'
                    }
                ];
            case 'demos':
                return [
                    {
                        label: 'All Demos',
                        value: filteredDemos.length,
                        icon: FlaskConical,
                        color: 'text-orange-600',
                        bg: 'bg-orange-50'
                    },
                    {
                        label: 'Current Month',
                        value: filteredDemos.filter(d => d.date.includes(currentMonth) || d.date.includes(new Date().getMonth() + 1)).length,
                        icon: Calendar,
                        color: 'text-blue-600',
                        bg: 'bg-blue-50'
                    },
                    {
                        label: 'Last Month',
                        value: filteredDemos.filter(d => d.date.includes(lastMonth)).length,
                        icon: Calendar,
                        color: 'text-indigo-600',
                        bg: 'bg-indigo-50'
                    }
                ];
            case 'complaints':
                return [
                    {
                        label: 'All Complaints',
                        value: filteredComplaints.length,
                        icon: AlertCircle,
                        color: 'text-red-600',
                        bg: 'bg-red-50'
                    },
                    {
                        label: 'In Process',
                        value: filteredComplaints.filter(c => c.status !== 'Resolved').length,
                        icon: Clock,
                        color: 'text-amber-600',
                        bg: 'bg-amber-50'
                    },
                    {
                        label: 'Resolved',
                        value: filteredComplaints.filter(c => c.status === 'Resolved').length,
                        icon: CheckCircle,
                        color: 'text-emerald-600',
                        bg: 'bg-emerald-50'
                    }
                ];
            case 'payments': {
                const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
                return [
                    {
                        label: "Today's",
                        value: `₹${filteredPayments.filter(p => p.date === today).reduce((sum, p) => sum + p.paid, 0).toLocaleString()}`,
                        icon: IndianRupee,
                        color: 'text-emerald-600',
                        bg: 'bg-emerald-50'
                    },
                    {
                        label: 'Pending',
                        value: `₹${filteredPayments.reduce((sum, p) => sum + p.balance, 0).toLocaleString()}`,
                        icon: Clock,
                        color: 'text-amber-600',
                        bg: 'bg-amber-50'
                    },
                    {
                        label: 'Upcoming',
                        value: `₹${filteredPayments.filter(p => p.date > today).reduce((sum, p) => sum + p.balance, 0).toLocaleString()}`,
                        icon: Calendar,
                        color: 'text-blue-600',
                        bg: 'bg-blue-50'
                    }
                ];
            }
            case 'challans':
                return [
                    {
                        label: 'Total Challans',
                        value: filteredChallans?.length || 0,
                        icon: Truck,
                        color: 'text-indigo-600',
                        bg: 'bg-indigo-50'
                    },
                    {
                        label: 'In Transit',
                        value: filteredChallans?.filter(c => c.status === 'In Transit').length || 0,
                        icon: Clock,
                        color: 'text-amber-600',
                        bg: 'bg-amber-50'
                    },
                    {
                        label: 'Delivered',
                        value: filteredChallans?.filter(c => c.status === 'Delivered').length || 0,
                        icon: CheckCircle,
                        color: 'text-emerald-600',
                        bg: 'bg-emerald-50'
                    }
                ];
            case 'ordersReceived':
                return [
                    {
                        label: 'Total Received',
                        value: filteredOrdersReceived?.length || 0,
                        icon: TrendingUp,
                        color: 'text-purple-600',
                        bg: 'bg-purple-50'
                    },
                    {
                        label: 'Pending',
                        value: filteredOrdersReceived?.filter(o => o.status === 'Pending').length || 0,
                        icon: Clock,
                        color: 'text-amber-600',
                        bg: 'bg-amber-50'
                    },
                    {
                        label: 'Completed',
                        value: filteredOrdersReceived?.filter(o => o.status === 'Delivered' || o.status === 'Completed').length || 0,
                        icon: CheckCircle,
                        color: 'text-emerald-600',
                        bg: 'bg-emerald-50'
                    }
                ];
            default:
                return [];
        }
    };

    const stats = getTabStats();

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Delivered':
            case 'Completed':
            case 'Resolved':
                return CheckCircle;
            case 'Pending':
            case 'In Transit':
            case 'In Process':
                return Clock;
            case 'Cancelled':
                return AlertCircle;
            default:
                return Activity;
        }
    };

    return (
        <div className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-card border border-border p-4 rounded-xl flex items-center justify-between shadow-sm animate-in fade-in slide-in-from-bottom-2 duration-300">
                        <div>
                            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                            <p className={cn("text-xl font-bold", stat.color)}>{stat.value}</p>
                        </div>
                        <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", stat.bg, stat.color)}>
                            <stat.icon size={20} />
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
                {/* Tabs & Filter Header */}
                <div className="p-4 bg-muted/30 border-b border-border flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-2 bg-background p-1.5 rounded-xl border border-border w-fit">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={cn(
                                    "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all",
                                    activeTab === tab.id
                                        ? "bg-primary text-primary-foreground shadow-md"
                                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                )}
                            >
                                <tab.icon size={16} />
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                        <DatePickerRange
                            start={dateRange.start}
                            end={dateRange.end}
                            onStartChange={(val) => setDateRange(prev => ({ ...prev, start: val }))}
                            onEndChange={(val) => setDateRange(prev => ({ ...prev, end: val }))}
                            onClear={() => setDateRange({ start: '', end: '' })}
                        />
                    </div>
                </div>

                {/* Tab Content */}
                <div className="bg-card shadow-sm overflow-hidden">
                    {/* Orders Tab */}
                    {activeTab === 'orders' && (
                        <div>
                            <div className="p-4 border-b border-border bg-muted/10 flex items-center justify-between">
                                <h4 className="font-bold flex items-center gap-2">
                                    <Package size={18} className="text-primary" />
                                    Orders for {filterText}
                                </h4>
                                <span className="text-xs font-bold px-2 py-1 bg-primary/10 text-primary rounded-lg">{filteredOrders.length} records</span>
                            </div>
                            <div className="divide-y divide-border">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-sm">
                                        <thead className="bg-muted/30 text-xs uppercase tracking-wider text-muted-foreground border-b border-border">
                                            <tr>
                                                <th className="px-4 py-3 font-semibold whitespace-nowrap">Order ID</th>
                                                <th className="px-4 py-3 font-semibold">Farmer / Contact</th>
                                                <th className="px-4 py-3 font-semibold">Location</th>
                                                <th className="px-4 py-3 font-semibold">Date / Delivery</th>
                                                <th className="px-4 py-3 font-semibold">Items</th>
                                                <th className="px-4 py-3 font-semibold text-right">Amount / Adv.</th>
                                                <th className="px-4 py-3 font-semibold text-right">Remaining</th>
                                                <th className="px-4 py-3 font-semibold text-center">Status</th>
                                                <th className="px-4 py-3 font-semibold text-right">Action</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-border">
                                            {paginatedOrders.map(order => (
                                                <tr key={order.id} className="hover:bg-muted/20 transition-colors">
                                                    <td className="px-4 py-3 font-mono font-medium text-xs text-muted-foreground">
                                                        {order.id}
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <div className="font-semibold text-foreground">{order.farmer}</div>
                                                        <div className="text-xs text-muted-foreground flex items-center gap-1">
                                                            <Activity size={10} />
                                                            {order.mobile}
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-3 text-muted-foreground">
                                                        {order.location}
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <div className="font-medium">{order.date}</div>
                                                        {order.deliveryDate !== '-' && (
                                                            <div className="text-xs text-muted-foreground">Del: {order.deliveryDate}</div>
                                                        )}
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        <div className="font-medium">{order.product}</div>
                                                        <div className="text-xs text-muted-foreground">{order.qty}</div>
                                                    </td>
                                                    <td className="px-4 py-3 text-right">
                                                        <div className="font-bold text-foreground">₹{order.amount.toLocaleString()}</div>
                                                        <div className="text-xs text-emerald-600">pd: ₹{order.advance.toLocaleString()}</div>
                                                    </td>
                                                    <td className="px-4 py-3 text-right font-bold text-amber-600">
                                                        ₹{order.remaining.toLocaleString()}
                                                    </td>
                                                    <td className="px-4 py-3 text-center">
                                                        <StatusBadge
                                                            status={order.status}
                                                            variant={
                                                                order.status === 'Delivered' ? 'success' :
                                                                    order.status === 'In Transit' ? 'info' :
                                                                        order.status === 'Pending' ? 'warning' :
                                                                            order.status === 'Cancelled' ? 'danger' : 'default'
                                                            }
                                                            className="mx-auto"
                                                        />
                                                    </td>
                                                    <td className="px-4 py-3 text-right">
                                                        <div className="flex items-center justify-end gap-2">
                                                            {order.remaining > 0 && (
                                                                <button
                                                                    onClick={() => onPay && onPay(order)}
                                                                    className="px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-lg hover:bg-primary/90 transition-colors"
                                                                >
                                                                    Pay
                                                                </button>
                                                            )}
                                                            <button
                                                                onClick={() => onView && onView(order)}
                                                                className="p-2 hover:bg-primary/10 rounded-lg text-primary transition-colors"
                                                                title="View Details"
                                                            >
                                                                <Eye size={16} />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Visits Tab */}
                    {activeTab === 'visits' && (
                        <div>
                            <div className="p-4 border-b border-border bg-muted/10 flex items-center justify-between">
                                <h4 className="font-bold flex items-center gap-2">
                                    <Eye size={18} className="text-cyan-600" />
                                    Visits for {filterText}
                                </h4>
                                <span className="text-xs font-bold px-2 py-1 bg-cyan-100 text-cyan-700 rounded-lg">{filteredVisits.length} records</span>
                            </div>
                            <div className="divide-y divide-border">
                                {paginatedVisits.length > 0 ? (
                                    <VisitTable
                                        visits={paginatedVisits}
                                        showEmployee={false}
                                        showManager={false}
                                        onSelectVisit={(visit) => onViewVisit && onViewVisit(visit)}
                                    />
                                ) : (
                                    <div className="p-6">
                                        <EmptyState
                                            icon={Eye}
                                            title="No visits found"
                                            description={`There are no visits recorded for ${filterText}.`}
                                            variant="compact"
                                        />
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Demos Tab */}
                    {/* Demos Tab */}
                    {activeTab === 'demos' && (
                        <div>
                            <div className="p-4 border-b border-border bg-muted/10 flex items-center justify-between">
                                <h4 className="font-bold flex items-center gap-2">
                                    <FlaskConical size={18} className="text-orange-600" />
                                    Demos for {filterText}
                                </h4>
                                <span className="text-xs font-bold px-2 py-1 bg-orange-100 text-orange-700 rounded-lg">{filteredDemos.length} records</span>
                            </div>
                            <div className="divide-y divide-border">
                                {paginatedDemos.length > 0 ? (
                                    <DemoTable
                                        demos={paginatedDemos}
                                        showEmployee={false}
                                        showManager={false}
                                        onSelectDemo={(demo) => onViewDemo && onViewDemo(demo)}
                                    />
                                ) : (
                                    <div className="p-6">
                                        <EmptyState
                                            icon={FlaskConical}
                                            title="No demos found"
                                            description={`There are no demos recorded for ${filterText}.`}
                                            variant="compact"
                                        />
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Payments Tab */}
                    {activeTab === 'payments' && (
                        <div>
                            <div className="p-4 border-b border-border bg-muted/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                                <h4 className="font-bold flex items-center gap-2">
                                    <Wallet size={18} className="text-emerald-600" />
                                    {isPendingView ? `Pending Collections` : `Payment History`}
                                </h4>

                                <div className="flex bg-background border border-border p-1 rounded-xl">
                                    <button
                                        onClick={() => setIsPendingView(false)}
                                        className={cn(
                                            "px-4 py-1.5 text-xs font-black uppercase tracking-wider rounded-lg transition-all",
                                            !isPendingView ? "bg-emerald-100 text-emerald-700 shadow-sm" : "text-muted-foreground hover:text-foreground"
                                        )}
                                    >
                                        History
                                    </button>
                                    <button
                                        onClick={() => setIsPendingView(true)}
                                        className={cn(
                                            "px-4 py-1.5 text-xs font-black uppercase tracking-wider rounded-lg transition-all",
                                            isPendingView ? "bg-amber-100 text-amber-700 shadow-sm" : "text-muted-foreground hover:text-foreground"
                                        )}
                                    >
                                        Pending ({pendingOrders.length})
                                    </button>
                                </div>
                            </div>

                            <div className="divide-y divide-border">
                                {isPendingView ? (
                                    // Pending Payments List
                                    pendingOrders.length > 0 ? (
                                        pendingOrders.map(order => {
                                            // Calculate days pending
                                            const orderDate = new Date(order.date);
                                            const today = new Date();
                                            const diffTime = Math.abs(today - orderDate);
                                            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

                                            return (
                                                <DataListRow
                                                    key={order.id}
                                                    icon={IndianRupee}
                                                    title={order.id}
                                                    subtitle={
                                                        <div className="flex flex-col gap-0.5">
                                                            <span>Farmer: {order.farmer}</span>
                                                            <span className="text-[10px] text-rose-600 font-bold flex items-center gap-1">
                                                                <Clock size={10} />
                                                                Pending since {diffDays} days
                                                            </span>
                                                        </div>
                                                    }
                                                    iconColor="text-amber-600"
                                                    iconBg="bg-amber-50"
                                                    meta={
                                                        <div className="flex items-center gap-4">
                                                            <div className="text-right space-y-0.5">
                                                                <p className="text-xs text-muted-foreground font-medium">Remaining Amount</p>
                                                                <p className="font-black text-amber-600 text-sm">₹{order.remaining?.toLocaleString()}</p>
                                                            </div>
                                                            <button
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    onPay && onPay(order);
                                                                }}
                                                                className="px-4 py-2 bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider rounded-lg hover:bg-emerald-700 transition-colors shadow-sm hover:shadow active:scale-95"
                                                            >
                                                                Pay Now
                                                            </button>
                                                        </div>
                                                    }
                                                >
                                                    <div className="text-left space-y-0.5">
                                                        <div className="text-xs font-bold text-foreground">Order Val: ₹{order.amount?.toLocaleString()}</div>
                                                        <div className="text-[10px] text-muted-foreground">Ordered: {order.date}</div>
                                                        {order.deliveryDate && order.deliveryDate !== '-' && (
                                                            <div className="text-[10px] text-blue-600 font-bold">Delivered: {order.deliveryDate}</div>
                                                        )}
                                                    </div>
                                                </DataListRow>
                                            );
                                        })
                                    ) : (
                                        <div className="p-6">
                                            <EmptyState
                                                icon={CheckCircle}
                                                title="No pending payments"
                                                description="All orders have been fully paid."
                                                variant="compact"
                                            />
                                        </div>
                                    )
                                ) : (
                                    // Payment History List
                                    paginatedPayments.length > 0 ? (
                                        paginatedPayments.map(payment => (
                                            <DataListRow
                                                key={payment.id}
                                                icon={Wallet}
                                                title={payment.id}
                                                subtitle={`From: ${payment.farmer}`}
                                                iconColor="text-emerald-600"
                                                iconBg="bg-emerald-50"
                                                meta={
                                                    <div className="text-right space-y-1 min-w-[120px]">
                                                        <p className="font-bold text-foreground">Amount: ₹{payment.amount.toLocaleString()}</p>
                                                        <div className="flex justify-end gap-2 text-[10px]">
                                                            <span className="text-emerald-600 font-medium">Paid: ₹{payment.paid}</span>
                                                            <span className="text-amber-600 font-medium">Bal: ₹{payment.balance}</span>
                                                        </div>
                                                    </div>
                                                }
                                            >
                                                <div className="text-right space-y-1">
                                                    <div className="text-xs font-semibold text-foreground">{payment.date}</div>
                                                    <div className="text-[10px] text-muted-foreground">{payment.method}</div>
                                                </div>
                                            </DataListRow>
                                        ))
                                    ) : (
                                        <div className="p-6">
                                            <EmptyState
                                                icon={Wallet}
                                                title="No payments found"
                                                description={`There are no payments recorded for ${filterText}.`}
                                                variant="compact"
                                            />
                                        </div>
                                    )
                                )}
                            </div>
                        </div>
                    )}

                    {/* Complaints Tab */}
                    {activeTab === 'complaints' && (
                        <div>
                            <div className="p-4 border-b border-border bg-muted/10 flex items-center justify-between">
                                <h4 className="font-bold flex items-center gap-2">
                                    <AlertCircle size={18} className="text-red-600" />
                                    Complaints for {filterText}
                                </h4>
                                <span className="text-xs font-bold px-2 py-1 bg-red-100 text-red-700 rounded-lg">{filteredComplaints.length} records</span>
                            </div>
                            <div className="p-4">
                                <ComplaintTable
                                    complaints={filteredComplaints}
                                    searchQuery={complaintSearch}
                                    setSearchQuery={setComplaintSearch}
                                    statusFilter={complaintStatus}
                                    setStatusFilter={setComplaintStatus}
                                    showCreator={false}
                                    showHandler={false}
                                    onView={(complaint) => onViewComplaint && onViewComplaint(complaint)}
                                    // Disable other actions for now as not requested
                                    onUpdate={() => { }}
                                    onDelete={() => { }}
                                    onClearFilters={() => {
                                        setComplaintSearch('');
                                        setComplaintStatus('All');
                                    }}
                                />
                            </div>
                        </div>
                    )}
                    {/* Delivery Challans Tab */}
                    {activeTab === 'challans' && (
                        <div>
                            <div className="p-4 border-b border-border bg-muted/10 flex items-center justify-between">
                                <h4 className="font-bold flex items-center gap-2">
                                    <Truck size={18} className="text-indigo-600" />
                                    Challans for {filterText}
                                </h4>
                                <span className="text-xs font-bold px-2 py-1 bg-indigo-100 text-indigo-700 rounded-lg">{filteredChallans?.length || 0} records</span>
                            </div>
                            <div className="divide-y divide-border">
                                {paginatedChallans && paginatedChallans.length > 0 ? (
                                    paginatedChallans.map(challan => (
                                        <DataListRow
                                            key={challan.id}
                                            icon={Truck}
                                            title={challan.id}
                                            subtitle={`Order: ${challan.orderId}`}
                                            iconColor="text-indigo-600"
                                            iconBg="bg-indigo-50"
                                            meta={
                                                <div className="text-right space-y-1">
                                                    <p className="font-bold text-foreground">{challan.date}</p>
                                                    <StatusBadge
                                                        status={challan.status}
                                                        variant={
                                                            challan.status === 'Delivered' ? 'success' :
                                                                challan.status === 'In Transit' ? 'info' : 'warning'
                                                        }
                                                        icon={getStatusIcon(challan.status)}
                                                    />
                                                </div>
                                            }
                                        >
                                            <div className="text-right space-y-1">
                                                <div className="text-xs font-semibold text-foreground">{challan.items}</div>
                                                <div className="text-[10px] text-muted-foreground">Vehicle: {challan.vehicle}</div>
                                            </div>
                                        </DataListRow>
                                    ))
                                ) : (
                                    <div className="p-6">
                                        <EmptyState
                                            icon={Truck}
                                            title="No challans found"
                                            description={`There are no challans recorded for ${filterText}.`}
                                            variant="compact"
                                        />
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Orders Received Tab */}
                    {activeTab === 'ordersReceived' && (
                        <div>
                            <div className="p-4 border-b border-border bg-muted/10 flex items-center justify-between">
                                <h4 className="font-bold flex items-center gap-2">
                                    <TrendingUp size={18} className="text-purple-600" />
                                    Orders Received by {filterText}
                                </h4>
                                <span className="text-xs font-bold px-2 py-1 bg-purple-100 text-purple-700 rounded-lg">{filteredOrdersReceived?.length || 0} records</span>
                            </div>
                            <div className="divide-y divide-border">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-sm">
                                        <thead className="bg-muted/30 text-xs uppercase tracking-wider text-muted-foreground border-b border-border">
                                            <tr>
                                                <th className="px-4 py-3 font-semibold whitespace-nowrap">Order ID</th>
                                                <th className="px-4 py-3 font-semibold">Farmer / Contact</th>
                                                <th className="px-4 py-3 font-semibold">Location</th>
                                                <th className="px-4 py-3 font-semibold">Date / Delivery</th>
                                                <th className="px-4 py-3 font-semibold">Items</th>
                                                <th className="px-4 py-3 font-semibold text-right">Amount</th>
                                                <th className="px-4 py-3 font-semibold text-center">Status</th>
                                                <th className="px-4 py-3 font-semibold text-right">Action</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-border">
                                            {paginatedOrdersReceived && paginatedOrdersReceived.length > 0 ? (
                                                paginatedOrdersReceived.map(order => (
                                                    <tr key={order.id} className="hover:bg-muted/20 transition-colors">
                                                        <td className="px-4 py-3 font-mono font-medium text-xs text-muted-foreground">
                                                            {order.id}
                                                        </td>
                                                        <td className="px-4 py-3">
                                                            <div className="font-semibold text-foreground">{order.farmer}</div>
                                                            <div className="text-xs text-muted-foreground flex items-center gap-1">
                                                                <Activity size={10} />
                                                                {order.mobile}
                                                            </div>
                                                        </td>
                                                        <td className="px-4 py-3 text-muted-foreground">
                                                            {order.location}
                                                        </td>
                                                        <td className="px-4 py-3">
                                                            <div className="font-medium">{order.date}</div>
                                                            {order.deliveryDate && order.deliveryDate !== '-' && (
                                                                <div className="text-xs text-muted-foreground">Del: {order.deliveryDate}</div>
                                                            )}
                                                        </td>
                                                        <td className="px-4 py-3">
                                                            <div className="font-medium">{order.product}</div>
                                                            <div className="text-xs text-muted-foreground">{order.qty}</div>
                                                        </td>
                                                        <td className="px-4 py-3 text-right font-bold text-foreground">
                                                            ₹{order.amount?.toLocaleString()}
                                                        </td>
                                                        <td className="px-4 py-3 text-center">
                                                            <StatusBadge
                                                                status={order.status}
                                                                variant={
                                                                    order.status === 'Delivered' ? 'success' :
                                                                        order.status === 'In Transit' ? 'info' :
                                                                            order.status === 'Pending' ? 'warning' :
                                                                                order.status === 'Cancelled' ? 'danger' : 'default'
                                                                }
                                                                className="mx-auto"
                                                            />
                                                        </td>
                                                        <td className="px-4 py-3 text-right">
                                                            <button
                                                                onClick={() => onView && onView(order)}
                                                                className="p-2 hover:bg-primary/10 rounded-lg text-primary transition-colors"
                                                                title="View Details"
                                                            >
                                                                <Eye size={16} />
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="8" className="p-6">
                                                        <EmptyState
                                                            icon={TrendingUp}
                                                            title="No orders received"
                                                            description={`There are no orders assigned to ${filterText}.`}
                                                            variant="compact"
                                                        />
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Pagination */}
                {(activeTab === 'orders' ? filteredOrders :
                    activeTab === 'visits' ? filteredVisits :
                        activeTab === 'demos' ? filteredDemos :
                            activeTab === 'complaints' ? filteredComplaints :
                                activeTab === 'payments' ? filteredPayments :
                                    activeTab === 'ordersReceived' ? filteredOrdersReceived || [] :
                                        activeTab === 'challans' ? filteredChallans : [])
                    .length > itemsPerPage && (
                        <Pagination
                            currentPage={currentPage}
                            totalPages={Math.ceil((
                                activeTab === 'orders' ? filteredOrders :
                                    activeTab === 'visits' ? filteredVisits :
                                        activeTab === 'demos' ? filteredDemos :
                                            activeTab === 'complaints' ? filteredComplaints :
                                                activeTab === 'payments' ? filteredPayments :
                                                    activeTab === 'ordersReceived' ? filteredOrdersReceived || [] :
                                                        activeTab === 'challans' ? filteredChallans : []
                            ).length / itemsPerPage)}
                            onPageChange={setCurrentPage}
                            pageSize={itemsPerPage}
                            onPageSizeChange={setItemsPerPage}
                            totalEntries={(
                                activeTab === 'orders' ? filteredOrders :
                                    activeTab === 'visits' ? filteredVisits :
                                        activeTab === 'demos' ? filteredDemos :
                                            activeTab === 'complaints' ? filteredComplaints :
                                                activeTab === 'payments' ? filteredPayments :
                                                    activeTab === 'ordersReceived' ? filteredOrdersReceived || [] :
                                                        activeTab === 'challans' ? filteredChallans : []
                            ).length}
                            startEntry={(currentPage - 1) * itemsPerPage + 1}
                            endEntry={Math.min(currentPage * itemsPerPage, (
                                activeTab === 'orders' ? filteredOrders :
                                    activeTab === 'visits' ? filteredVisits :
                                        activeTab === 'demos' ? filteredDemos :
                                            activeTab === 'complaints' ? filteredComplaints :
                                                activeTab === 'payments' ? filteredPayments :
                                                    activeTab === 'ordersReceived' ? filteredOrdersReceived || [] :
                                                        activeTab === 'challans' ? filteredChallans : []
                            ).length)}
                        />
                    )}
            </div>
        </div>
    );
};

export default EmployeeTabsSection;
