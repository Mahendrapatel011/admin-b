import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

const axiosInstance = axios.create({
    baseURL: BASE_URL,
    timeout: 60000,
    headers: {
        'Content-Type': 'application/json',
    },
});

axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('adminToken') || localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        console.log(`📡 API Request: ${config.method?.toUpperCase()} ${config.url}`);
        return config;
    },
    (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
    (response) => {
        console.log(`✅ API Response: ${response.config.url}`);
        return response;
    },
    (error) => {
        console.error('❌ API Error:', error.response?.data || error.message);
        return Promise.reject(error);
    }
);

export const productAPI = {
    getAll: async () => {
        const response = await axiosInstance.get('/api/product/getAll');
        return response.data;
    },
    getById: async (id) => {
        const response = await axiosInstance.get(`/api/product/getOne/${id}`);
        return response.data;
    },
    create: async (productData) => {
        const isFormData = productData instanceof FormData;
        const response = await axiosInstance.post('/api/product/createProduct', productData, {
            headers: { 'Content-Type': isFormData ? 'multipart/form-data' : 'application/json' },
        });
        return response.data;
    },
    update: async (id, productData) => {
        const isFormData = productData instanceof FormData;
        const response = await axiosInstance.put(`/api/product/update/${id}`, productData, {
            headers: { 'Content-Type': isFormData ? 'multipart/form-data' : 'application/json' },
        });
        return response.data;
    },
    delete: async (id) => {
        const response = await axiosInstance.delete(`/api/product/delete/${id}`);
        return response.data;
    },
};

export const categoryAPI = {
    getAll: async () => {
        const response = await axiosInstance.get('/api/categories/getCategories');
        return response.data;
    },
    create: async (data) => {
        const response = await axiosInstance.post('/api/categories/create', data);
        return response.data;
    },
    delete: async (id) => {
        const response = await axiosInstance.delete(`/api/categories/delete/${id}`);
        return response.data;
    },
};

export const subCategoryAPI = {
    getAll: async () => {
        const response = await axiosInstance.get('/api/subCategories/getAll');
        return response.data;
    },
    create: async (data) => {
        const isFormData = data instanceof FormData;
        const response = await axiosInstance.post('/api/subCategories/create', data, {
            headers: { 'Content-Type': isFormData ? 'multipart/form-data' : 'application/json' },
        });
        return response.data;
    },
    delete: async (id) => {
        const response = await axiosInstance.delete(`/api/subCategories/delete/${id}`);
        return response.data;
    },
};

export const farmerAPI = {
    getAll: async (config = {}) => {
        const params = config?.params || {};
        const response = await axiosInstance.get('/api/farmer/getAll', { params });
        return response.data;
    },
    getById: async (id) => {
        const response = await axiosInstance.get(`/api/farmer/getOne/${id}`);
        return response.data;
    },
    create: async (farmerData) => {
        const isFormData = farmerData instanceof FormData;
        const response = await axiosInstance.post('/api/farmer/create', farmerData, {
            headers: { 'Content-Type': isFormData ? 'multipart/form-data' : 'application/json' },
        });
        return response.data;
    },
    update: async (id, farmerData) => {
        const isFormData = farmerData instanceof FormData;
        const response = await axiosInstance.put(`/api/farmer/update/${id}`, farmerData, {
            headers: { 'Content-Type': isFormData ? 'multipart/form-data' : 'application/json' },
        });
        return response.data;
    },
    delete: async (id) => {
        const response = await axiosInstance.delete(`/api/farmer/delete/${id}`);
        return response.data;
    },
    getMyFarmers: async () => {
        const response = await axiosInstance.get('/api/farmer/getMyFarmer');
        return response.data;
    },
};

