export const MOCK_MANAGERS = [
    { name: 'Vikram Singhania', role: 'Manager', mobile: '9988776655' },
    { name: 'Amit Patel', role: 'Area Manager', mobile: '9876543212' },
];

export const MOCK_EMPLOYEES = [
    {
        id: '101',
        name: 'Vikram Singhania',
        mobile: '9988776655',
        email: 'vikram.s@samraddhi.com',
        designation: 'Manager',
        status: 'Active',
        reportingManager: 'Director',
        territory: 'Corporate Office'
    },
    {
        id: 'AM201',
        name: 'Amit Patel',
        mobile: '9876543212',
        email: 'amit.p@samraddhi.com',
        designation: 'Area Manager',
        status: 'Active',
        reportingManager: 'Vikram Singhania',
        reportingManagerMobile: '9988776655',
        territory: 'Indore, MP',
        salesActual: '₹4.5L',
        salesTarget: '₹5.0L',
        points: 92
    },
    {
        id: 'SO101',
        name: 'Rajesh Kumar',
        mobile: '9876543210',
        email: 'rajesh.k@samraddhi.com',
        designation: 'Sales Officer',
        status: 'Active',
        reportingManager: 'Amit Patel',
        reportingManagerMobile: '9876543212',
        territory: 'Bhopal, MP',
        salesActual: '₹1.2L',
        salesTarget: '₹2.0L',
        points: 85
    },
    {
        id: 'SO102',
        name: 'Sunita Sharma',
        mobile: '8877665544',
        email: 'sunita.s@samraddhi.com',
        designation: 'Sales Officer',
        status: 'Active',
        reportingManager: 'Amit Patel',
        reportingManagerMobile: '9876543212',
        territory: 'Sehore, MP',
        salesActual: '₹95K',
        salesTarget: '₹1.5L',
        points: 78
    },
    {
        id: 'SO103',
        name: 'Vijay Verma',
        mobile: '7766554433',
        email: 'vijay.v@samraddhi.com',
        designation: 'Sales Officer',
        status: 'Active',
        reportingManager: 'Amit Patel',
        territory: 'Vidisha, MP'
    },
    {
        id: 'M001',
        name: 'Rajeev Shukla',
        mobile: '9998887770',
        email: 'rajeev.s@samraddhi.com',
        designation: 'SR. GM',
        status: 'Active',
        reportingManager: 'Director',
        territory: 'Head Office'
    },
    {
        id: 'M002',
        name: 'Amitabh Bachchan',
        mobile: '9998887771',
        email: 'amitabh.b@samraddhi.com',
        designation: 'GM Sir',
        status: 'Active',
        reportingManager: 'Rajeev Shukla',
        territory: 'Head Office'
    },
    {
        id: 'M003',
        name: 'Sanjeev Kumar',
        mobile: '9998887772',
        email: 'sanjeev.k@samraddhi.com',
        designation: 'SR. AGM Sir',
        status: 'Active',
        reportingManager: 'Amitabh Bachchan',
        territory: 'North Zone'
    },
    {
        id: 'M004',
        name: 'Dharmendra Singh',
        mobile: '9998887773',
        email: 'dharmendra.s@samraddhi.com',
        designation: 'AGM Sir',
        status: 'Active',
        reportingManager: 'Sanjeev Kumar',
        territory: 'West Zone'
    },
    {
        id: 'M005',
        name: 'Rishi Kapoor',
        mobile: '9998887774',
        email: 'rishi.k@samraddhi.com',
        designation: 'Sr. RSM',
        status: 'Active',
        reportingManager: 'Dharmendra Singh',
        territory: 'MP State'
    },
    {
        id: 'M006',
        name: 'Anil Kapoor',
        mobile: '9998887775',
        email: 'anil.k@samraddhi.com',
        designation: 'RSM',
        status: 'Active',
        reportingManager: 'Rishi Kapoor',
        territory: 'UP State'
    },
    {
        id: 'M007',
        name: 'Jackie Shroff',
        mobile: '9998887776',
        email: 'jackie.s@samraddhi.com',
        designation: 'SR. SDM',
        status: 'Active',
        reportingManager: 'Anil Kapoor',
        territory: 'Indore Region'
    },
    {
        id: 'M008',
        name: 'Sunny Deol',
        mobile: '9998887777',
        email: 'sunny.d@samraddhi.com',
        designation: 'SDM',
        status: 'Active',
        reportingManager: 'Jackie Shroff',
        territory: 'Bhopal Region'
    },
    {
        id: 'M009',
        name: 'Govinda Ahuja',
        mobile: '9998887778',
        email: 'govinda.a@samraddhi.com',
        designation: 'SR. DDSM',
        status: 'Active',
        reportingManager: 'Sunny Deol',
        territory: 'Gwalior Region'
    },
    {
        id: 'M010',
        name: 'Shahrukh Khan',
        mobile: '9998887779',
        email: 'shahrukh.k@samraddhi.com',
        designation: 'DDSM',
        status: 'Active',
        reportingManager: 'Govinda Ahuja',
        territory: 'Jabalpur Region'
    },
    {
        id: 'M011',
        name: 'Salman Khan',
        mobile: '9998887780',
        email: 'salman.k@samraddhi.com',
        designation: 'SR. DBM',
        status: 'Active',
        reportingManager: 'Shahrukh Khan',
        territory: 'Ujjain Division'
    },
    {
        id: 'M012',
        name: 'Aamir Khan',
        mobile: '9998887781',
        email: 'aamir.k@samraddhi.com',
        designation: 'DBM',
        status: 'Active',
        reportingManager: 'Salman Khan',
        territory: 'Sagar Division'
    },
    {
        id: 'M013',
        name: 'Akshay Kumar',
        mobile: '9998887782',
        email: 'akshay.k@samraddhi.com',
        designation: 'SR. BM',
        status: 'Active',
        reportingManager: 'Aamir Khan',
        territory: 'Rewa Division'
    },
    {
        id: 'M014',
        name: 'Ajay Devgn',
        mobile: '9998887783',
        email: 'ajay.d@samraddhi.com',
        designation: 'BM',
        status: 'Active',
        reportingManager: 'Akshay Kumar',
        territory: 'Chambal Division'
    },
    {
        id: 'M015',
        name: 'Suniel Shetty',
        mobile: '9998887784',
        email: 'suniel.s@samraddhi.com',
        designation: 'SR. ABM',
        status: 'Active',
        reportingManager: 'Ajay Devgn',
        territory: 'Narmadapuram'
    },
    {
        id: 'M016',
        name: 'Saif Ali Khan',
        mobile: '9998887785',
        email: 'saif.k@samraddhi.com',
        designation: 'ABM',
        status: 'Active',
        reportingManager: 'Suniel Shetty',
        territory: 'Shahdol'
    },
    {
        id: 'M017',
        name: 'Hrithik Roshan',
        mobile: '9998887786',
        email: 'hrithik.r@samraddhi.com',
        designation: 'SR. ASM',
        status: 'Active',
        reportingManager: 'Saif Ali Khan',
        territory: 'Morena'
    },
    {
        id: 'M018',
        name: 'Shahid Kapoor',
        mobile: '9998887787',
        email: 'shahid.k@samraddhi.com',
        designation: 'ASM',
        status: 'Active',
        reportingManager: 'Hrithik Roshan',
        territory: 'Bhind'
    }
];

