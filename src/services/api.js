import axios from 'axios';

// Create axios instance with base URL
// Replace 'http://localhost:5000' with your actual backend URL when available
const API = axios.create({
    baseURL: '',
    timeout: 15000, // 15 seconds timeout for slow networks
    headers: {
        'Content-Type': 'application/json',
    },
    validateStatus: (status) => status >= 200 && status < 300 // Only resolve for 2xx
});

// Add a request interceptor to add auth token if available
API.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Product APIs
export const productAPI = {
    // Create new product
    // Endpoint: POST {{IP}}/api/product/createProduct
    createProduct: async (productData) => {
        try {
            // Check if input is FormData (for file uploads)
            const isFormData = productData instanceof FormData;

            const response = await API.post('/api/product/createProduct', productData, {
                headers: {
                    // Start of Selection
                    'Content-Type': isFormData ? 'multipart/form-data' : 'application/json',
                }
            });
            return response.data;
        } catch (error) {
            console.error('Error creating product:', error);
            throw error;
        }
    },

    // Get all products (Confirmed)
    // Endpoint: GET {{IP}}/api/product/getAll
    getAllProducts: async () => {
        try {
            const response = await API.get('/api/product/getAll');
            return response.data;
        } catch (error) {
            console.error('Error fetching products:', error);
            throw error;
        }
    },

    // Get single product
    // Endpoint: GET {{IP}}/api/product/getOne/:id
    getProductById: async (id) => {
        try {
            const response = await API.get(`/api/product/getOne/${id}`);
            return response.data;
        } catch (error) {
            console.error('Error fetching product:', error);
            throw error;
        }
    },

    // Update product
    // Endpoint: PUT {{IP}}/api/product/update/:id
    updateProduct: async (id, productData) => {
        try {
            const isFormData = productData instanceof FormData;
            const response = await API.put(`/api/product/update/${id}`, productData, {
                headers: {
                    'Content-Type': isFormData ? 'multipart/form-data' : 'application/json',
                }
            });
            return response.data;
        } catch (error) {
            console.error('Error updating product:', error);
            throw error;
        }
    },

    // Delete product
    // Endpoint: DELETE {{IP}}/api/product/delete/:id
    deleteProduct: async (id) => {
        try {
            const response = await API.delete(`/api/product/delete/${id}`);
            return response.data;
        } catch (error) {
            console.error('Error deleting product:', error);
            throw error;
        }
    }
};

// Farmer APIs
export const farmerAPI = {
    // Create new farmer
    // Endpoint: POST {{IP}}/api/farmer/create
    createFarmer: async (farmerData) => {
        try {
            const response = await API.post('/api/farmer/create', farmerData);
            return response.data;
        } catch (error) {
            console.error('Error creating farmer:', error);
            throw error;
        }
    },

    // Get all farmers
    // Endpoint: GET {{IP}}/api/farmer/getAll
    getAllFarmers: async () => {
        try {
            const response = await API.get('/api/farmer/getAll');
            return response.data;
        } catch (error) {
            console.error('Error fetching farmers:', error);
            throw error;
        }
    },

    // Get single farmer
    // Endpoint: GET {{IP}}/api/farmer/getOne/:id
    getFarmerById: async (id) => {
        try {
            const response = await API.get(`/api/farmer/getOne/${id}`);
            return response.data;
        } catch (error) {
            console.error('Error fetching farmer:', error);
            throw error;
        }
    },

    // Get my farmers (for Sales Officer)
    // Endpoint: GET {{IP}}/api/farmer/getMyFarmer
    getMyFarmers: async () => {
        try {
            const response = await API.get('/api/farmer/getMyFarmer');
            return response.data;
        } catch (error) {
            console.error('Error fetching my farmers:', error);
            throw error;
        }
    },

    // Create Order
    // Endpoint: POST {{IP}}/api/order
    createOrder: async (orderData) => {
        try {
            const response = await API.post('/api/order', orderData);
            return response.data;
        } catch (error) {
            console.error('Error creating order:', error);
            throw error;
        }
    },

    // Get Order by Order ID (Based on Screenshot)
    // Endpoint: GET {{IP}}/api/order/ORD-1767698328267-8604
    getOrderByOrderId: async (orderId) => {
        try {
            const response = await API.get(`/api/order/${orderId}`);
            return response.data;
        } catch (error) {
            console.error('Error fetching order by ID:', error);
            throw error;
        }
    },

    // Get Orders by Farmer ID (Based on Screenshot)
    // Endpoint: GET {{IP}}/api/order/farmer/695ce479046c3b9f28e2f245
    getOrdersByFarmerId: async (farmerId) => {
        try {
            const response = await API.get(`/api/order/farmer/${farmerId}`);
            return response.data;
        } catch (error) {
            console.error('Error fetching orders by farmer ID:', error);
            throw error;
        }
    },

    // Get all orders (Confirmed)
    // Endpoint: GET {{IP}}/api/order/allOrders
    getAllOrders: async () => {
        try {
            const response = await API.get('/api/order/allOrders');
            return response.data;
        } catch (error) {
            console.error('Error fetching orders:', error);
            throw error;
        }
    },

    // Delete farmer (Assumed)
    deleteFarmer: async (id) => {
        try {
            const response = await API.delete(`/api/farmer/delete/${id}`);
            return response.data;
        } catch (error) {
            console.error('Error deleting farmer:', error);
            throw error;
        }
    }
};