export const orderAPI = {
    getAll: async () => {
        const response = await axiosInstance.get('/api/order/allOrders');
        return response.data;
    },
    getById: async (orderId) => {
        const response = await axiosInstance.get(`/api/order/${orderId}`);
        return response.data;
    },
    getByFarmerId: async (farmerId) => {
        const response = await axiosInstance.get(`/api/order/farmer/${farmerId}`);
        return response.data;
    },
    create: async (orderData) => {
        const response = await axiosInstance.post('/api/order', orderData);
        return response.data;
    },
    updateStatus: async (orderId, status) => {
        const response = await axiosInstance.patch(`/api/order/status/${orderId}`, { status });
        return response.data;
    },
    cancel: async (orderId) => {
        const response = await axiosInstance.post(`/api/order/cancel/${orderId}`);
        return response.data;
    },
    addPayment: async (orderId, amount) => {
        const response = await axiosInstance.post(`/api/order/payment/${orderId}`, { amount });
        return response.data;
    },
};

export const salesOfficerAPI = {
    getAll: async () => {
        const response = await axiosInstance.get('/api/salesOfficer/getAll');
        return response.data;
    },
    register: async (data) => {
        const isFormData = data instanceof FormData;
        const response = await axiosInstance.post('/api/salesOfficer/register', data, {
            headers: { 'Content-Type': isFormData ? 'multipart/form-data' : 'application/json' },
        });
        return response.data;
    },
    login: async (credentials) => {
        const response = await axiosInstance.post('/api/salesOfficer/login', credentials);
        return response.data;
    },
    getProfile: async () => {
        const response = await axiosInstance.get('/api/salesOfficer/me');
        return response.data;
    },
    updateProfile: async (data) => {
        const response = await axiosInstance.put('/api/salesOfficer/update', data);
        return response.data;
    },
    delete: async () => {
        const response = await axiosInstance.delete('/api/salesOfficer/me');
        return response.data;
    },
    forgotPassword: async (mailId) => {
        const response = await axiosInstance.post('/api/salesOfficer/forgot-password', { mailId });
        return response.data;
    },
    resetPassword: async (data) => {
        const response = await axiosInstance.post('/api/salesOfficer/reset-password', data);
        return response.data;
    },
};

export const employeeAPI = {
    ...salesOfficerAPI,
    register: salesOfficerAPI.register,
    registerSalesOfficer: salesOfficerAPI.register,
    getById: async (id) => {
        const response = await axiosInstance.get(`/api/employee/${id}`);
        return response.data;
    },
    updateById: async (id, data) => {
        const response = await axiosInstance.put(`/api/employee/${id}`, data);
        return response.data;
    },
    toggleStatus: async (id) => {
        const response = await axiosInstance.patch(`/api/employee/${id}/toggle-status`);
        return response.data;
    }
};

export const analyticsAPI = {
    getEmployeeStats: async () => {
        const response = await axiosInstance.get('/api/analytics/employee-stats');
        return response.data;
    },
    getTopPerformers: async () => {
        const response = await axiosInstance.get('/api/analytics/top-performers');
        return response.data;
    },
    getRecentJoiners: async () => {
        const response = await axiosInstance.get('/api/analytics/recent-joiners');
        return response.data;
    },
    getHiringGrowth: async () => {
        const response = await axiosInstance.get('/api/analytics/hiring-growth');
        return response.data;
    }
};

export const stockAPI = {
    getEmployeeStock: async (employeeId) => {
        const response = await axiosInstance.get(`/api/stock/employee/${employeeId}`);
        return response.data;
    },
    getGodownStock: async (godownId) => {
        const response = await axiosInstance.get(`/api/stock/godown/${godownId}`);
        return response.data;
    },
    createStock: async (stockData) => {
        const response = await axiosInstance.post('/api/stock/create', stockData);
        return response.data;
    },
    updateStock: async (id, stockData) => {
        const response = await axiosInstance.put(`/api/stock/update/${id}`, stockData);
        return response.data;
    },
    createRequest: async (requestData) => {
        const response = await axiosInstance.post('/api/stock/request/create', requestData);
        return response.data;
    },
    getRequests: async (employeeId) => {
        const endpoint = employeeId ? `/api/stock/requests/${employeeId}` : '/api/stock/requests';
        const response = await axiosInstance.get(endpoint);
        return response.data;
    },
    getShipments: async (employeeId) => {
        const endpoint = employeeId ? `/api/stock/shipments/${employeeId}` : '/api/stock/shipments';
        const response = await axiosInstance.get(endpoint);
        return response.data;
    },
    createShipment: async (shipmentData) => {
        const response = await axiosInstance.post('/api/stock/shipment/create', shipmentData);
        return response.data;
    },
    confirmShipment: async (id) => {
        const response = await axiosInstance.patch(`/api/stock/shipment/confirm/${id}`);
        return response.data;
    }
};