export const RECENT_EMPLOYEES = [
    { id: 'SO101', name: 'Rajesh Kumar', role: 'Sales Officer', mobile: '9876543210', location: 'Bhopal', date: '10 Jan 2023' },
    { id: 'AM201', name: 'Amit Patel', role: 'Area Manager', mobile: '9876543212', location: 'Indore', date: '15 Mar 2022' },
    { id: 'SO102', name: 'Sunita Sharma', role: 'Sales Officer', mobile: '8877665544', location: 'Sehore', date: '12 Jan 2023' },
    { id: 'SO103', name: 'Vijay Verma', role: 'Sales Officer', mobile: '7766554433', location: 'Vidisha', date: '14 Jan 2023' },
];

export const TOP_PERFORMERS = [
    { id: 'AM201', name: 'Amit Patel', role: 'Area Manager', sales: '₹4.5L', visits: 145, rating: 4.9 },
    { id: 'SO101', name: 'Rajesh Kumar', role: 'Sales Officer', sales: '₹1.2L', visits: 85, rating: 4.8 },
    { id: 'SO102', name: 'Sunita Sharma', role: 'Sales Officer', sales: '₹95K', visits: 78, rating: 4.7 },
];

export const ATTENDANCE_SUMMARY = [
    { label: 'Present', count: 42, percentage: 88, color: 'bg-emerald-500' },
    { label: 'On Leave', count: 4, percentage: 8, color: 'bg-amber-500' },
    { label: 'Absent', count: 2, percentage: 4, color: 'bg-rose-500' },
];

