// Mock Data for Employee Possession Stock

export const MOCK_EMPLOYEE_STOCK = [
    { id: 1, product: 'Super Grow Fertilizer', sku: 'SGF-001', category: 'Fertilizer', quantity: 50, unit: 'Bags', status: 'Available' },
    { id: 2, product: 'Pest Control Pro', sku: 'PCP-102', category: 'Pesticide', quantity: 15, unit: 'Bottles', status: 'Available' },
    { id: 3, product: 'Wheat Seeds Premium', sku: 'WSP-555', category: 'Seeds', quantity: 20, unit: 'Packets', status: 'Available' },
    { id: 4, product: 'Growth Booster', sku: 'GRB-999', category: 'Tonic', quantity: 5, unit: 'Liters', status: 'Damaged' },
    { id: 5, product: 'Bio Pesticide X', sku: 'BPX-101', category: 'Pesticide', quantity: 2, unit: 'Bottles', status: 'Expired' },
    { id: 6, product: 'Nitrate Special', sku: 'NS-202', category: 'Fertilizer', quantity: 0, unit: 'Bags', status: 'Available' },
];

export const MOCK_STOCK_REQUESTS = [
    { id: 'REQ001', date: '01 Jan 2024', product: 'Urea Gold', quantity: '100 Bags', status: 'Pending' },
    { id: 'REQ002', date: '28 Dec 2023', product: 'Nano Urea', quantity: '50 Bottles', status: 'Approved' },
    { id: 'REQ003', date: '02 Jan 2024', product: 'Potash XL', quantity: '25 Bags', status: 'Rejected' },
];

export const MOCK_INWARD_SHIPMENTS = [
    { id: 'SHIP001', date: '02 Jan 2024', product: 'Organic Manure', quantity: '40 Bags', from: 'Central Godown', status: 'In Transit' },
    { id: 'SHIP002', date: '03 Jan 2024', product: 'Soil Health Kit', quantity: '10 Sets', from: 'Regional Godown', status: 'Direct' },
];

export const STOCK_FILTERS = [
    { label: 'Available Stock', value: 'Available', color: 'bg-emerald-500' },
    { label: 'Expired Stock', value: 'Expired', color: 'bg-rose-500' },
    { label: 'Damaged Stock', value: 'Damaged', color: 'bg-orange-500' },
    { label: 'Finish Stock', value: 'Finish', color: 'bg-red-500' },
    { label: 'Stock Prot', value: 'Prot', color: 'bg-indigo-500' },
];
