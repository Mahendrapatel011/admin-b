import React, { useState } from 'react';
import { Package, Eye, FlaskConical, Wheat, Wallet, AlertCircle, IndianRupee, Activity, Clock, CheckCircle, Calendar } from 'lucide-react';
import { cn } from '../../../lib/utils';
import DatePickerRange from '../../../components/ui/DatePickerRange';
import EmptyState from '../../../components/ui/EmptyState';
import StatusBadge from '../../../components/ui/StatusBadge';
import DataListRow from '../../../components/shared/DataListRow';
import Pagination from '../../../components/ui/Pagination';

const FarmerTabsSection = ({
    activeTab,
    setActiveTab,
    dateRange,
    setDateRange,
    filteredOrders,
    filteredVisits,
    filteredDemos,
    filteredPayments,
    filteredComplaints,
    filterText,
    getStatusIcon,
    onPay
}) => {
    const tabs = [
        { id: 'orders', label: 'Orders', icon: Package },
        { id: 'visits', label: 'Visits', icon: Eye },
        { id: 'demos', label: 'Demos', icon: FlaskConical },
        { id: 'complaints', label: 'Complaints', icon: AlertCircle },
        { id: 'payments', label: 'Payments', icon: Wallet },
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
                        // Mock logic: assuming dates are roughly parseable or just showing 0 for now if formats don't match exactly 
                        // In real app, date parsing would be more robust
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
            default:
                return [];
        }
    };

    const stats = getTabStats();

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
                                {paginatedOrders.length > 0 ? (
                                    paginatedOrders.map(order => (
                                        <DataListRow
                                            key={order.id}
                                            icon={Package}
                                            title={order.product}
                                            subtitle={`${order.id} • ${order.qty}`}
                                            iconColor="text-primary"
                                            iconBg="bg-primary/10"
                                            meta={
                                                <div className="space-y-1 min-w-[100px]">
                                                    <p className="font-bold text-primary">₹{(order.amount || 0).toLocaleString()}</p>
                                                    <StatusBadge
                                                        status={order.status}
                                                        variant={
                                                            order.status === 'Delivered' ? 'success' :
                                                                order.status === 'In Transit' ? 'info' :
                                                                    order.status === 'Pending' ? 'warning' :
                                                                        order.status === 'Cancelled' ? 'danger' : 'default'
                                                        }
                                                        icon={getStatusIcon(order.status)}
                                                    />
                                                    {filteredPayments.find(p => p.id === order.id && p.balance > 0) && (
                                                        <button
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                onPay && onPay(filteredPayments.find(p => p.id === order.id));
                                                            }}
                                                            className="w-full mt-1 px-3 py-1 bg-primary/10 hover:bg-primary text-primary hover:text-white text-xs font-bold rounded-md transition-colors"
                                                        >
                                                            Pay Now
                                                        </button>
                                                    )}
                                                </div>
                                            }
                                        >
                                            <div className="text-right space-y-1">
                                                <div className="text-xs font-semibold text-foreground">{order.date}</div>
                                                {order.deliveryDate && (
                                                    <div className="text-[10px] text-emerald-600 font-bold">Del: {order.deliveryDate}</div>
                                                )}
                                            </div>
                                        </DataListRow>
                                    ))
                                ) : (
                                    <div className="p-6">
                                        <EmptyState
                                            icon={Package}
                                            title="No orders found"
                                            description={`There are no orders recorded for ${filterText}.`}
                                            variant="compact"
                                        />
                                    </div>
                                )}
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
                                    paginatedVisits.map(visit => (
                                        <DataListRow
                                            key={visit.id}
                                            icon={Eye}
                                            title={visit.officer}
                                            subtitle={`${visit.id} • ${visit.location}`}
                                            iconColor="text-cyan-600"
                                            iconBg="bg-cyan-50"
                                            meta={
                                                <div className="text-right">
                                                    <p className="font-bold text-foreground">{visit.date}</p>
                                                    <p className="text-xs text-muted-foreground">{visit.duration}</p>
                                                </div>
                                            }
                                        >
                                            <div className="text-xs font-mono text-muted-foreground text-center">
                                                {visit.purpose}
                                            </div>
                                        </DataListRow>
                                    ))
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
                                    paginatedDemos.map(demo => (
                                        <DataListRow
                                            key={demo.id}
                                            icon={FlaskConical}
                                            title={demo.product}
                                            subtitle={
                                                <span className="flex items-center gap-2">
                                                    <span>{demo.id}</span>
                                                    <span className="flex items-center gap-1"><Wheat size={10} /> {demo.crop}</span>
                                                </span>
                                            }
                                            iconColor="text-orange-600"
                                            iconBg="bg-orange-50"
                                            meta={
                                                <div className="text-right">
                                                    <p className="font-bold text-foreground">{demo.date}</p>
                                                    <p className="text-xs text-muted-foreground">By {demo.officer}</p>
                                                </div>
                                            }
                                        >
                                            <div className="text-right space-y-1">
                                                <div className="text-xs font-semibold text-foreground text-center">
                                                    {demo.farmer}
                                                </div>
                                            </div>
                                        </DataListRow>
                                    ))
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
                            <div className="p-4 border-b border-border bg-muted/10 flex items-center justify-between">
                                <h4 className="font-bold flex items-center gap-2">
                                    <Wallet size={18} className="text-emerald-600" />
                                    Payments for {filterText}
                                </h4>
                                <span className="text-xs font-bold px-2 py-1 bg-emerald-100 text-emerald-700 rounded-lg">{filteredPayments.length} records</span>
                            </div>
                            <div className="divide-y divide-border">
                                {paginatedPayments.length > 0 ? (
                                    paginatedPayments.map(payment => (
                                        <DataListRow
                                            key={payment.id}
                                            icon={Wallet}
                                            title={payment.id}
                                            subtitle={`Order Ref: ${payment.id}`}
                                            iconColor="text-emerald-600"
                                            iconBg="bg-emerald-50"
                                            meta={
                                                <div className="text-right space-y-1 min-w-[120px]">
                                                    <p className="font-bold text-foreground">₹{payment.total.toLocaleString()}</p>
                                                    <div className="flex justify-end gap-2 text-[10px]">
                                                        <span className="text-emerald-600 font-medium">Paid: ₹{payment.paid}</span>
                                                        <span className="text-amber-600 font-medium">Bal: ₹{payment.balance}</span>
                                                    </div>
                                                    {payment.balance > 0 && (
                                                        <button
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                onPay && onPay(payment);
                                                            }}
                                                            className="w-full mt-1 px-3 py-1 bg-primary/10 hover:bg-primary text-primary hover:text-white text-xs font-bold rounded-md transition-colors"
                                                        >
                                                            Pay Now
                                                        </button>
                                                    )}
                                                </div>
                                            }
                                        >
                                            <div className="text-right space-y-1">
                                                <div className="text-xs font-semibold text-foreground">{payment.date}</div>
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
                            <div className="divide-y divide-border">
                                {paginatedComplaints.length > 0 ? (
                                    paginatedComplaints.map(complaint => (
                                        <DataListRow
                                            key={complaint.id}
                                            icon={AlertCircle}
                                            title={complaint.subject}
                                            subtitle={`${complaint.id} • ${complaint.farmer}`}
                                            iconColor="text-red-600"
                                            iconBg="bg-red-50"
                                            meta={
                                                <div className="text-right space-y-1">
                                                    <p className="font-bold text-foreground">{complaint.date}</p>
                                                    <StatusBadge
                                                        status={complaint.status}
                                                        variant={complaint.status === 'Resolved' ? 'success' : 'warning'}
                                                    />
                                                </div>
                                            }
                                        >
                                            <div className="text-center">
                                                <p className="text-xs font-medium text-foreground">{complaint.description}</p>
                                            </div>
                                        </DataListRow>
                                    ))
                                ) : (
                                    <div className="p-6">
                                        <EmptyState
                                            icon={AlertCircle}
                                            title="No complaints found"
                                            description={`There are no complaints recorded for ${filterText}.`}
                                            variant="compact"
                                        />
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Pagination */}
                {(activeTab === 'orders' ? filteredOrders :
                    activeTab === 'visits' ? filteredVisits :
                        activeTab === 'demos' ? filteredDemos :
                            activeTab === 'complaints' ? filteredComplaints :
                                activeTab === 'payments' ? filteredPayments : [])
                    .length > itemsPerPage && (
                        <Pagination
                            currentPage={currentPage}
                            totalPages={Math.ceil((
                                activeTab === 'orders' ? filteredOrders :
                                    activeTab === 'visits' ? filteredVisits :
                                        activeTab === 'demos' ? filteredDemos :
                                            activeTab === 'complaints' ? filteredComplaints :
                                                activeTab === 'payments' ? filteredPayments : []
                            ).length / itemsPerPage)}
                            onPageChange={setCurrentPage}
                            pageSize={itemsPerPage}
                            onPageSizeChange={setItemsPerPage}
                            totalEntries={(
                                activeTab === 'orders' ? filteredOrders :
                                    activeTab === 'visits' ? filteredVisits :
                                        activeTab === 'demos' ? filteredDemos :
                                            activeTab === 'complaints' ? filteredComplaints :
                                                activeTab === 'payments' ? filteredPayments : []
                            ).length}
                            startEntry={(currentPage - 1) * itemsPerPage + 1}
                            endEntry={Math.min(currentPage * itemsPerPage, (
                                activeTab === 'orders' ? filteredOrders :
                                    activeTab === 'visits' ? filteredVisits :
                                        activeTab === 'demos' ? filteredDemos :
                                            activeTab === 'complaints' ? filteredComplaints :
                                                activeTab === 'payments' ? filteredPayments : []
                            ).length)}
                        />
                    )}
            </div>
        </div>
    );
};

export default FarmerTabsSection;