export const HIRING_GROWTH_DATA = [
    { month: 'Jun', value: 12 },
    { month: 'Jul', value: 18 },
    { month: 'Aug', value: 15 },
    { month: 'Sep', value: 22 },
    { month: 'Oct', value: 28 },
    { month: 'Nov', value: 24 },
];

export const getTargetHistory = (isSO) => isSO ? [] : [
    { month: 'Dec 2023', target: '₹8L', achieved: '₹7.5L', percentage: '95%' },
    { month: 'Nov 2023', target: '₹7L', achieved: '₹7.2L', percentage: '105%' },
    { month: 'Oct 2023', target: '₹6L', achieved: '₹5.8L', percentage: '92%' },
];

export const getVisitHistory = (isSO) => isSO ? [] : [
    { month: 'Dec 2023', target: '200', achieved: '195', percentage: '97.5%' },
    { month: 'Nov 2023', target: '180', achieved: '185', percentage: '102.7%' },
    { month: 'Oct 2023', target: '180', achieved: '170', percentage: '94.4%' },
];

export const getDemoHistory = (isSO) => isSO ? [] : [
    { month: 'Dec 2023', target: '40', achieved: '38', percentage: '95%' },
    { month: 'Nov 2023', target: '35', achieved: '36', percentage: '102.8%' },
    { month: 'Oct 2023', target: '30', achieved: '28', percentage: '93.3%' },
];

export const ATTENDANCE_DATA = [
    { day: 'Mon', status: 'Present', checkIn: '09:15 AM', checkOut: '06:30 PM' },
    { day: 'Tue', status: 'Present', checkIn: '09:05 AM', checkOut: '07:15 PM' },
    { day: 'Wed', status: 'Present', checkIn: '09:20 AM', checkOut: '06:45 PM' },
    { day: 'Thu', status: 'Present', checkIn: '09:10 AM', checkOut: '06:50 PM' },
    { day: 'Fri', status: 'Present', checkIn: '09:30 AM', checkOut: '07:00 PM' },
];

