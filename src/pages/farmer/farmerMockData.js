export const FARMER_TYPE_DISTRIBUTION = [
    { name: 'Regular', count: 834, percentage: 65, color: 'bg-slate-400' },
    { name: 'Silver', count: 231, percentage: 18, color: 'bg-emerald-400' },
    { name: 'Gold', count: 128, percentage: 10, color: 'bg-amber-400' },
    { name: 'Platinum', count: 91, percentage: 7, color: 'bg-primary' },
];

export const FARMER_MONTHLY_GROWTH = [
    { month: 'Jul', value: 85 },
    { month: 'Aug', value: 95 },
    { month: 'Sep', value: 110 },
    { month: 'Oct', value: 92 },
    { month: 'Nov', value: 125 },
    { month: 'Dec', value: 156 },
];

export const FARMER_DASHBOARD_STATS = [
    [
        { label: "Total Farmers", value: "1,284", icon: "Users", trend: "up", trendValue: "+12%", color: "text-blue-600", bg: "bg-blue-50" },
        { label: "Active Farmers", value: "1,242", icon: "UserCheck", trend: "up", trendValue: "+10%", color: "text-emerald-600", bg: "bg-emerald-50" },
        { label: "Blocked Farmers", value: "42", icon: "UserX", trend: "down", trendValue: "-2%", color: "text-rose-600", bg: "bg-rose-50" },
        { label: "New (This Month)", value: "158", icon: "Clock", trend: "up", trendValue: "+18%", color: "text-amber-600", bg: "bg-amber-50" },
    ],
    [
        { label: "Total Orders", value: "856", icon: "ShoppingCart", trend: "up", trendValue: "+24%", color: "text-purple-600", bg: "bg-purple-50" },
        { label: "Total Purchase", value: "₹42.5L", icon: "IndianRupee", trend: "up", trendValue: "+15%", color: "text-primary", bg: "bg-primary/10" },
        { label: "Visits Attended", value: "1,450", icon: "Calendar", trend: "up", trendValue: "+25%", color: "text-cyan-600", bg: "bg-cyan-50" },
        { label: "Demos Attended", value: "420", icon: "FlaskConical", trend: "up", trendValue: "+15%", color: "text-orange-600", bg: "bg-orange-50" },
    ]
];