export const designationAPI = {
    getAll: async () => {
        const response = await axiosInstance.get('/api/designation/all');
        return response.data;
    },
    create: async (designationData) => {
        const response = await axiosInstance.post('/api/designation/create', designationData);
        return response.data;
    },
    update: async (id, designationData) => {
        const response = await axiosInstance.put(`/api/designation/update/${id}`, designationData);
        return response.data;
    },
    delete: async (id) => {
        const response = await axiosInstance.delete(`/api/designation/delete/${id}`);
        return response.data;
    },
    getHierarchy: async () => {
        const response = await axiosInstance.get('/api/designation/hierarchy');
        return response.data;
    }
};

export const visitAPI = {
    getAll: async () => {
        const response = await axiosInstance.get('/api/visit/all');
        return response.data;
    },
    getFarmerVisitCount: async () => {
        const response = await axiosInstance.get('/api/visit/farmers/visit-count');
        return response.data;
    },
    create: async (visitData) => {
        const response = await axiosInstance.post('/api/visit', visitData);
        return response.data;
    },
    update: async (id, data) => {
        const response = await axiosInstance.put(`/api/visit/${id}`, data);
        return response.data;
    },
    getByEntityId: async (id) => {
        const response = await axiosInstance.get(`/api/visit/salesOfficerORFarmer/${id}`);
        return response.data;
    },
    getByFarmerId: async (farmerId) => {
        const response = await axiosInstance.get(`/api/visit/farmer/${farmerId}`);
        return response.data;
    },
};

export const demoAPI = {
    getAll: async () => {
        const response = await axiosInstance.get('/api/demo/all');
        return response.data;
    },
    getFarmerCount: async () => {
        const response = await axiosInstance.get('/api/demo/count/farmers');
        return response.data;
    },
    create: async (demoData) => {
        const response = await axiosInstance.post('/api/demo', demoData);
        return response.data;
    },
    update: async (id, data) => {
        const response = await axiosInstance.put(`/api/demo/${id}`, data);
        return response.data;
    },
    getByEntityId: async (id) => {
        const response = await axiosInstance.get(`/api/demo/salesOfficerOrFarmer/${id}`);
        return response.data;
    },
    getByFarmerId: async (id) => {
        const response = await axiosInstance.get(`/api/demo/farmer/${id}`);
        return response.data;
    },
};

export const cartAPI = {
    addToCart: async (cartData) => {
        const response = await axiosInstance.post('/api/cart', cartData);
        return response.data;
    },
    getByFarmerId: async (farmerId) => {
        const response = await axiosInstance.get(`/api/cart/${farmerId}`);
        return response.data;
    },
    updateQuantity: async (data) => {
        const response = await axiosInstance.put('/api/cart/update-quantity', data);
        return response.data;
    },
    removeItem: async (data) => {
        const response = await axiosInstance.delete('/api/cart/remove-item', { data });
        return response.data;
    },
    clearCart: async (farmerId) => {
        const response = await axiosInstance.delete(`/api/cart/clear/${farmerId}`);
        return response.data;
    },
};

export const adminAPI = {
    login: async (mailId, password) => {
        const response = await axiosInstance.post('/api/admin/login', { mailId, password });
        return response.data;
    },
    getProfile: async () => {
        const response = await axiosInstance.get('/api/admin/me');
        return response.data;
    },
    forgotPassword: async (mailId) => {
        const response = await axiosInstance.post('/api/admin/forgot-password', { mailId });
        return response.data;
    },
    resetPassword: async (data) => {
        const response = await axiosInstance.post('/api/admin/reset-password', data);
        return response.data;
    },
};

export const complaintAPI = {
    getAll: async () => {
        const response = await axiosInstance.get('/api/complaint/all');
        return response.data;
    },
    getBySalesOfficer: async () => {
        const response = await axiosInstance.get('/api/complaint/sales-officer');
        return response.data;
    },
    create: async (complaintData) => {
        const response = await axiosInstance.post('/api/complaint/create', complaintData);
        return response.data;
    },
    update: async (complaintId, complaintData) => {
        const response = await axiosInstance.put(`/api/complaint/update/${complaintId}`, complaintData);
        return response.data;
    },
};