export const getEmployeeData = (id) => {
    if (id === '101') {
        return {
            id: '101', name: 'Vikram Singhania', role: 'Manager', email: 'vikram.s@samraddhi.com',
            mobile: '9988776655', location: 'Corporate Office', joinDate: '01 Jan 2022',
            reportingManager: 'Director', status: 'Active',
            stats: { todayVisits: 0, monthlyVisits: 0, farmersAdded: 0, salesTarget: '100', salesActual: '95', salesTotal: '₹120L', visitTarget: '0', visitActual: 0, visitTotal: 0, demoTarget: '0', demoActual: 0, demoTotal: 0, totalDemos: 0 }
        };
    }
    if (id === 'AM201') {
        return {
            id: 'AM201', name: 'Amit Patel', role: 'Area Manager', email: 'amit.p@samraddhi.com',
            mobile: '9876543212', location: 'Indore, MP', joinDate: '15 Mar 2022',
            reportingManager: 'Vikram Singhania (Manager)', status: 'Active',
            stats: {
                todayVisits: 8, monthlyVisits: 145, farmersAdded: 24,
                salesTarget: '95', salesActual: '₹4.5L', salesTotal: '₹15L',
                teamSalesTarget: '92', teamSalesActual: '₹1.1Cr', teamSalesTotal: '₹1.5Cr',
                visitTarget: '96', visitActual: 580, visitTotal: 600,
                demoTarget: '87', demoActual: 105, demoTotal: 120,
                totalDemos: 105
            }
        };
    }
    if (id === 'SO101') {
        return {
            id: 'SO101', name: 'Rajesh Kumar', role: 'Sales Officer', email: 'rajesh.k@samraddhi.com',
            mobile: '9876543210', location: 'Bhopal, MP', joinDate: '10 Jan 2023',
            reportingManager: 'Amit Patel (Area Manager)', status: 'Active',
            stats: {
                todayVisits: 4, monthlyVisits: 45, farmersAdded: 8,
                salesTarget: '80', salesActual: '₹1.2L', salesTotal: '₹4L',
                visitTarget: '92', visitActual: 185, visitTotal: 200,
                demoTarget: '80', demoActual: 32, demoTotal: 40,
                totalDemos: 32
            }
        };
    }
    // Generic handler for managers
    if (id.startsWith('M0')) {
        return {
            id: id,
            name: id === 'M001' ? 'Rakesh Sharma' : (id === 'M002' ? 'Suresh Gupta' : 'Anil Verma'),
            role: id === 'M001' ? 'SR. GM' : (id === 'M002' ? 'Zonal Manager' : 'Regional Manager'),
            email: `${id}@samraddhi.com`,
            mobile: '999888777X',
            location: 'Head Office',
            joinDate: '01 Jan 2020',
            reportingManager: 'Director',
            status: 'Active',
            stats: {
                todayVisits: 0, monthlyVisits: 0, farmersAdded: 0,
                salesTarget: '0', salesActual: '0', salesTotal: '0',
                visitTarget: '0', visitActual: 0, visitTotal: 0,
                demoTarget: '0', demoActual: 0, demoTotal: 0,
                totalDemos: 0
            }
        };
    }
    return {
        id: id || 'SO102',
        name: id === 'SO103' ? 'Vijay Verma' : 'Sunita Sharma',
        role: 'Sales Officer',
        email: id === 'SO103' ? 'vijay.v@samraddhi.com' : 'sunita.s@samraddhi.com',
        mobile: id === 'SO103' ? '7766554433' : '8877665544',
        location: id === 'SO103' ? 'Vidisha, MP' : 'Sehore, MP',
        joinDate: '10 Jan 2023',
        reportingManager: 'Amit Patel (Area Manager)',
        status: 'Active',
        stats: {
            todayVisits: 2, monthlyVisits: 38, farmersAdded: 5,
            salesTarget: '63', salesActual: '₹95K', salesTotal: '₹3.5L',
            visitTarget: '80', visitActual: 160, visitTotal: 200,
            demoTarget: '70', demoActual: 28, demoTotal: 40,
            totalDemos: 28
        }
    };
};

export const getMockTeam = (isAM) => isAM ? [
    { id: 'SO101', name: 'Rajesh Kumar', visits: 12, sales: '₹1.2L', status: 'Active' },
    { id: 'SO102', name: 'Sunita Sharma', visits: 15, sales: '₹1.8L', status: 'Active' },
    { id: 'SO103', name: 'Vijay Verma', visits: 8, sales: '₹80K', status: 'Active' },
] : [];

