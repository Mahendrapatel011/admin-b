import axios from 'axios';

const BASE_URL = 'https://samridhi-backend-main.onrender.com';

const axiosInstance = axios.create({
    baseURL: BASE_URL,
    timeout: 30000,
    headers: {
        'Content-Type': 'application/json',
    },
});

axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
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
    getAll: async () => {
        const response = await axiosInstance.get('/api/farmer/getAll');
        return response.data;
    },
    getById: async (id) => {
        const response = await axiosInstance.get(`/api/farmer/getOne/${id}`);
        return response.data;
    },
    create: async (farmerData) => {
        const response = await axiosInstance.post('/api/farmer/create', farmerData);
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
    forgotPassword: async (mailId) => {
        const response = await axiosInstance.post('/api/salesOfficer/forgot-password', { mailId });
        return response.data;
    },
    resetPassword: async (data) => {
        const response = await axiosInstance.post('/api/salesOfficer/forgot-password', data);
        return response.data;
    },
};

export const employeeAPI = salesOfficerAPI;

export const visitAPI = {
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
};

export const demoAPI = {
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
    deleteFarmer: farmerAPI.delete,
    getMyFarmers: farmerAPI.getMyFarmers,

    getAllOrders: orderAPI.getAll,
    getOrderById: orderAPI.getById,
    getOrdersByFarmerId: orderAPI.getByFarmerId,
    createOrder: orderAPI.create,
    updateOrderStatus: orderAPI.updateStatus,

    getAllSalesOfficers: salesOfficerAPI.getAll,
    registerSalesOfficer: salesOfficerAPI.register,
    loginSalesOfficer: salesOfficerAPI.login,
    getSalesOfficerProfile: salesOfficerAPI.getProfile,
    updateSalesOfficerProfile: salesOfficerAPI.updateProfile,
    forgotPassword: salesOfficerAPI.forgotPassword,
    resetPassword: salesOfficerAPI.resetPassword,

    getFarmerVisitCount: visitAPI.getFarmerVisitCount,
    createVisit: visitAPI.create,
    updateVisit: visitAPI.update,
    getVisitsByEntityId: visitAPI.getByEntityId,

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
};

export default API;
export { axiosInstance, BASE_URL };