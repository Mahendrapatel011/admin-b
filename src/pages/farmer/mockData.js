export const MOCK_FARMERS = {
    'FMR-001': {
        id: 'FMR-001',
        name: 'Rajesh Kumar',
        fatherName: 'Ramprasad Kumar',
        gender: 'Male',
        type: 'Platinum',
        mobile: '9876543210',
        whatsapp: '9876543210',
        email: 'rajesh.kumar@email.com',
        joined: '15 Oct 2024',
        status: 'Active',
        avatar: 'RK',
        location: {
            village: 'Ranip',
            tehsil: 'Ahmedabad',
            district: 'Ahmedabad',
            state: 'Gujarat',
            pincode: '382480',
            address: '14, Green Valley Society, Opp. Ranip Garden'
        },
        stats: {
            land: '12 Acres',
            crops: ['Wheat', 'Cotton'],
            orders: 12,
            lifetimeValue: '₹84,500',
            pendingAmount: '₹14,200',
            visitsAttended: 18,
            demosAttended: 5,
            pendingOrders: 1,
            completedOrders: 11
        },
        addedBy: {
            salesOfficer: { name: 'Amit Shah', id: 'SO-1024', mobile: '9988776655' },
            areaManager: { name: 'Vikram Sarabhai', id: 'AM-102', mobile: '8877665544' }
        },
        transferredTo: {
            isTransferred: false,
            transferDate: null,
            salesOfficer: { name: '...', id: '...', mobile: '...' },
            areaManager: { name: '...', id: '...', mobile: '...' }
        },
        landType: 'Irrigated',
        totalLand: '12'
    }
};

export const INITIAL_FARMER_STATE = {
    name: 'Loading...',
    type: 'Regular',
    id: `FRM-....`,
    mobile: '',
    email: '',
    joined: '',
    status: 'Active',
    avatar: '?',
    location: {
        village: '',
        tehsil: '',
        district: '',
        state: '',
        pincode: '',
        address: ''
    },
    stats: {
        land: '0 Acres',
        crops: [],
        orders: 0,
        lifetimeValue: '₹0',
        pendingAmount: '₹0',
        visitsAttended: 0,
        demosAttended: 0,
        pendingOrders: 0,
        completedOrders: 0
    },
    addedBy: {
        salesOfficer: { name: '...', id: '...', mobile: '...' },
        areaManager: { name: '...', id: '...', mobile: '...' }
    },
    transferredTo: {
        isTransferred: false,
        transferDate: null,
        salesOfficer: { name: '...', id: '...', mobile: '...' },
        areaManager: { name: '...', id: '...', mobile: '...' }
    },
    fatherName: '',
    gender: 'Male',
    whatsapp: '',
    landType: 'Irrigated',
    totalLand: '0'
};

export const MOCK_ORDERS = Array.from({ length: 25 }, (_, i) => ({
    id: `ORD-2024-${100 + i}`,
    product: i % 2 === 0 ? 'Power Fertilizer Plus' : 'Crop Shield Extra',
    qty: i % 2 === 0 ? '10 Bags' : '5 Liters',
    date: `2025-12-${(25 - i).toString().padStart(2, '0')}`,
    amount: i % 2 === 0 ? 12500 : 4500,
    status: ['Delivered', 'In Transit', 'Pending', 'Cancelled'][i % 4],
    deliveryDate: i % 4 === 0 ? `2025-12-${(28 - i).toString().padStart(2, '0')}` : null
}));

export const MOCK_VISIT_HISTORY = Array.from({ length: 15 }, (_, i) => ({
    id: `VST-${1000 + i}`,
    officer: 'Amit Shah',
    date: `2025-12-${(20 - i).toString().padStart(2, '0')}`,
    duration: i % 2 === 0 ? '45 mins' : '30 mins',
    location: i % 2 === 0 ? 'At Farm' : 'At Home',
    purpose: i % 2 === 0 ? 'Regular Checkup' : 'Product Demo'
}));