export const MOCK_EMPLOYEE_STOCK = [
    { id: 1, product: 'Super Grow Fertilizer', sku: 'SGF-001', category: 'Fertilizer', quantity: 50, unit: 'Bags', status: 'Available' },
    { id: 2, product: 'Pest Control Pro', sku: 'PCP-102', category: 'Pesticide', quantity: 15, unit: 'Bottles', status: 'Available' },
    { id: 3, product: 'Wheat Seeds Premium', sku: 'WSP-555', category: 'Seeds', quantity: 20, unit: 'Packets', status: 'Available' },
    { id: 4, product: 'Growth Booster', sku: 'GRB-999', category: 'Tonic', quantity: 5, unit: 'Liters', status: 'Damaged' },
    { id: 5, product: 'Bio Pesticide X', sku: 'BPX-101', category: 'Pesticide', quantity: 2, unit: 'Bottles', status: 'Expired' },
];

export const MOCK_STOCK_REQUESTS = [
    { id: 'REQ001', date: '01 Jan 2024', product: 'Urea Gold', quantity: '100 Bags', status: 'Pending' },
    { id: 'REQ002', date: '28 Dec 2023', product: 'Nano Urea', quantity: '50 Bottles', status: 'Approved' },
];

export const MOCK_INWARD_SHIPMENTS = [
    { id: 'SHIP001', date: '02 Jan 2024', product: 'Organic Manure', quantity: '40 Bags', from: 'Central Godown', status: 'In Transit' },
];

export const STOCK_FILTERS = [
    { label: 'Available Stock', value: 'Available', color: 'bg-emerald-500' },
    { label: 'Expired Stock', value: 'Expired', color: 'bg-rose-500' },
    { label: 'Damaged Stock', value: 'Damaged', color: 'bg-orange-500' },
    { label: 'Finish Stock', value: 'Finish', color: 'bg-red-500' },
    { label: 'Stock Prot', value: 'Prot', color: 'bg-indigo-500' },
];

export const MOCK_LEAVE_REQUESTS = [
    {
        id: 'LR001',
        employeeId: 'SO101',
        name: 'Rajesh Kumar',
        role: 'Sales Officer',
        from: '2024-01-10',
        to: '2024-01-12',
        days: 3,
        type: 'Personal',
        reason: 'Family Function in native village',
        status: 'Pending',
        appliedOn: '2024-01-02'
    },
    {
        id: 'LR002',
        employeeId: 'AM201',
        name: 'Amit Patel',
        role: 'Area Manager',
        from: '2024-01-15',
        to: '2024-01-15',
        days: 1,
        type: 'Sick Leave',
        reason: 'Suffering from viral fever',
        status: 'Pending',
        appliedOn: '2024-01-03'
    },
    {
        id: 'LR003',
        employeeId: '101',
        name: 'Vikram Singhania',
        role: 'Manager',
        from: '2024-01-05',
        to: '2024-01-06',
        days: 2,
        type: 'Professional',
        reason: 'Skill development workshop',
        status: 'Approved',
        appliedOn: '2023-12-28'
    },
    {
        id: 'LR004',
        employeeId: 'SO103',
        name: 'Vijay Verma',
        role: 'Sales Officer',
        from: '2023-12-24',
        to: '2023-12-26',
        days: 3,
        type: 'Personal',
        reason: 'Wedding ceremony',
        status: 'Rejected',
        appliedOn: '2023-12-15'
    },
];

export const MOCK_LEAVE_RECORDS_BY_ID = {
    'SO101': [
        { id: 'H1', from: '2023-11-10', to: '2023-11-12', days: 3, status: 'Approved', reason: 'Fever' },
        { id: 'H2', from: '2023-12-01', to: '2023-12-01', days: 1, status: 'Approved', reason: 'Personal work' },
        { id: 'H4', from: '2023-12-20', to: '2023-12-20', days: 1, status: 'Absent', reason: 'No prior information' },
    ],
    'AM201': [
        { id: 'H3', from: '2023-10-15', to: '2023-10-20', days: 6, status: 'Approved', reason: 'Vacation' },
        { id: 'H5', from: '2023-11-05', to: '2023-11-05', days: 1, status: 'Absent', reason: 'Uninformed absence' },
    ],
    '101': [
        { id: 'H6', from: '2023-09-10', to: '2023-09-12', days: 3, status: 'Approved', reason: 'Conference' },
    ]
};

