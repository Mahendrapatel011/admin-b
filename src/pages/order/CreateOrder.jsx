import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ShoppingCart, MapPin, Loader2 } from 'lucide-react';
import { cn } from '../../lib/utils';
import PageHeader from '../../components/ui/PageHeader';
import FarmerSelector from '../../components/features/farmer/shared/FarmerSelector';
import OrderScheduling from './components/OrderScheduling';
import { ProductSelectionTable } from './components/ProductSelectionTable';
import { PaymentSelection } from '../../components/shared/PaymentSelection';
import TRDetailModal from './components/TRDetailModal';
import ProductBrowseModal from './components/ProductBrowseModal';
import AutoLocationCapture from '../../components/shared/AutoLocationCapture';
import { farmerAPI, productAPI, orderAPI, cartAPI } from '../../services/api';

const getMinDeliveryDate = (baseDate, urgent) => {
    const date = new Date(baseDate);
    if (!urgent) date.setDate(date.getDate() + 8);
    return date.toISOString().split('T')[0];
};

const CreateOrder = () => {
    const navigate = useNavigate();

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

    const [isProductModalOpen, setIsProductModalOpen] = useState(false);
    const [isTRModalOpen, setIsTRModalOpen] = useState(false);
    const [productSearch, setProductSearch] = useState('');
    const [searchResult, setSearchResult] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [farmers, setFarmers] = useState([]);
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [farmersRes, productsRes] = await Promise.allSettled([
                farmerAPI.getAll(),
                productAPI.getAll()
            ]);

            if (farmersRes.status === 'fulfilled') {
                const farmersData = farmersRes.value?.data || farmersRes.value || [];
                if (Array.isArray(farmersData)) {
                    const mappedFarmers = farmersData.map(f => ({
                        id: f._id || f.id,
                        name: f.farmerName || f.name,
                        mobile: f.mobileNumber || f.mobile,
                        village: f.address?.village || f.address?.city || '',
                        district: f.address?.district || '',
                        state: f.address?.state || '',
                        crops: f.crops || [],
                        sizeOfLand: f.sizeOfLand || '',
                        address: f.address?.fullAddress || '',
                        reference: f.reference || 'Admin'
                    }));
                    setFarmers(mappedFarmers);
                    console.log("✅ Farmers for order loaded:", mappedFarmers.length);
                } else {
                    setFarmers([]);
                }
            } else {
                setFarmers([]);
            }

            if (productsRes.status === 'fulfilled') {
                const productsData = productsRes.value?.data || productsRes.value || [];
                if (Array.isArray(productsData)) {
                    const mappedProducts = productsData.map(p => ({
                        id: p._id || p.productId || p.id,
                        name: p.productName || p.name,
                        category: p.productCategory || p.category,
                        technical: p.technicalName || '',
                        image: p.productImages?.[0] || p.productImages || '',
                        skus: (p.skuPacking || []).map((sku, idx) => ({
                            id: `${p._id || p.id}-sku-${idx}`,
                            name: `${sku.sku || ''} - ${sku.packingSize || ''}${sku.unit || ''}`,
                            price: p.pricing?.displayPriceWithGst || p.pricing?.mrpWithGst || sku.price || 0,
                            gst: p.pricing?.taxPercent || sku.gst || 18
                        }))
                    }));
                    setProducts(mappedProducts);
                    console.log("✅ Products for order loaded:", mappedProducts.length);
                } else {
                    setProducts([]);
                }
            } else {
                setProducts([]);
            }
        } catch (error) {
            console.error("❌ Failed to fetch data:", error);
        }
    };

    const activeQRs = useMemo(() => {
        const saved = JSON.parse(localStorage.getItem('samraddhi_qr_data') || '[]');
        return saved.filter(qr => qr.isActive);
    }, []);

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

    const handleFarmerSearch = async (e) => {
        const val = e.target.value.replace(/\D/g, '');
        setSearchMobile(val);

        if (val.length === 10) {
            const farmer = farmers.find(f => {
                const mobile = f.mobile?.replace(/\D/g, '') || '';
                return mobile === val || mobile.endsWith(val) || val.endsWith(mobile);
            });

            if (farmer) {
                setSearchResult({ type: 'match', data: farmer });
            } else {
                try {
                    const searchRes = await farmerAPI.getAll({ params: { mobile: val } });
                    const searchData = searchRes?.data || searchRes || [];
                    const foundFarmer = Array.isArray(searchData)
                        ? searchData.find(f => {
                            const mobile = (f.mobileNumber || f.mobile || '').replace(/\D/g, '');
                            return mobile === val;
                        })
                        : null;

                    if (foundFarmer) {
                        const mappedFarmer = {
                            id: foundFarmer._id || foundFarmer.id,
                            name: foundFarmer.farmerName || foundFarmer.name,
                            mobile: foundFarmer.mobileNumber || foundFarmer.mobile,
                            village: foundFarmer.address?.village || '',
                            district: foundFarmer.address?.district || '',
                            state: foundFarmer.address?.state || '',
                            crops: foundFarmer.crops || [],
                            sizeOfLand: foundFarmer.sizeOfLand || '',
                            reference: foundFarmer.reference || 'Admin'
                        };
                        setSearchResult({ type: 'match', data: mappedFarmer });
                    } else {
                        setSearchResult({ type: 'no-match' });
                    }
                } catch (error) {
                    console.error("Search error:", error);
                    setSearchResult({ type: 'no-match' });
                }
            }
        } else if (val.length > 0 && val.length < 10) {
            const matchingFarmers = farmers.filter(f => {
                const mobile = f.mobile?.replace(/\D/g, '') || '';
                return mobile.includes(val);
            });

            if (matchingFarmers.length > 0) {
                setSearchResult({ type: 'multiple', data: matchingFarmers });
            } else {
                setSearchResult(null);
            }
        } else {
            setSearchResult(null);
        }
    };

    const addProductToOrder = async (product, sku) => {
        if (!selectedFarmer) {
            alert('Please select a farmer first.');
            return;
        }

        const newItem = {
            id: Date.now() + Math.random(),
            productId: product.id,
            productName: product.name,
            skuId: sku.id,
            skuName: sku.name,
            quantity: 1,
            basePrice: sku.price,
            gstRate: sku.gst
        };

        try {
            await cartAPI.addToCart({
                farmerId: selectedFarmer.id || selectedFarmer._id,
                productId: product.id,
                quantity: 1
            });
            setOrderItems(prev => [...prev, newItem]);
            setIsProductModalOpen(false);
        } catch (error) {
            console.error('Failed to add to cart:', error);
            alert(error.response?.data?.message || 'Failed to add product to cart. Please try again.');
        }
    };

    const updateItem = async (id, field, value) => {
        const updatedItems = orderItems.map(item => {
            if (item.id === id) {
                const updated = { ...item, [field]: value };
                if (field === 'quantity' && selectedFarmer) {
                    cartAPI.updateQuantity({
                        farmerId: selectedFarmer.id || selectedFarmer._id,
                        productId: item.productId,
                        quantity: value
                    }).catch(err => console.error('Failed to update cart:', err));
                }
                return updated;
            }
            return item;
        });
        setOrderItems(updatedItems);
    };

    const removeItem = async (id) => {
        const itemToRemove = orderItems.find(item => item.id === id);
        if (itemToRemove && selectedFarmer) {
            try {
                await cartAPI.removeItem({
                    farmerId: selectedFarmer.id || selectedFarmer._id,
                    productId: itemToRemove.productId
                });
            } catch (error) {
                console.error('Failed to remove from cart:', error);
            }
        }
        setOrderItems(prev => prev.filter(item => item.id !== id));
    };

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

        if (!currentLocation || !currentLocation.lat) {
            alert("Order cannot be created without GPS Location! Please enable GPS.");
            return;
        }

        if (!selectedFarmer) return alert('Please select a farmer.');
        if (orderItems.length === 0) return alert('Please add at least one product.');

        const farmerId = selectedFarmer.id || selectedFarmer._id;
        const selectedProductIds = orderItems.map(item => item.productId);

        try {
            setIsSubmitting(true);

            // No need to loop and re-add to cart here, items are already in cart via addProductToOrder or updateItem callbacks

            const locationString = [selectedFarmer?.village, selectedFarmer?.district].filter(Boolean).join(', ') || 'Unknown Location';

            const apiPayload = {
                farmerId: farmerId,
                selectedProductIds: selectedProductIds,
                paymentMethod: paymentMode.toLowerCase(),
                utrId: trData.id || "",
                paidAmount: advancePaid || 0,
                location: locationString
            };

            console.log('📦 Creating Order...', apiPayload);
            await orderAPI.create(apiPayload);
            const statusLabel = paymentMode === 'Cash' ? 'New Order' : 'Payment Confirmation';
            alert(`✅ Order Created Successfully as ${statusLabel}!`);
            navigate('/order/farmer');
        } catch (error) {
            console.error('❌ Order Creation Failed:', error);
            alert(error.response?.data?.message || 'Failed to create order. Please try again.');
        } finally {
            setIsSubmitting(false);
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
                <div className="lg:col-span-1 space-y-6">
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
                        onRegister={() => {
                            navigate('/farmer/list', { state: { openAddModal: true, returnTo: '/order/create' } });
                        }}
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
                                disabled={isSubmitting}
                                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-4 rounded-xl font-bold uppercase tracking-widest shadow-xl shadow-primary/20 transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 size={20} className="animate-spin" />
                                        Creating...
                                    </>
                                ) : (
                                    <>
                                        <ShoppingCart size={20} className="group-hover:scale-110 transition-transform" />
                                        Proceed to Creation
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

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
                products={products}
                onAddProduct={addProductToOrder}
            />
        </div>
    );
};

export default CreateOrder;