// Employee/Sales Officer APIs
export const employeeAPI = {
    // Register Sales Officer
    // Endpoint: POST {{IP}}/api/salesOfficer/register
    registerSalesOfficer: async (officerData) => {
        try {
            // Check if input is FormData (required for image upload)
            const isFormData = officerData instanceof FormData;
            const response = await API.post('/api/salesOfficer/register', officerData, {
                headers: {
                    'Content-Type': isFormData ? 'multipart/form-data' : 'application/json',
                }
            });
            return response.data;
        } catch (error) {
            console.error('Error registering sales officer:', error);
            throw error;
        }
    },

    // Get Sales Officer Profile
    // Endpoint: GET {{IP}}/api/salesOfficer/me
    getProfile: async () => {
        try {
            const response = await API.get('/api/salesOfficer/me');
            return response.data;
        } catch (error) {
            console.error('Error fetching sales officer profile:', error);
            throw error;
        }
    },

    // Update Sales Officer Profile
    // Endpoint: PUT {{IP}}/api/salesOfficer/update
    updateProfile: async (officerData) => {
        try {
            const isFormData = officerData instanceof FormData;
            const response = await API.put('/api/salesOfficer/update', officerData, {
                headers: {
                    'Content-Type': isFormData ? 'multipart/form-data' : 'application/json',
                }
            });
            return response.data;
        } catch (error) {
            console.error('Error updating sales officer profile:', error);
            throw error;
        }
    },

    // Forgot Password
    // Endpoint: POST {{IP}}/api/salesOfficer/forgot-password
    forgotPassword: async (email) => {
        try {
            const response = await API.post('/api/salesOfficer/forgot-password', { email });
            return response.data;
        } catch (error) {
            console.error('Error in forgot password:', error);
            throw error;
        }
    }
};

// Visit APIs
export const visitAPI = {
    // Create Visit
    // Endpoint: POST {{IP}}/api/visit
    createVisit: async (visitData) => {
        try {
            const response = await API.post('/api/visit', visitData);
            return response.data;
        } catch (error) {
            console.error('Error creating visit:', error);
            throw error;
        }
    },

    // Get Farmer Visit Counts
    // Endpoint: GET {{IP}}/api/visit/farmers/visit-count
    getFarmerVisitCount: async () => {
        try {
            const response = await API.get('/api/visit/farmers/visit-count');
            return response.data;
        } catch (error) {
            console.error('Error fetching farmer visit counts:', error);
            throw error;
        }
    },

    // Update Visit (End Visit)
    // Endpoint: PUT {{IP}}/api/visit/:id
    updateVisit: async (id, data) => {
        try {
            const response = await API.put(`/api/visit/${id}`, data);
            return response.data;
        } catch (error) {
            console.error('Error updating visit:', error);
            throw error;
        }
    },

    // Get Visits by Sales Officer or Farmer
    // Endpoint: GET {{IP}}/api/visit/salesOfficerORFarmer/:id
    getVisitsByEntity: async (id) => {
        try {
            const response = await API.get(`/api/visit/salesOfficerORFarmer/${id}`);
            return response.data;
        } catch (error) {
            console.error('Error fetching entity visits:', error);
            throw error;
        }
    }
};

// Demo APIs
export const demoAPI = {
    // Create Demo
    // Endpoint: POST {{IP}}/api/demo
    createDemo: async (demoData) => {
        try {
            const response = await API.post('/api/demo', demoData);
            return response.data;
        } catch (error) {
            console.error('Error creating demo:', error);
            throw error;
        }
    },

    // Update Demo (End Demo)
    // Endpoint: PUT {{IP}}/api/demo/:id
    updateDemo: async (id, demoData) => {
        try {
            const response = await API.put(`/api/demo/${id}`, demoData);
            return response.data;
        } catch (error) {
            console.error('Error updating demo:', error);
            throw error;
        }
    },

    // Get Demo Stats (Count Farmers)
    // Endpoint: GET {{IP}}/api/demo/count/farmers
    getDemoStats: async () => {
        try {
            const response = await API.get('/api/demo/count/farmers');
            return response.data;
        } catch (error) {
            console.error('Error fetching demo stats:', error);
            throw error;
        }
    },

    // Get Demos by Sales Officer or Farmer
    // Endpoint: GET {{IP}}/api/demo/salesOfficerORFarmer/:id
    getDemosByEntity: async (id) => {
        try {
            const response = await API.get(`/api/demo/salesOfficerOrFarmer/${id}`);
            return response.data;
        } catch (error) {
            console.error('Error fetching entity demos:', error);
            throw error;
        }
    },

    // Get Demos by Farmer ID
    // Endpoint: GET {{IP}}/api/demo/farmer/:id
    getDemosByFarmerId: async (id) => {
        try {
            const response = await API.get(`/api/demo/farmer/${id}`);
            return response.data;
        } catch (error) {
            console.error('Error fetching farmer demos:', error);
            throw error;
        }
    }
};

export default API;