export const INITIAL_LEAVE_HISTORY = [
    { id: 4, from: '2023-12-20', to: '2023-12-20', days: 1, type: 'Absent', reason: 'No prior information', status: 'Absent' },
    { id: 3, from: '2024-01-05', to: '2024-01-06', days: 2, type: 'Personal', reason: 'Urgent work', status: 'Pending' },
];

export const MOCK_EMPLOYEE_ORDERS = Array.from({ length: 20 }, (_, i) => ({
    id: `ORD-2023-${(i + 1).toString().padStart(3, '0')}`,
    date: `2024-01-${(20 - i).toString().padStart(2, '0')}`,
    deliveryDate: i % 4 === 1 ? `2024-01-${(22 - i).toString().padStart(2, '0')}` : '-',
    farmer: i % 2 === 0 ? 'Ram Singh' : 'Mahesh Kumar',
    mobile: i % 2 === 0 ? '9876543210' : '8877665544',
    location: i % 2 === 0 ? 'Village Palia' : 'Village Sehore',
    product: i % 2 === 0 ? 'Super Grow' : 'Pest Control',
    qty: i % 2 === 0 ? '10 Bags' : '5 Bottles',
    amount: i % 2 === 0 ? 12450 : 2500,
    advance: i % 2 === 0 ? 5000 : 1000,
    remaining: i % 2 === 0 ? 7450 : 1500,
    status: ['Pending', 'Delivered', 'Cancelled', 'In Transit'][i % 4],
    // Detailed fields for Modal
    isUrgent: i % 5 === 0,
    statusColor: ['bg-amber-100 text-amber-700', 'bg-emerald-100 text-emerald-700', 'bg-rose-100 text-rose-700', 'bg-blue-100 text-blue-700'][i % 4],
    itemsList: [
        { name: i % 2 === 0 ? 'Super Grow' : 'Pest Control', sku: 'SKU-001', qty: i % 2 === 0 ? 10 : 5, price: i % 2 === 0 ? 1000 : 400, gst: 18, total: i % 2 === 0 ? 11800 : 2360 }
    ],
    timeline: [
        { date: `2024-01-${(20 - i).toString().padStart(2, '0')}`, event: 'Order Placed', remark: 'Order created by Sales Officer' }
    ],
    address: i % 2 === 0 ? 'Village Palia, District Indore, MP' : 'Village Sehore, District Bhopal, MP',
    phone: i % 2 === 0 ? '9876543210' : '8877665544',
    officer: 'Amit Kumar',
    officerDesignation: 'Sales Officer',
    subtotal: i % 2 === 0 ? 10000 : 2000,
    tax: i % 2 === 0 ? 1800 : 360,
    discount: i % 2 === 0 ? 500 : 0,
    grandTotal: i % 2 === 0 ? 12450 : 2500,
    paymentMethod: 'Cash'
}));

export const MOCK_EMPLOYEE_VISITS = Array.from({ length: 15 }, (_, i) => ({
    id: `VIS-${(i + 1).toString().padStart(3, '0')}`,
    date: `2024-01-${(15 - i).toString().padStart(2, '0')}`,
    visitBy: 'Rajesh Kumar',
    officerId: 'SO101',
    manager: 'Amit Patel (Area Manager)',
    tehsil: i % 2 === 0 ? 'Indore' : 'Sanwer',
    village: i % 2 === 0 ? 'Village Palia' : 'Village Sehore',
    location: { lat: 22.7196, lng: 75.8577 },
    startTime: '10:30 AM',
    endTime: '02:15 PM',
    farmersMet: i % 2 === 0 ? 3 : 5,
    farmer: i % 2 === 0 ? 'Ram Singh' : 'Mahesh Kumar', // Keeping for backward compatibility if needed
    purpose: i % 2 === 0 ? 'Regular Checkup' : 'Demo Followup',
    status: 'Completed',
    duration: i % 2 === 0 ? '45 mins' : '30 mins'
}));

