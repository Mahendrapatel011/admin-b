// Work Module Mock Data

export const MOCK_FARMERS = [
    { id: 1, name: 'Ramesh Singh', mobile: '9876543210', cityVillage: 'Jaipur', district: 'Jaipur', state: 'Rajasthan' },
    { id: 2, name: 'Suresh Kumar', mobile: '9123456789', cityVillage: 'Dausa', district: 'Dausa', state: 'Rajasthan' },
    { id: 3, name: 'Mahesh Sharma', mobile: '8888888888', cityVillage: 'Alwar', district: 'Alwar', state: 'Rajasthan' },
    { id: 4, name: 'Dilip Birla', mobile: '7777777777', cityVillage: 'Bhilwara', district: 'Bhilwara', state: 'Rajasthan' }
];

export const MOCK_PRODUCTS = [
    { id: 1, name: 'Super Urea', category: 'Fertilizer' },
    { id: 2, name: 'Fast Kill', category: 'Pesticide' },
    { id: 3, name: 'Hybrid Wheat', category: 'Seed' },
    { id: 4, name: 'Eco Spray', category: 'Growth Promoter' }
];

export const MOCK_CROPS = [
    { id: 1, name: 'Wheat', cropDays: 120 },
    { id: 2, name: 'Rice', cropDays: 150 },
    { id: 3, name: 'Cotton', cropDays: 180 },
    { id: 4, name: 'Soybean', cropDays: 100 }
];

export const MOCK_LOCATION = {
    lat: '26.9124',
    lng: '75.7873',
    address: 'Jaipur, Rajasthan'
};

