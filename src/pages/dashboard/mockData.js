import {
    IndianRupee, Wallet, AlertTriangle, Users, UserCheck,
    PlayCircle, MapPin, ShoppingCart, Clock, Truck
} from 'lucide-react';

export const DASHBOARD_REVENUE_DATA = [
    { name: 'Jan', revenue: 45000, orders: 320 },
    { name: 'Feb', revenue: 52000, orders: 380 },
    { name: 'Mar', revenue: 48000, orders: 350 },
    { name: 'Apr', revenue: 61000, orders: 420 },
    { name: 'May', revenue: 55000, orders: 400 },
    { name: 'Jun', revenue: 67000, orders: 480 },
    { name: 'Jul', revenue: 72000, orders: 520 },
];

export const DASHBOARD_VISIT_DATA = [
    { name: 'Mon', visits: 45, demos: 12 },
    { name: 'Tue', visits: 52, demos: 15 },
    { name: 'Wed', visits: 48, demos: 10 },
    { name: 'Thu', visits: 61, demos: 18 },
    { name: 'Fri', visits: 55, demos: 14 },
    { name: 'Sat', visits: 30, demos: 8 },
    { name: 'Sun', visits: 20, demos: 5 },
];

export const DASHBOARD_ORDER_STATUS_DATA = [
    { name: 'Delivered', count: 400, color: 'bg-emerald-500', percentage: 47.1 },
    { name: 'Pending', count: 300, color: 'bg-amber-500', percentage: 35.3 },
    { name: 'Cancelled', count: 100, color: 'bg-rose-500', percentage: 11.8 },
    { name: 'Returned', count: 50, color: 'bg-indigo-500', percentage: 5.9 },
];

export const DASHBOARD_STATS = [
    // Financial Row
    [
        { label: "Total Sales", value: "0", icon: IndianRupee, trend: "up", trendValue: "+12%", color: "text-emerald-600", bg: "bg-emerald-50" },
        { label: "Remaining Payment", value: "0", icon: Wallet, trend: "down", trendValue: "-5%", color: "text-blue-600", bg: "bg-blue-50" },
        { label: "Over Due", value: "0", icon: AlertTriangle, color: "text-rose-600", bg: "bg-rose-50" },
        { label: "Total Employee", value: "0", icon: Users, color: "text-purple-600", bg: "bg-purple-50" },
    ],
    // Activity Row
    [
        { label: "Today Present", value: "0", icon: UserCheck, trend: "up", trendValue: "+3%", color: "text-emerald-600", bg: "bg-emerald-50" },
        { label: "Total Demo", value: "0", icon: PlayCircle, color: "text-amber-600", bg: "bg-amber-50" },
        { label: "Total Visit", value: "0", icon: MapPin, color: "text-cyan-600", bg: "bg-cyan-50" },
        { label: "Total Farmer", value: "0", icon: UserCheck, color: "text-teal-600", bg: "bg-teal-50" },
    ],
    // Commerce Row
    [
        { label: "Active Farmer", value: "0", icon: UserCheck, trend: "up", trendValue: "+8%", color: "text-emerald-600", bg: "bg-emerald-50" },
        { label: "Total Order", value: "0", icon: ShoppingCart, color: "text-blue-600", bg: "bg-blue-50" },
        { label: "Pending Orders", value: "0", icon: Clock, color: "text-amber-600", bg: "bg-amber-50" },
        { label: "Delivered", value: "0", icon: Truck, color: "text-emerald-600", bg: "bg-emerald-50" },
    ]
];
