import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ShoppingCart, MapPin, Loader2 } from 'lucide-react';
import { cn } from '../../lib/utils';

// Helper: Calculate min delivery date (moved outside to avoid dependency issues)
const getMinDeliveryDate = (baseDate, urgent) => {
    const date = new Date(baseDate);
    if (!urgent) date.setDate(date.getDate() + 8);
    return date.toISOString().split('T')[0];
};


// UI Components
import PageHeader from '../../components/ui/PageHeader';

// Specialized Sub-components
import FarmerSelector from '../../components/features/farmer/shared/FarmerSelector';
import OrderScheduling from './components/OrderScheduling';
import { ProductSelectionTable } from './components/ProductSelectionTable';
import { PaymentSelection } from '../../components/shared/PaymentSelection';
import TRDetailModal from './components/TRDetailModal';
import ProductBrowseModal from './components/ProductBrowseModal';
import AutoLocationCapture from '../../components/shared/AutoLocationCapture';

// Mock Data & Utils
import { MOCK_FARMERS_FOR_ORDER, MOCK_PRODUCTS_FOR_ORDER } from './orderMockData';
import API from '../../services/api';

/**
 * CreateOrder - Guided workflow for creating new orders
 * Orchestrates sub-components for wizard-based order generation.
 * 
 * @component
 * @returns {JSX.Element} CreateOrder page component
 */