export const locationAPI = {
    toggleStatus: async (locationData) => {
        const response = await axiosInstance.post('/api/location/toggle-status', locationData, {
            timeout: 120000,
        });
        return response.data;
    },
};




export const godownAPI = {
    getAll: async () => {
        const response = await axiosInstance.get('/api/godown/all');
        return response.data;
    },
    getById: async (id) => {
        const response = await axiosInstance.get(`/api/godown/${id}`);
        return response.data;
    },
    create: async (data) => {
        const response = await axiosInstance.post('/api/godown/create', data);
        return response.data;
    },
    update: async (id, data) => {
        const response = await axiosInstance.put(`/api/godown/update/${id}`, data);
        return response.data;
    },
    delete: async (id) => {
        const response = await axiosInstance.delete(`/api/godown/delete/${id}`);
        return response.data;
    }
};

export const paymentAPI = {
    create: async (data) => {
        const response = await axiosInstance.post('/api/payment/create', data);
        return response.data;
    },
    getAll: async () => {
        const response = await axiosInstance.get('/api/payment/all');
        return response.data;
    },
    getByEmployeeId: async (id) => {
        const response = await axiosInstance.get(`/api/payment/employee/${id}`);
        return response.data;
    }
};

export const attendanceAPI = {
    checkIn: async (data) => {
        const response = await axiosInstance.post('/api/attendance/check-in', data);
        return response.data;
    },
    checkOut: async (data) => {
        const response = await axiosInstance.post('/api/attendance/check-out', data);
        return response.data;
    },
    getByEmployeeId: async (id) => {
        const response = await axiosInstance.get(`/api/attendance/employee/${id}`);
        return response.data;
    },
    getAll: async () => {
        const response = await axiosInstance.get('/api/attendance/all');
        return response.data;
    }
};

export const skuAPI = {
    getAll: async () => {
        const response = await axiosInstance.get('/api/sku/getAll');
        return response.data;
    },
    create: async (data) => {
        const response = await axiosInstance.post('/api/sku/create', data);
        return response.data;
    },
    delete: async (id) => {
        const response = await axiosInstance.delete(`/api/sku/delete/${id}`);
        return response.data;
    }
};

export const schemeAPI = {
    getAll: async () => {
        const response = await axiosInstance.get('/api/scheme/getAll');
        return response.data;
    },
    create: async (data) => {
        const response = await axiosInstance.post('/api/scheme/create', data);
        return response.data;
    },
    delete: async (id) => {
        const response = await axiosInstance.delete(`/api/scheme/delete/${id}`);
        return response.data;
    }
};

export const teamAPI = {
    getAll: async () => {
        const response = await axiosInstance.get('/api/team/all');
        return response.data;
    },
    create: async (data) => {
        const response = await axiosInstance.post('/api/team/create', data);
        return response.data;
    },
    update: async (id, data) => {
        const response = await axiosInstance.put(`/api/team/update/${id}`, data);
        return response.data;
    },
    delete: async (id) => {
        const response = await axiosInstance.delete(`/api/team/delete/${id}`);
        return response.data;
    },
    getById: async (id) => {
        const response = await axiosInstance.get(`/api/team/${id}`);
        return response.data;
    },
    addMember: async (data) => {
        const response = await axiosInstance.post('/api/team/add-member', data);
        return response.data;
    },
    removeMember: async (data) => {
        const response = await axiosInstance.post('/api/team/remove-member', data);
        return response.data;
    }
};

export const policyAPI = {
    get: async (type) => {
        const response = await axiosInstance.get(`/api/policy/${type}`);
        return response.data;
    },
    update: async (type, settings) => {
        const response = await axiosInstance.post(`/api/policy/${type}`, { settings });
        return response.data;
    }
};

