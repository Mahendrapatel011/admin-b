import { ShoppingCart, ShieldAlert, Clock, CheckCircle2, XCircle, RotateCcw, Truck, DollarSign } from 'lucide-react';

// Helper to get dynamic dates
export const getDate = (daysAgo) => {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    return date.toISOString().split('T')[0];
};

// Dashboard Stats
export const ORDER_DASHBOARD_STATS = [
    { label: 'Total Orders', value: '1,280', icon: ShoppingCart, color: 'text-blue-600', bg: 'bg-blue-50', trend: 'up', trendValue: '+12%' },
    { label: 'Pending', value: '45', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Delivered', value: '1,120', icon: Truck, color: 'text-emerald-600', bg: 'bg-emerald-50', trend: 'up', trendValue: '+8%' },
    { label: 'Revenue', value: '₹42.5L', icon: DollarSign, color: 'text-purple-600', bg: 'bg-purple-50', trend: 'up', trendValue: '+15%' },
];

export const ORDER_GROWTH_DATA = [
    { month: 'Jan', orders: 120, sales: 8.5 }, { month: 'Feb', orders: 156, sales: 12.2 }, { month: 'Mar', orders: 204, sales: 15.8 },
    { month: 'Apr', orders: 180, sales: 13.5 }, { month: 'May', orders: 230, sales: 18.2 }, { month: 'Jun', orders: 310, sales: 24.5 },
    { month: 'Jul', orders: 280, sales: 21.0 }, { month: 'Aug', orders: 340, sales: 26.8 }, { month: 'Sep', orders: 390, sales: 31.2 },
    { month: 'Oct', orders: 420, sales: 34.5 }, { month: 'Nov', orders: 480, sales: 38.2 }, { month: 'Dec', orders: 512, sales: 42.5 },
];

export const ORDER_SOURCE_MIX = [
    { name: 'Self Registered', value: 45, count: 576, amount: '₹19.1L', percentage: 45, color: '#3b82f6' },
    { name: 'Sales Officer', value: 35, count: 448, amount: '₹14.8L', percentage: 35, color: '#10b981' },
    { name: 'Area Manager', value: 20, count: 256, amount: '₹8.6L', percentage: 20, color: '#f59e0b' },
];

// List Stats
export const ORDER_LIST_STATS = [
    { label: 'All Order', value: '125', icon: ShoppingCart, color: 'text-primary', bg: 'bg-primary/10', borderColor: 'border-primary/20' },
    { label: 'Payment Confirmation', value: '12', icon: ShieldAlert, color: 'text-violet-600', bg: 'bg-violet-50', borderColor: 'border-violet-100' },
    { label: 'New Order', value: '24', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', borderColor: 'border-amber-100' },
    { label: 'Delivered Order', value: '82', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50', borderColor: 'border-emerald-100' },
    { label: 'Cancel Order', value: '5', icon: XCircle, color: 'text-rose-600', bg: 'bg-rose-50', borderColor: 'border-rose-100' },
    { label: 'Return Order', value: '2', icon: RotateCcw, color: 'text-blue-600', bg: 'bg-blue-50', borderColor: 'border-blue-100' },
];

// Mock Orders
export const MOCK_ORDERS = [
    {
        id: 'ORD-2024-001',
        farmer: 'Rajesh Kumar',
        phone: '+91 98765 43210',
        district: 'Ahmedabad',
        village: 'Ranip',
        date: getDate(1),
        deliveryDate: getDate(-3),
        items: '5 Items',
        amount: 15400,
        advance: 5000,
        remaining: 10400,
        status: 'New Order',
        statusColor: 'bg-amber-100 text-amber-700',
        paymentMethod: 'Online',
        address: '123, Green Avenue, Ahmedabad, Gujarat - 380001',
        itemsList: [
            { name: 'Power Fertilizer Plus', sku: 'SKU-F-01', qty: 2, price: 5000, gst: 12, total: 11200 },
            { name: 'Seeds Bundle X', sku: 'SKU-S-05', qty: 3, price: 1250, gst: 12, total: 4200 }
        ],
        subtotal: 13750,
        tax: 1650,
        discount: 0,
        grandTotal: 15400,
        farmerHandlerDesignation: 'Self',
        lat: '23.022505',
        lng: '72.571362',
        timeline: [
            { date: getDate(1) + ' 10:30 AM', event: 'Order Placed', remark: 'Order placed directly by farmer.' }
        ]
    },
    {
        id: 'ORD-SO-2024-001',
        farmer: 'Mahesh Patel',
        phone: '+91 91234 56789',
        officer: 'Sunil Verma',
        officerId: 'SO101',
        officerDesignation: 'Sales Officer',
        officerPhone: '9876543210',
        manager: 'Amit Shah',
        managerId: 'AM201',
        officerDistrict: 'Mehsana',
        officerTahasil: 'Kadi',
        officerVillage: 'Kadi',
        officerAddress: '102, Shivalik Plaza, Mehsana, Gujarat',
        district: 'Mehsana',
        village: 'Kadi',
        date: getDate(2),
        deliveryDate: getDate(-4),
        items: '8 Items',
        amount: 24500,
        advance: 10000,
        remaining: 14500,
        status: 'New Order',
        statusColor: 'bg-amber-100 text-amber-700',
        paymentMethod: 'Online',
        address: 'Village Kadi, Near Water Tank, Mehsana, Gujarat',
        itemsList: [
            { name: 'Growth Booster Pro', sku: 'SKU-G-12', qty: 4, price: 4000, gst: 12, total: 17920 },
            { name: 'Organic Compost', sku: 'SKU-C-05', qty: 4, price: 1468, gst: 12, total: 6580 }
        ],
        subtotal: 21875,
        tax: 2625,
        discount: 0,
        grandTotal: 24500,
        farmerHandlerDesignation: 'Sales Officer',
        lat: '23.2987',
        lng: '72.4333',
        timeline: [
            { date: getDate(2) + ' 02:45 PM', event: 'Order Placed', remark: 'Placed by Sales Officer Sunil Verma' }
        ]
    },
    {
        id: 'ORD-AM-2024-001',
        farmer: 'Vikram Singh',
        phone: '+91 76543 21098',
        officer: 'Vijay Rathore',
        officerId: 'SO103',
        officerDesignation: 'Area Manager',
        officerPhone: '7654321098',
        manager: 'Sanjay Dutt',
        managerId: 'AM202',
        officerDistrict: 'Rajkot',
        officerTahasil: 'Gondal',
        officerVillage: 'Gondal',
        officerAddress: 'Crystal Tower, Near Akshar Chowk, Rajkot, Gujarat',
        district: 'Rajkot',
        village: 'Gondal',
        date: getDate(5),
        deliveryDate: getDate(0),
        items: '2 Items',
        amount: 8200,
        advance: 8200,
        remaining: 0,
        status: 'Delivered',
        statusColor: 'bg-emerald-100 text-emerald-700',
        paymentMethod: 'Cash',
        address: 'Village Gondal, Near Rajkot Highway, Rajkot, Gujarat',
        itemsList: [
            { name: 'Premium Pesticide', sku: 'SKU-P-02', qty: 2, price: 3660, gst: 12, total: 8200 }
        ],
        subtotal: 7320,
        tax: 880,
        discount: 0,
        grandTotal: 8200,
        farmerHandlerDesignation: 'Area Manager',
        lat: '21.9619',
        lng: '70.7923',
        timeline: [
            { date: getDate(5) + ' 09:15 AM', event: 'Order Placed', remark: 'Order registered by Area Manager.' },
            { date: getDate(0) + ' 04:30 PM', event: 'Delivered', remark: 'Order delivered successfully.' }
        ]
    },
    {
        id: 'ORD-SO-2024-002',
        farmer: 'Ramesh Singh',
        phone: '+91 88888 77777',
        officer: 'Sunil Verma',
        officerId: 'SO101',
        officerDesignation: 'Sales Officer',
        officerPhone: '9876543210',
        manager: 'Amit Shah',
        managerId: 'AM201',
        officerDistrict: 'Mehsana',
        officerTahasil: 'Kadi',
        officerVillage: 'Vadu',
        district: 'Mehsana',
        village: 'Vadu',
        date: getDate(3),
        deliveryDate: getDate(2),
        items: '3 Items',
        amount: 12000,
        advance: 4000,
        remaining: 8000,
        status: 'Delivered',
        statusColor: 'bg-emerald-100 text-emerald-700',
        paymentMethod: 'Online',
        address: 'Main Road, Vadu Village, Mehsana',
        itemsList: [
            { name: 'Organic Fertilizer', qty: 3, price: 4000, gst: 5, total: 12000 }
        ],
        farmerHandlerDesignation: 'Sales Officer',
        lat: '23.3512',
        lng: '72.4891',
        timeline: [
            { date: getDate(3) + ' 11:00 AM', event: 'Order Placed', remark: 'Placed by SO' }
        ]
    },
    {
        id: 'ORD-AM-2024-002',
        farmer: 'Suresh Raina',
        phone: '+91 77777 66666',
        officer: 'Vijay Rathore',
        officerId: 'SO103',
        officerDesignation: 'Area Manager',
        officerPhone: '7654321098',
        manager: 'Sanjay Dutt',
        managerId: 'AM202',
        officerDistrict: 'Rajkot',
        officerTahasil: 'Gondal',
        officerVillage: 'Ribda',
        district: 'Rajkot',
        village: 'Ribda',
        date: getDate(1),
        deliveryDate: getDate(-2),
        items: '1 Item',
        amount: 5500,
        advance: 2000,
        remaining: 3500,
        status: 'New Order',
        statusColor: 'bg-amber-100 text-amber-700',
        paymentMethod: 'Cash',
        address: 'Near Railway Station, Ribda, Rajkot',
        itemsList: [
            { name: 'Power Fertilizer', qty: 1, price: 5500, gst: 12, total: 5500 }
        ],
        farmerHandlerDesignation: 'Area Manager',
        lat: '22.1234',
        lng: '70.8123',
        timeline: [
            { date: getDate(1) + ' 10:00 AM', event: 'Order Placed', remark: 'Order registered by Area Manager' }
        ]
    }
];

// Product Data for Create Order
export const MOCK_PRODUCTS_FOR_ORDER = [
    {
        id: 1,
        name: 'Power Fertilizer Plus',
        skus: [
            { id: 101, name: '5kg Pack', price: 1200, gst: 12 },
            { id: 102, name: '10kg Pack', price: 2200, gst: 12 },
            { id: 103, name: '25kg Pack', price: 5000, gst: 12 }
        ]
    },
    {
        id: 2,
        name: 'Growth Booster Pro',
        skus: [
            { id: 201, name: '1L Bottle', price: 850, gst: 18 },
            { id: 202, name: '5L Jar', price: 4000, gst: 18 }
        ]
    },
    {
        id: 3,
        name: 'Organic Compost Mix',
        skus: [
            { id: 301, name: '20kg Bag', price: 1450, gst: 5 }
        ]
    }
];

// Farmer Data for Search
export const MOCK_FARMERS_FOR_ORDER = [
    {
        id: 'F-2024-001',
        name: 'Rajesh Kumar',
        mobile: '9876543210',
        address: '123, Green Avenue, Ahmedabad, Gujarat - 380001'
    },
    {
        id: 'F-2024-002',
        name: 'Mahesh Patel',
        mobile: '9123456789',
        address: 'Village Kadi, Mehsana, Gujarat'
    }
];