const CreateOrder = () => {
    const navigate = useNavigate();

    // Form States
    const [currentLocation, setCurrentLocation] = useState(null);

    const [searchMobile, setSearchMobile] = useState('');
    const [selectedFarmer, setSelectedFarmer] = useState(null);
    const [orderDate, setOrderDate] = useState(new Date().toISOString().split('T')[0]);
    const [deliveryDate, setDeliveryDate] = useState('');
    const [isUrgent, setIsUrgent] = useState(false);
    const [orderItems, setOrderItems] = useState([]);
    const [advancePaid, setAdvancePaid] = useState(0);
    const [paymentMode, setPaymentMode] = useState('Cash');
    const [selectedQR, setSelectedQR] = useState(null);
    const [trData, setTrData] = useState({ id: '', dateTime: new Date().toISOString().slice(0, 16), image: null });

    // Modal States
    const [isProductModalOpen, setIsProductModalOpen] = useState(false);
    const [isTRModalOpen, setIsTRModalOpen] = useState(false);
    const [productSearch, setProductSearch] = useState('');
    const [searchResult, setSearchResult] = useState(null);

    // QR Data (Mocking localStorage interaction)
    const activeQRs = useMemo(() => {
        const saved = JSON.parse(localStorage.getItem('samraddhi_qr_data') || '[]');
        return saved.filter(qr => qr.isActive);
    }, []);

    // Auto-location handled by AutoLocationCapture component

    const handleOrderDateChange = (val) => {
        setOrderDate(val);
        const minDate = getMinDeliveryDate(val, isUrgent);
        if (!deliveryDate || deliveryDate < minDate) setDeliveryDate(minDate);
    };

    const handleUrgentChange = (val) => {
        setIsUrgent(val);
        const minDate = getMinDeliveryDate(orderDate, val);
        if (!deliveryDate || deliveryDate < minDate) setDeliveryDate(minDate);
    };

    // Handlers
    const handleFarmerSearch = (e) => {
        const val = e.target.value;
        setSearchMobile(val);

        if (val.length === 10) {
            const farmer = MOCK_FARMERS_FOR_ORDER.find(f => f.mobile === val);
            if (farmer) setSearchResult({ type: 'match', data: farmer });
            else setSearchResult({ type: 'no-match' });
        } else {
            setSearchResult(null);
        }
    };

    const addProductToOrder = (product, sku) => {
        setOrderItems(prev => [...prev, {
            id: Date.now() + Math.random(),
            productId: product.id,
            productName: product.name,
            skuId: sku.id,
            skuName: sku.name,
            quantity: 1,
            basePrice: sku.price,
            gstRate: sku.gst
        }]);
        setIsProductModalOpen(false);
    };

    const updateItem = (id, field, value) => {
        setOrderItems(prev => prev.map(item => item.id === id ? { ...item, [field]: value } : item));
    };

    const removeItem = (id) => {
        setOrderItems(prev => prev.filter(item => item.id !== id));
    };

    // Financial Calculations
    const calculatedItems = useMemo(() => {
        return orderItems.map(item => {
            const priceNoGst = item.basePrice * item.quantity;
            const gstAmount = (priceNoGst * item.gstRate) / 100;
            return { ...item, priceNoGst, gstAmount, total: priceNoGst + gstAmount };
        });
    }, [orderItems]);

    const totals = useMemo(() => {
        const subtotal = calculatedItems.reduce((sum, item) => sum + item.priceNoGst, 0);
        const totalGst = calculatedItems.reduce((sum, item) => sum + item.gstAmount, 0);
        const grandTotal = subtotal + totalGst;
        return { subtotal, totalGst, grandTotal, remaining: grandTotal - advancePaid };
    }, [calculatedItems, advancePaid]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        // VALIDATION: Check Geo-Location
        if (!currentLocation || !currentLocation.lat) {
            alert("Order cannot be created without GPS Location! Please enable GPS.");
            return;
        }

        if (!selectedFarmer) return alert('Please select a farmer.');
        if (orderItems.length === 0) return alert('Please add at least one product.');

        // Payload Construction based on API requirement
        const apiPayload = {
            farmerId: selectedFarmer.id || selectedFarmer._id,
            selectedProductIds: orderItems.map(item => item.productId), // Sending only Product IDs as array
            paymentMethod: paymentMode.toLowerCase(), // 'online' or 'cash'
            utrId: trData.id || "",
            location: currentLocation.address || "Unknown Location",
            // Extra data that might be needed or ignored by backend
            totalAmount: totals.grandTotal,
            orderDate: orderDate
        };

        try {
            console.log('Creating Order...', apiPayload);
            await API.createOrder(apiPayload);
            const statusLabel = paymentMode === 'Cash' ? 'New Order' : 'Payment Confirmation';
            alert(`Order Created Successfully as ${statusLabel}!`);
            navigate('/order/farmer');
        } catch (error) {
            console.error('Order Creation Failed:', error);
            alert('Failed to create order. Please try again.');
        }
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6 pb-20">
            <div className="flex items-center gap-4 mb-2">
                <button onClick={() => navigate(-1)} className="p-2 hover:bg-muted rounded-full transition-colors">
                    <ChevronLeft size={24} />
                </button>
                <PageHeader
                    title="Initiate Commerce Flow"
                    description="Formalize new orders by syncing farmer selection with product allocation and payment verification."
                    className="mb-0"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Configuration Column */}
                <div className="lg:col-span-1 space-y-6">
                    {/* Auto-location Status */}
                    <AutoLocationCapture
                        label="Order Origin Tracking (Required)"
                        onCapture={setCurrentLocation}
                    />

                    <FarmerSelector
                        searchTerm={searchMobile}
                        onSearchChange={handleFarmerSearch}
                        selectedFarmer={selectedFarmer}
                        searchResult={searchResult}
                        onSelect={(farmer) => {
                            setSelectedFarmer(farmer);
                            setSearchResult(null);
                        }}
                        onClear={() => {
                            setSelectedFarmer(null);
                            setSearchMobile('');
                            setSearchResult(null);
                        }}
                        onRegister={() => alert('Opening Comprehensive Farmer Registration...')}
                        contextName="Order"
                    />
                    <OrderScheduling
                        orderDate={orderDate}
                        setOrderDate={handleOrderDateChange}
                        deliveryDate={deliveryDate}
                        setDeliveryDate={setDeliveryDate}
                        isUrgent={isUrgent}
                        setIsUrgent={handleUrgentChange}
                        getMinDeliveryDate={getMinDeliveryDate}
                    />
                </div>

                {/* Fulfillment & Payment Column */}
                <div className="lg:col-span-2 space-y-6">
                    <ProductSelectionTable
                        orderItems={orderItems}
                        calculatedItems={calculatedItems}
                        onOpenBrowse={() => setIsProductModalOpen(true)}
                        onRemoveItem={removeItem}
                        onUpdateItem={updateItem}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <PaymentSelection
                            advancePaid={advancePaid}
                            setAdvancePaid={setAdvancePaid}
                            paymentMode={paymentMode}
                            setPaymentMode={setPaymentMode}
                            activeQRs={activeQRs}
                            selectedQR={selectedQR}
                            setSelectedQR={setSelectedQR}
                            trData={trData}
                            onOpenTRModal={() => setIsTRModalOpen(true)}
                            remainingBalance={totals.remaining}
                        />

                        {/* Grand Allocation Summary */}
                        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 flex flex-col justify-between space-y-4">
                            <div className="space-y-3">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-muted-foreground font-black uppercase tracking-widest text-[10px]">Net Allocation</span>
                                    <span className="font-bold text-foreground">₹{totals.subtotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-muted-foreground font-black uppercase tracking-widest text-[10px]">Total Tax (GST)</span>
                                    <span className="font-bold text-foreground">₹{totals.totalGst.toLocaleString()}</span>
                                </div>
                                <div className="h-px bg-primary/10 w-full my-2" />
                                <div className="flex justify-between items-end">
                                    <span className="font-black uppercase tracking-widest text-[10px] text-primary">Grand Total</span>
                                    <span className="text-4xl font-black text-primary leading-none">₹{totals.grandTotal.toLocaleString()}</span>
                                </div>
                            </div>

                            <button
                                onClick={handleSubmit}
                                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-4 rounded-xl font-bold uppercase tracking-widest shadow-xl shadow-primary/20 transition-all flex items-center justify-center gap-2 group"
                            >
                                <ShoppingCart size={20} className="group-hover:scale-110 transition-transform" />
                                Proceed to Creation
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Modals */}
            <TRDetailModal
                isOpen={isTRModalOpen}
                onClose={() => setIsTRModalOpen(false)}
                selectedQR={selectedQR}
                trData={trData}
                setTrData={setTrData}
            />

            <ProductBrowseModal
                isOpen={isProductModalOpen}
                onClose={() => setIsProductModalOpen(false)}
                searchTerm={productSearch}
                onSearchChange={setProductSearch}
                products={MOCK_PRODUCTS_FOR_ORDER}
                onAddProduct={addProductToOrder}
            />
        </div>
    );
};

export default CreateOrder;
