export const MOCK_MANAGERS = [
    { id: 'emp3', name: 'Amit Patel', role: 'Godown Manager', mobile: '9876543212' },
    { id: 'emp4', name: 'Vijay Verma', role: 'Senior Godown Manager', mobile: '9876543213' },
    { id: 'emp5', name: 'Sunil Singh', role: 'Godown Manager', mobile: '9876543214' },
];

export const MOCK_AREA_MANAGERS = [
    { id: 'am1', name: 'Rajesh Kumar (North Zone)', role: 'Area Manager' },
    { id: 'am2', name: 'Suresh Singh (South Zone)', role: 'Area Manager' },
    { id: 'am3', name: 'Amit Verma (East Zone)', role: 'Area Manager' },
];

export const INITIAL_INVENTORY = [
    {
        id: 1,
        product: 'Super Grow Fertilizer',
        sku: 'SGF-001',
        category: 'Fertilizer',
        quantity: 500,
        unit: 'Bags',
        status: 'Available',
        expiryDate: '2026-12',
        batches: [
            { batchNumber: 'BATCH-A1', quantity: 200 },
            { batchNumber: 'BATCH-A2', quantity: 300 }
        ]
    },
    {
        id: 2,
        product: 'Pest Control Pro',
        sku: 'PCP-102',
        category: 'Pesticide',
        quantity: 200,
        unit: 'Bottles',
        status: 'Low Stock',
        expiryDate: '2025-06',
        batches: [
            { batchNumber: 'BATCH-B1', quantity: 200 }
        ]
    },
    {
        id: 3,
        product: 'Wheat Seeds Premium',
        sku: 'WSP-555',
        category: 'Seeds',
        quantity: 450,
        unit: 'Packets',
        status: 'Available',
        expiryDate: '2026-01',
        batches: [
            { batchNumber: 'BATCH-C1', quantity: 150 },
            { batchNumber: 'BATCH-C2', quantity: 150 },
            { batchNumber: 'BATCH-C3', quantity: 150 }
        ]
    },
    {
        id: 4,
        product: 'Organic Manure',
        sku: 'ORM-222',
        category: 'Fertilizer',
        quantity: 0,
        unit: 'Bags',
        status: 'Out of Stock',
        expiryDate: '2025-12',
        batches: []
    },
    {
        id: 5,
        product: 'Growth Booster',
        sku: 'GRB-999',
        category: 'Tonic',
        quantity: 100,
        unit: 'Liters',
        status: 'Available',
        expiryDate: '2024-01',
        batches: [{ batchNumber: 'BATCH-D1', quantity: 100 }]
    },
    { id: 6, product: 'Bio Pesticide X', sku: 'BPX-101', category: 'Pesticide', quantity: 50, unit: 'Bottles', status: 'Expired', expiryDate: '2023-11', batches: [{ batchNumber: 'BATCH-E1', quantity: 50 }] },
    { id: 7, product: 'Urea Gold', sku: 'URG-555', category: 'Fertilizer', quantity: 25, unit: 'Bags', status: 'Damaged', expiryDate: '2025-08', batches: [{ batchNumber: 'BATCH-F1', quantity: 25 }] },
    { id: 8, product: 'Hybrid Corn Seeds', sku: 'HCS-202', category: 'Seeds', quantity: 10, unit: 'Packets', status: 'Lost', expiryDate: '2025-05', batches: [{ batchNumber: 'BATCH-G1', quantity: 10 }] },
    { id: 11, product: 'Soybean Seeds', sku: 'SBS-303', category: 'Seeds', quantity: 5, unit: 'Packets', status: 'Loss', expiryDate: '2025-09', batches: [{ batchNumber: 'BATCH-H1', quantity: 5 }] },
    { id: 9, product: 'New Fungicide A', sku: 'NF-001', category: 'Fungicide', quantity: 0, unit: 'Packets', status: 'Out of Stock', expiryDate: '', batches: [] },
    { id: 10, product: 'Nano Urea', sku: 'NU-101', category: 'Fertilizer', quantity: 0, unit: 'Bottles', status: 'Out of Stock', expiryDate: '', batches: [] },
    { id: 12, product: 'Premium Rice Seeds', sku: 'PRS-404', category: 'Seeds', quantity: 150, unit: 'Packets', status: 'Order', expiryDate: '2026-03', batches: [{ batchNumber: 'BATCH-I1', quantity: 150 }] },
    { id: 13, product: 'Organic Pesticide Plus', sku: 'OPP-505', category: 'Pesticide', quantity: 80, unit: 'Bottles', status: 'Order', expiryDate: '2026-02', batches: [{ batchNumber: 'BATCH-J1', quantity: 80 }] },
];