export const MOCK_EMPLOYEE_DEMOS = Array.from({ length: 12 }, (_, i) => ({
    id: `DEMO-${(i + 1).toString().padStart(3, '0')}`,
    date: `2024-01-${(12 - i).toString().padStart(2, '0')}`,
    visitBy: 'Rajesh Kumar',
    officerId: 'SO101',
    manager: 'Amit Patel',
    tehsil: i % 2 === 0 ? 'Indore' : 'Sanwer',
    village: i % 2 === 0 ? 'Village Palia' : 'Village Sehore',
    location: { lat: 22.7196, lng: 75.8577 },
    startTime: '11:00 AM',
    endTime: '01:30 PM',
    farmersMet: i % 2 === 0 ? 12 : 8,
    productCount: i % 2 === 0 ? 2 : 1,
    cropCount: i % 2 === 0 ? 1 : 2,
    farmer: i % 2 === 0 ? 'Ram Singh' : 'Suresh Patel',
    crop: i % 2 === 0 ? 'Wheat' : 'Rice',
    product: i % 2 === 0 ? 'Super Grow' : 'Pest Control',
    status: i % 2 === 0 ? 'Completed' : 'Follow Up',
    outcome: i % 2 === 0 ? 'Positive' : 'Neutral'
}));

export const MOCK_EMPLOYEE_PAYMENTS = Array.from({ length: 15 }, (_, i) => ({
    id: `PAY-${(i + 1).toString().padStart(3, '0')}`,
    date: `2024-01-${(15 - i).toString().padStart(2, '0')}`,
    farmer: i % 2 === 0 ? 'Ram Singh' : 'Suresh Patel',
    amount: i % 2 === 0 ? 12450 : 8000,
    paid: i % 2 === 0 ? 5000 : 8000,
    balance: i % 2 === 0 ? 7450 : 0,
    method: i % 2 === 0 ? 'Cash' : 'UPI'
}));

export const MOCK_EMPLOYEE_COMPLAINTS = Array.from({ length: 12 }, (_, i) => ({
    id: `COMP-${(i + 1).toString().padStart(3, '0')}`,
    date: `2024-01-${(12 - i).toString().padStart(2, '0')}`,
    creator: 'Rajesh Kumar',
    category: i % 2 === 0 ? 'Farmer' : 'Product',
    type: i % 2 === 0 ? 'Product Quality' : 'Delivery Issue',
    priority: ['High', 'Medium', 'Low'][i % 3],
    handler: 'Amit Patel (Area Manager)',
    lat: 22.7196,
    lng: 75.8577,
    farmer: i % 2 === 0 ? 'Dinesh Yadav' : 'Ramesh Verma',
    subject: i % 2 === 0 ? 'Late Delivery' : 'Wrong Product',
    status: i % 2 === 0 ? 'Pending' : 'Resolved',
    description: i % 2 === 0 ? 'Order delayed by 3 days' : 'Received different variation'
}));

export const MOCK_EMPLOYEE_CHALLANS = Array.from({ length: 15 }, (_, i) => ({
    id: `CHL-${(i + 1).toString().padStart(3, '0')}`,
    date: `2024-01-${(15 - i).toString().padStart(2, '0')}`,
    farmer: i % 2 === 0 ? 'Ram Singh' : 'Mahesh Kumar',
    orderId: `ORD-2023-${(i + 1).toString().padStart(3, '0')}`,
    items: i % 2 === 0 ? 'Super Grow (10 Bags)' : 'Pest Control (5 Bottles)',
    status: ['Delivered', 'In Transit', 'Pending'][i % 3],
    vehicle: i % 3 === 2 ? 'Pending Assignment' : `MP-04-AB-${1000 + i}`
}));