export const formatDuration = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h > 0 ? h + 'h ' : ''}${m}m ${s}s`;
};

// Consolidated Mock Data for Visits & Demos (with Location)
export const MOCK_VISITS = [
    { id: 'VST001', officer: 'Rajesh Kumar', officerId: 'SO101', farmersMet: 12, manager: 'Amit Patel (AM)', farmer: 'Ram Singh', type: 'Field Visit', date: '2024-01-02', status: 'Completed', tehsil: 'Indore', visitBy: 'Rajesh Kumar', location: { lat: 22.7196, lng: 75.8577 }, startTime: '10:00 AM', endTime: '10:45 AM', notes: 'Met with 12 farmers to discuss new fertilizer products. Very positive response, especially for organic options. Farmers requested demo sessions next week.' },
    { id: 'VST002', officer: 'Sunita Sharma', officerId: 'SO102', farmersMet: 8, manager: 'Amit Patel (AM)', farmer: 'Sita Devi', type: 'Demo Visit', date: '2024-01-03', status: 'Pending', tehsil: 'Ujjain', visitBy: 'Sunita Sharma', location: { lat: 23.1765, lng: 75.7819 }, startTime: '11:30 AM', endTime: '12:15 PM', notes: 'Scheduled visit to demonstrate pest control products. Weather conditions favorable for demo.' },
    { id: 'VST003', officer: 'Rajesh Kumar', officerId: 'SO101', farmersMet: 15, manager: 'Amit Patel (AM)', farmer: 'Karan Singh', type: 'Follow Up', date: '2024-01-04', status: 'In Progress', tehsil: 'Dewas', visitBy: 'Rajesh Kumar', location: { lat: 22.9676, lng: 76.0534 }, startTime: '02:15 PM', endTime: '03:00 PM', notes: 'Follow-up visit for wheat seed orders. Discussed payment plans and delivery schedules. Need to arrange godown visit.' },
    { id: 'VST004', officer: 'Amit Patel', officerId: 'AM201', farmersMet: 5, manager: 'Suresh Verma (ZM)', farmer: 'Vikram Singh', type: 'Field Visit', date: '2024-01-01', status: 'Completed', tehsil: 'Indore', visitBy: 'Amit Patel', location: { lat: 22.7533, lng: 75.8937 }, startTime: '09:45 AM', endTime: '10:30 AM' },
    { id: 'VST005', officer: 'Vijay Verma', officerId: 'SO103', farmersMet: 20, manager: 'Amit Patel (AM)', farmer: 'Mohan Lal', type: 'Dealer Visit', date: '2024-01-05', status: 'Pending', tehsil: 'Ratlam', visitBy: 'Vijay Verma', location: { lat: 23.3315, lng: 75.0367 }, startTime: '04:00 PM', endTime: '04:45 PM' },
    { id: 'VST006', officer: 'Rajesh Kumar', officerId: 'SO101', farmersMet: 10, manager: 'Amit Patel (AM)', farmer: 'Rakesh Patel', type: 'Field Visit', date: '2024-01-02', status: 'Completed', tehsil: 'Indore', visitBy: 'Rajesh Kumar', location: { lat: 22.7244, lng: 75.8755 }, startTime: '11:00 AM', endTime: '11:45 AM', notes: 'Productive meeting with local farming community. Addressed concerns about pricing. Collected contact info for next season planning.' },
    { id: 'VST007', officer: 'Rajesh Kumar', officerId: 'SO101', farmersMet: 7, manager: 'Amit Patel (AM)', farmer: 'Mukesh Jat', type: 'Field Visit', date: '2024-01-02', status: 'Completed', tehsil: 'Indore', visitBy: 'Rajesh Kumar', location: { lat: 22.7355, lng: 75.8822 }, startTime: '12:30 PM', endTime: '01:15 PM', notes: 'Field inspection completed. Soil health looking good. Recommended micro-nutrient supplements for better yield.' }
];

export const MOCK_DEMOS = [
    { id: 'DEM001', officer: 'Rajesh Kumar', officerId: 'SO101', farmer: 'Ram Singh', type: 'Product Demo', date: '2024-01-02', status: 'Completed', tehsil: 'Indore', visitBy: 'Rajesh Kumar', product: 'Super Grow', result: 'Success', crop: 'Wheat', location: { lat: 22.7196, lng: 75.8577 }, startTime: '10:30 AM', endTime: '11:15 AM', manager: 'Amit Patel (AM)', farmersMet: 15, productCount: 2, cropCount: 1, notes: 'Excellent demo session! Demonstrated Super Grow on wheat crop. Farmers were impressed with growth results. 15 farmers showed interest in bulk purchase. Follow-up scheduled for next week.' },
    { id: 'DEM002', officer: 'Sunita Sharma', officerId: 'SO102', farmer: 'Sita Devi', type: 'Field Trial', date: '2024-01-03', status: 'Pending', tehsil: 'Ujjain', visitBy: 'Sunita Sharma', product: 'Pesticide X', result: 'Pending', crop: 'Soybean', location: { lat: 23.1765, lng: 75.7819 }, startTime: '01:00 PM', manager: 'Amit Patel (AM)', farmersMet: 10, productCount: 1, cropCount: 1, notes: 'Setting up field trial for Pesticide X on soybean. Need to monitor results over next 2 weeks. Farmer agreement signed.' },
    { id: 'DEM003', officer: 'Rajesh Kumar', officerId: 'SO101', farmer: 'Karan Singh', type: 'Result Demo', date: '2024-01-04', status: 'In Progress', tehsil: 'Dewas', visitBy: 'Rajesh Kumar', product: 'Nano Urea', result: 'Ongoing', crop: 'Corn', location: { lat: 22.9676, lng: 76.0534 }, startTime: '03:00 PM', manager: 'Amit Patel (AM)', farmersMet: 8, productCount: 1, cropCount: 2 },
    { id: 'DEM004', officer: 'Amit Patel', officerId: 'AM201', farmer: 'Vikram Singh', type: 'Product Demo', date: '2024-01-01', status: 'Completed', tehsil: 'Indore', visitBy: 'Amit Patel', product: 'Growth Booster', result: 'Excellent', crop: 'Wheat', location: { lat: 22.7533, lng: 75.8937 }, startTime: '11:00 AM', endTime: '11:45 AM', manager: 'Suresh Verma (ZM)', farmersMet: 12, productCount: 3, cropCount: 1, notes: 'Growth Booster demo showed 25% better yield compared to control group. Farmers very satisfied. Received orders worth ₹2.5L on spot.' },
    { id: 'DEM005', officer: 'Vijay Verma', officerId: 'SO103', farmer: 'Mohan Lal', type: 'Comparison Demo', date: '2024-01-05', status: 'Pending', tehsil: 'Ratlam', visitBy: 'Vijay Verma', product: 'Weed Control', result: 'Pending', crop: 'Cotton', location: { lat: 23.3315, lng: 75.0367 }, startTime: '05:00 PM', manager: 'Amit Patel (AM)', farmersMet: 20, productCount: 1, cropCount: 1 },
];