export const MOCK_INWARD_REQUESTS = [
    { id: 'REQ-101', date: '01 Jan 2024', from: 'Amit Patel (AM)', product: 'Super Grow Fertilizer', quantity: '100 Bags', status: 'Pending' },
    { id: 'REQ-102', date: '31 Dec 2023', from: 'Sunil Singh (SO)', product: 'Pest Control Pro', quantity: '50 Bottles', status: 'Pending' },
];

export const MOCK_OUTWARD_SHIPMENTS = [
    { id: 'SHIP-901', date: '02 Jan 2024', to: 'Vijay Verma (AM)', product: 'Organic Manure', quantity: '40 Bags', status: 'In Transit' },
];

export const STOCK_FILTERS = [
    { label: 'Available Stock', value: 'Available', color: 'bg-emerald-500' },
    { label: 'Expired Stock', value: 'Expired', color: 'bg-rose-500' },
    { label: 'Damaged Stock', value: 'Damaged', color: 'bg-orange-500' },
    { label: 'Loss Stock', value: 'Loss', color: 'bg-purple-500' },
    { label: 'Finish Stock', value: 'Out of Stock', color: 'bg-red-500' },
    { label: 'Order Stock', value: 'Order', color: 'bg-cyan-500' },
    { label: 'Stock Prot', value: 'Prot', color: 'bg-indigo-500' },
];

export const getGodownData = (id) => ({
    id: id,
    name: 'Central Warehouse A',
    address: 'Plot No. 45, Industrial Area, Indore, Madhya Pradesh, 452001',
    manager: {
        name: 'Rajesh Kumar',
        role: 'Godown Manager',
        contact: '9876543210',
        email: 'rajesh.k@samraddhi.com',
        assignedDate: '12 Jan 2023'
    },
    stats: {
        totalItems: 1250,
        stockValue: '₹45.2L',
        capacityUsed: '75%',
        lowStockItems: 12
    },
    type: 'Main'
});

export const applyAutoExpiry = (inventory) => {
    const currentDate = new Date();
    const currentYearMonth = currentDate.toISOString().slice(0, 7); // YYYY-MM

    return inventory.map(item => {
        if (item.status === 'Available' || item.status === 'Low Stock') {
            if (item.expiryDate && item.expiryDate < currentYearMonth) {
                return { ...item, status: 'Expired' };
            }
        }
        return item;
    });
};

export const getInitialHistory = (passedProduct) => {
    return Array(45).fill(null).map((_, i) => {
        const isExpiredView = passedProduct.status === 'Expired';
        const type = isExpiredView
            ? 'Expired'
            : i % 3 === 0 ? 'Inward' : (i % 3 === 1 ? 'Outward' : 'Adjustment');

        return {
            id: i + 1,
            date: new Date(Date.now() - i * 86400000).toLocaleDateString('en-IN', {
                day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
            }),
            type: type,
            batchNumber: isExpiredView ? 'BATCH2023' : `BATCH${1000 + i}`,
            mfgPrice: 500 + (i * 10),
            expiryDate: new Date(Date.now() + (180 + i * 10) * 86400000).toISOString().slice(0, 7),
            quantity: isExpiredView ? 50 : (i % 3 === 0 ? (i + 1) * 10 : (i + 1) * 5),
            balance: 100 // Mock balance
        };
    });
};