export const MOCK_DEMO_HISTORY = Array.from({ length: 12 }, (_, i) => ({
    id: `DEMO-${100 + i}`,
    product: i % 2 === 0 ? 'Bio-Pesticide X' : 'Smart Seed Y',
    crop: i % 2 === 0 ? 'Wheat' : 'Cotton',
    date: `2025-11-${(25 - i).toString().padStart(2, '0')}`,
    officer: 'Amit Shah',
    farmer: 'Rajesh Kumar'
}));

export const MOCK_CROP_DETAILS = [
    { id: 'CRP-001', name: 'Wheat', variety: 'Sharbati', area: '8 Acres', sowingDate: '2025-11-15', status: 'Growing', stage: 'Vegetative' },
    { id: 'CRP-002', name: 'Cotton', variety: 'BT Cotton', area: '4 Acres', sowingDate: '2025-06-10', status: 'Harvesting', stage: 'Final Picking' }
];

export const MOCK_PENDING_HISTORY = Array.from({ length: 15 }, (_, i) => ({
    id: `ORD-2024-${100 + i}`,
    date: `2025-12-${(29 - i).toString().padStart(2, '0')}`,
    total: i % 2 === 0 ? 4500 : 12500,
    paid: i % 3 === 0 ? 0 : 2000,
    balance: i % 3 === 0 ? (i % 2 === 0 ? 4500 : 12500) : (i % 2 === 0 ? 2500 : 10500)
}));

export const MONTHLY_PURCHASE = [
    { month: 'Jan', amount: 0 }, { month: 'Feb', amount: 0 }, { month: 'Mar', amount: 0 },
    { month: 'Apr', amount: 0 }, { month: 'May', amount: 0 }, { month: 'Jun', amount: 0 },
    { month: 'Jul', amount: 0 }, { month: 'Aug', amount: 0 }, { month: 'Sep', amount: 0 },
    { month: 'Oct', amount: 0 }, { month: 'Nov', amount: 0 }, { month: 'Dec', amount: 0 },
];

export const MONTHLY_ORDERS = [
    { month: 'Jan', total: 0, delivered: 0, pending: 0 },
    { month: 'Feb', total: 0, delivered: 0, pending: 0 },
    { month: 'Mar', total: 0, delivered: 0, pending: 0 },
    { month: 'Apr', total: 0, delivered: 0, pending: 0 },
    { month: 'May', total: 0, delivered: 0, pending: 0 },
    { month: 'Jun', total: 0, delivered: 0, pending: 0 },
    { month: 'Jul', total: 0, delivered: 0, pending: 0 },
    { month: 'Aug', total: 0, delivered: 0, pending: 0 },
    { month: 'Sep', total: 0, delivered: 0, pending: 0 },
    { month: 'Oct', total: 0, delivered: 0, pending: 0 },
    { month: 'Nov', total: 0, delivered: 0, pending: 0 },
    { month: 'Dec', total: 0, delivered: 0, pending: 0 },
];

export const MOCK_TRAINING_STATS = {
    visits: [],
    demos: []
};