export const leaveAPI = {
    getAll: async () => {
        const response = await axiosInstance.get('/api/leave/all');
        return response.data;
    },
    update: async (id, status) => {
        const response = await axiosInstance.put(`/api/leave/update/${id}`, { status });
        return response.data;
    },
    create: async (data) => {
        const response = await axiosInstance.post('/api/leave/create', data);
        return response.data;
    },
    delete: async (id) => {
        const response = await axiosInstance.delete(`/api/leave/delete/${id}`);
        return response.data;
    }
};

export const masterAPI = {
    getAllByType: async (type) => {
        const response = await axiosInstance.get(`/api/master/${type}`);
        return response.data;
    },
    create: async (type, data) => {
        const response = await axiosInstance.post(`/api/master/${type}`, data);
        return response.data;
    },
    update: async (id, data) => {
        const response = await axiosInstance.put(`/api/master/${id}`, data);
        return response.data;
    },
    delete: async (id) => {
        const response = await axiosInstance.delete(`/api/master/${id}`);
        return response.data;
    }
};

export const farmerTypeAPI = {
    getAll: async () => {
        const response = await axiosInstance.get('/api/farmerType/all');
        return response.data;
    },
    create: async (data) => {
        const response = await axiosInstance.post('/api/farmerType/create', data);
        return response.data;
    },
    update: async (id, data) => {
        const response = await axiosInstance.put(`/api/farmerType/update/${id}`, data);
        return response.data;
    },
    delete: async (id) => {
        const response = await axiosInstance.delete(`/api/farmerType/delete/${id}`);
        return response.data;
    }
};

const API = {
    getAllProducts: productAPI.getAll,
    getProductById: productAPI.getById,
    createProduct: productAPI.create,
    updateProduct: productAPI.update,
    deleteProduct: productAPI.delete,

    getAllCategories: categoryAPI.getAll,
    createCategory: categoryAPI.create,
    deleteCategory: categoryAPI.delete,

    getAllSubCategories: subCategoryAPI.getAll,
    createSubCategory: subCategoryAPI.create,
    deleteSubCategory: subCategoryAPI.delete,

    getAllFarmers: farmerAPI.getAll,
    getFarmerById: farmerAPI.getById,
    createFarmer: farmerAPI.create,
    updateFarmer: farmerAPI.update,
    deleteFarmer: farmerAPI.delete,
    getMyFarmers: farmerAPI.getMyFarmers,

    getAllOrders: orderAPI.getAll,
    getOrderById: orderAPI.getById,
    getOrdersByFarmerId: orderAPI.getByFarmerId,
    createOrder: orderAPI.create,
    updateOrderStatus: orderAPI.updateStatus,
    cancelOrder: orderAPI.cancel,

    getAllSalesOfficers: salesOfficerAPI.getAll,
    registerSalesOfficer: salesOfficerAPI.register,
    loginSalesOfficer: salesOfficerAPI.login,
    getSalesOfficerProfile: salesOfficerAPI.getProfile,
    updateSalesOfficerProfile: salesOfficerAPI.updateProfile,
    deleteSalesOfficer: salesOfficerAPI.delete,
    forgotPassword: salesOfficerAPI.forgotPassword,
    resetPassword: salesOfficerAPI.resetPassword,

    getFarmerVisitCount: visitAPI.getFarmerVisitCount,
    createVisit: visitAPI.create,
    updateVisit: visitAPI.update,
    getVisitsByEntityId: visitAPI.getByEntityId,
    getVisitsByFarmerId: visitAPI.getByFarmerId,

    getDemoFarmerCount: demoAPI.getFarmerCount,
    createDemo: demoAPI.create,
    updateDemo: demoAPI.update,
    getDemosByEntityId: demoAPI.getByEntityId,
    getDemosByFarmerId: demoAPI.getByFarmerId,

    addToCart: cartAPI.addToCart,
    getCartByFarmerId: cartAPI.getByFarmerId,
    updateCartQuantity: cartAPI.updateQuantity,
    removeCartItem: cartAPI.removeItem,
    clearCart: cartAPI.clearCart,

    getAllComplaints: complaintAPI.getAll,
    getComplaintsBySalesOfficer: complaintAPI.getBySalesOfficer,
    createComplaint: complaintAPI.create,
    updateComplaint: complaintAPI.update,
};

export default API;
export { axiosInstance, BASE_URL };