export const MOCK_FARMERS_LIST = [
    { id: 'FAR00001', name: 'Rajesh Kumar', mobile: '9876543210', village: 'Ranip', tehsil: 'Ahmedabad', land: '12 Acres', status: 'Active', registeredBy: 'Self', registeredByType: 'self', type: 'Platinum' },
    { id: 'FAR00002', name: 'Suresh Patel', mobile: '9426012345', village: 'Gondal', tehsil: 'Rajkot', land: '25 Acres', status: 'Active', registeredBy: 'Amit Shah (SO)', registeredByType: 'officer', type: 'Gold' },
    { id: 'FAR00003', name: 'Mahesh Chavda', mobile: '9904411223', village: 'Sihor', tehsil: 'Bhavnagar', land: '8 Acres', status: 'Active', registeredBy: 'Nitin Gadkari (AM)', registeredByType: 'officer', type: 'Regular' },
    { id: 'FAR00004', name: 'Dinesh Mewada', mobile: '9725588990', village: 'Unjha', tehsil: 'Mehsana', land: '15 Acres', status: 'Inactive', registeredBy: 'Self', registeredByType: 'self', type: 'Silver' },
    { id: 'FAR00005', name: 'Vijay Rupani', mobile: '9824455667', village: 'Jasdan', tehsil: 'Rajkot', land: '30 Acres', status: 'Active', registeredBy: 'Rajesh Khanna (SO)', registeredByType: 'officer', type: 'Gold' },
    { id: 'FAR00006', name: 'Anil Ambani', mobile: '9099011223', village: 'Chorwad', tehsil: 'Junagadh', land: '100 Acres', status: 'Active', registeredBy: 'Self', registeredByType: 'self', type: 'Platinum' },
    { id: 'FAR00007', name: 'Ratan Tata', mobile: '9123456789', village: 'Navsari', tehsil: 'Navsari', land: '50 Acres', status: 'Active', registeredBy: 'Vikram Sarabhai (AM)', registeredByType: 'officer', type: 'Platinum' },
    { id: 'FAR00008', name: 'Gautam Adani', mobile: '9898012345', village: 'Mundra', tehsil: 'Kutch', land: '200 Acres', status: 'Active', registeredBy: 'Amit Shah (SO)', registeredByType: 'officer', type: 'Platinum' },
    { id: 'FAR00009', name: 'Bhakti Patel', mobile: '9677880011', village: 'Anand', tehsil: 'Anand', land: '5 Acres', status: 'Active', registeredBy: 'Self', registeredByType: 'self', type: 'Regular' },
    { id: 'FAR00010', name: 'Harsha Mehta', mobile: '9321122334', village: 'Surat', tehsil: 'Surat', land: '18 Acres', status: 'Active', registeredBy: 'Nitin Gadkari (AM)', registeredByType: 'officer', type: 'Gold' }
];

export const TYPE_DISTRIBUTION = [
    { label: 'Regular', count: 850, percentage: 65, color: 'bg-slate-400' },
    { label: 'Silver', count: 250, percentage: 20, color: 'bg-emerald-400' },
    { label: 'Gold', count: 120, percentage: 10, color: 'bg-amber-400' },
    { label: 'Platinum', count: 64, percentage: 5, color: 'bg-primary' },
];

export const MONTHLY_GROWTH = [
    { month: 'Jan', value: 45 }, { month: 'Feb', value: 52 }, { month: 'Mar', value: 68 },
    { month: 'Apr', value: 85 }, { month: 'May', value: 72 }, { month: 'Jun', value: 94 },
    { month: 'Jul', value: 110 }, { month: 'Aug', value: 125 }, { month: 'Sep', value: 105 },
    { month: 'Oct', value: 140 }, { month: 'Nov', value: 132 }, { month: 'Dec', value: 158 },
];

export const VISITS_SUMMARY = [
    { month: 'December', total: 145, completed: 132, pending: 13, growth: '+12%' },
    { month: 'November', total: 128, completed: 115, pending: 13, growth: '+8%' },
    { month: 'October', total: 115, completed: 102, pending: 13, growth: '+15%' },
    { month: 'September', total: 98, completed: 85, pending: 13, growth: '+5%' }
];

export const DEMOS_SUMMARY = [
    { month: 'December', total: 42, completed: 38, pending: 4, growth: '+20%' },
    { month: 'November', total: 35, completed: 30, pending: 5, growth: '+10%' },
    { month: 'October', total: 32, completed: 28, pending: 4, growth: '+15%' },
    { month: 'September', total: 25, completed: 22, pending: 3, growth: '+8%' }
];

export const MOCK_COMPLAINTS = Array.from({ length: 12 }, (_, i) => ({
    id: `CMP-2025-${(i + 1).toString().padStart(3, '0')}`,
    subject: i % 2 === 0 ? 'Seed Quality Issue' : 'Late Delivery',
    status: i % 3 === 0 ? 'Resolved' : 'Pending',
    date: `2025-12-${(28 - i).toString().padStart(2, '0')}`,
    priority: i % 2 === 0 ? 'High' : 'Medium',
    description: i % 2 === 0 ? 'Germination rate is very low.' : 'Fertilizer delivery was delayed.',
    farmer: 'Rajesh Kumar'
}));

export const getFarmerData = (id) => MOCK_FARMERS[id] || { ...INITIAL_FARMER_STATE, id: `FRM-${id}` };

