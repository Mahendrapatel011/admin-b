import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Square, Timer, Users, Package, Wheat } from 'lucide-react';
import { cn } from '../../lib/utils';

import Modal from '../../components/ui/Modal';
import AddFarmerForm from '../../components/features/farmer/AddFarmerForm';
import WorkSessionStatus from './components/WorkSessionStatus';
import FarmerSelector from '../../components/features/farmer/shared/FarmerSelector';
import WorkInteractionLog from './components/WorkInteractionLog';
import WorkCompletionSummary from './components/WorkCompletionSummary';
import DemoConfigSection from './components/DemoConfigSection';
import LocationSelector from './components/LocationSelector';

import { MOCK_FARMERS, MOCK_PRODUCTS, MOCK_CROPS, formatDuration } from './mockData';
import { demoAPI, farmerAPI, productAPI } from '../../services/api';

const DemoManager = ({ isModal = false, onClose = () => { } }) => {
    const [isDemoActive, setIsDemoActive] = useState(false);
    const [startTime, setStartTime] = useState(null);
    const [endTime, setEndTime] = useState(null);
    const [currentLocation, setCurrentLocation] = useState(null);
    const [manualLocation, setManualLocation] = useState({ state: '', district: '', tehsil: '', village: '' });
    const [searchTerm, setSearchTerm] = useState('');
    const [addedFarmers, setAddedFarmers] = useState([]);
    const [isAddFarmerModalOpen, setIsAddFarmerModalOpen] = useState(false);
    const [timer, setTimer] = useState(0);
    const [searchResult, setSearchResult] = useState(null);
    const [currentDemoId, setCurrentDemoId] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const timerRef = useRef(null);
    const searchInputRef = useRef(null);

    const [selectedProducts, setSelectedProducts] = useState([]);
    const [selectedCrops, setSelectedCrops] = useState([]);
    const [demoNotes, setDemoNotes] = useState('');

    const [farmers, setFarmers] = useState(MOCK_FARMERS);
    const [products, setProducts] = useState(MOCK_PRODUCTS);

    useEffect(() => {
        fetchMasterData();
    }, []);

    const fetchMasterData = async () => {
        try {
            const [farmersRes, productsRes] = await Promise.allSettled([
                farmerAPI.getAll(),
                productAPI.getAll()
            ]);

            if (farmersRes.status === 'fulfilled') {
                const farmersData = farmersRes.value?.data || farmersRes.value || [];
                if (Array.isArray(farmersData) && farmersData.length > 0) {
                    const mapped = farmersData.map(f => ({
                        id: f._id || f.id,
                        name: f.farmerName || f.name,
                        mobile: f.mobileNumber || f.mobile,
                        village: f.address?.village || '',
                        district: f.address?.district || '',
                        crops: f.crops || []
                    }));
                    setFarmers(mapped);
                    console.log("✅ Farmers for demo loaded:", mapped.length);
                }
            }

            if (productsRes.status === 'fulfilled') {
                const productsData = productsRes.value?.data || productsRes.value || [];
                if (Array.isArray(productsData) && productsData.length > 0) {
                    const mapped = productsData.map(p => ({
                        id: p._id || p.productId || p.id,
                        name: p.productName || p.name,
                        category: p.productCategory || p.category
                    }));
                    setProducts(mapped);
                    console.log("✅ Products for demo loaded:", mapped.length);
                }
            }
        } catch (error) {
            console.error("❌ Failed to fetch master data:", error);
        }
    };

    useEffect(() => {
        if (isDemoActive) {
            timerRef.current = setInterval(() => setTimer(prev => prev + 1), 1000);
        } else {
            clearInterval(timerRef.current);
        }
        return () => clearInterval(timerRef.current);
    }, [isDemoActive]);

    const handleStartDemo = useCallback(() => {
        if (!navigator.geolocation) {
            alert('⚠️ GPS Not Supported\n\nYour browser does not support location services. Please use a modern browser to start a demo.');
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setIsDemoActive(true);
                setStartTime(new Date());
                setEndTime(null);
                setTimer(0);
                setAddedFarmers([]);
                setSelectedProducts([]);
                setSelectedCrops([]);
                setDemoNotes('');
                setCurrentDemoId(null);
                setCurrentLocation({
                    lat: position.coords.latitude.toFixed(6),
                    lng: position.coords.longitude.toFixed(6),
                    address: 'Current Location'
                });
            },
            (error) => {
                console.error('Location error:', error);

                let errorMessage = '⚠️ GPS Permission Required\n\n';
                if (error.code === 1) {
                    errorMessage += 'You denied location access. Please enable GPS permission in your browser settings to start a demo.';
                } else if (error.code === 2) {
                    errorMessage += 'Location unavailable. Please ensure GPS is enabled on your device.';
                } else if (error.code === 3) {
                    errorMessage += 'Location request timeout. Please try again.';
                } else {
                    errorMessage += 'Unable to get your location. Please enable GPS and try again.';
                }

                alert(errorMessage);
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }
        );
    }, []);

    const handleEndDemo = async () => {
        if (addedFarmers.length === 0) {
            alert('Please add at least one farmer before ending the demo.');
            return;
        }

        if (selectedProducts.length === 0) {
            alert('Please select at least one product for the demo.');
            return;
        }

        setIsSubmitting(true);

        try {
            const now = new Date();
            const endTimeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

            if (currentDemoId) {
                await demoAPI.update(currentDemoId, { endTime: endTimeStr });
                console.log("✅ Demo updated with endTime:", currentDemoId);
            } else {
                const startTimeStr = `${startTime.getHours().toString().padStart(2, '0')}:${startTime.getMinutes().toString().padStart(2, '0')}`;

                const demoPayload = {
                    farmerId: addedFarmers.map(f => f.id),
                    date: new Date().toISOString().split('T')[0],
                    startTime: startTimeStr,
                    location: manualLocation.village || manualLocation.tehsil || currentLocation?.address || 'Field Demo',
                    crops: selectedCrops.map(c => c.name || c),
                    products: selectedProducts.map(p => p.name || p),
                    latitude: currentLocation?.lat,
                    longitude: currentLocation?.lng
                };

                const response = await demoAPI.create(demoPayload);
                const demoId = response?.data?._id || response?._id || response?.demoId;

                if (demoId) {
                    await demoAPI.update(demoId, { endTime: endTimeStr });
                    console.log("✅ Demo created and ended:", demoId);
                } else {
                    console.log("✅ Demo created (no ID returned for update)");
                }
            }

            setIsDemoActive(false);
            setEndTime(now);
        } catch (error) {
            console.error("❌ Failed to save demo:", error);
            alert('Failed to save demo. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const createDemoOnFirstFarmer = async (farmer) => {
        if (currentDemoId) return;

        try {
            const startTimeStr = `${startTime.getHours().toString().padStart(2, '0')}:${startTime.getMinutes().toString().padStart(2, '0')}`;

            const demoPayload = {
                farmerId: [farmer.id],
                date: new Date().toISOString().split('T')[0],
                startTime: startTimeStr,
                location: manualLocation.village || manualLocation.tehsil || currentLocation?.address || 'Field Demo',
                crops: selectedCrops.map(c => c.name || c),
                products: selectedProducts.map(p => p.name || p),
                latitude: currentLocation?.lat,
                longitude: currentLocation?.lng
            };

            const response = await demoAPI.create(demoPayload);
            const demoId = response?.data?._id || response?._id || response?.demoId;

            if (demoId) {
                setCurrentDemoId(demoId);
                console.log("✅ Demo created:", demoId);
            }
        } catch (error) {
            console.error("❌ Failed to create demo:", error);
        }
    };

    useEffect(() => {
        if (isModal && !isDemoActive) handleStartDemo();
    }, [isModal, isDemoActive, handleStartDemo]);

    const handleSearchFarmer = (e) => {
        const value = e.target.value.replace(/\D/g, '');
        if (value.length > 10) return;
        setSearchTerm(value);
        setSearchResult(null);
        if (value.length === 10) {
            const farmer = farmers.find(f => f.mobile === value);
            setSearchResult(farmer ? { type: 'match', data: farmer } : { type: 'no-match' });
        }
    };

    const handleAddFromSearch = async (farmer) => {
        if (!addedFarmers.find(af => af.id === farmer.id)) {
            const newFarmer = { ...farmer, time: new Date().toLocaleTimeString() };
            setAddedFarmers(prev => [...prev, newFarmer]);

            if (addedFarmers.length === 0 && selectedProducts.length > 0) {
                await createDemoOnFirstFarmer(farmer);
            }
        }
        setSearchTerm('');
        setSearchResult(null);
        searchInputRef.current?.focus();
    };

    const handleNewFarmerAdded = async (data) => {
        try {
            const response = await farmerAPI.create(data);
            const newFarmer = response?.data || response;
            const farmerForList = {
                id: newFarmer._id || newFarmer.id || Date.now(),
                name: newFarmer.farmerName || data.farmerName,
                mobile: newFarmer.mobileNumber || data.mobileNumber,
                village: newFarmer.address?.village || data.address?.village || '',
                time: new Date().toLocaleTimeString()
            };

            setAddedFarmers(prev => [...prev, farmerForList]);

            if (addedFarmers.length === 0 && selectedProducts.length > 0) {
                await createDemoOnFirstFarmer(farmerForList);
            }

            setIsAddFarmerModalOpen(false);
            setSearchTerm('');
            console.log("✅ New farmer added to demo:", farmerForList.name);
        } catch (error) {
            console.error("❌ Failed to create farmer:", error);
            const localFarmer = { ...data, id: Date.now(), time: new Date().toLocaleTimeString() };
            setAddedFarmers(prev => [...prev, localFarmer]);
            setIsAddFarmerModalOpen(false);
            setSearchTerm('');
        }
    };

    return (
        <div className={cn("animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6", isModal && "p-2")}>
            {!isModal && (
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-foreground">Field Demo Manager</h1>
                        <p className="text-muted-foreground">Conduct product demonstrations for farmers in real-time.</p>
                    </div>
                    {!isDemoActive ? (
                        <button onClick={handleStartDemo} className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-2xl text-lg font-bold transition-all shadow-xl shadow-primary/20 hover:scale-105 active:scale-95">
                            <Play size={24} fill="currentColor" /> Start New Demo
                        </button>
                    ) : (
                        <button
                            onClick={handleEndDemo}
                            disabled={isSubmitting}
                            className="flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white px-8 py-4 rounded-2xl text-lg font-bold transition-all shadow-xl shadow-rose-200 hover:scale-105 active:scale-95 disabled:opacity-50"
                        >
                            <Square size={24} fill="currentColor" /> {isSubmitting ? 'Saving...' : 'End Demo'}
                        </button>
                    )}
                </div>
            )}

            {isDemoActive && (
                <>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in zoom-in-95 duration-300">
                        <div className="lg:col-span-1 space-y-6">
                            <WorkSessionStatus timer={timer} startTime={startTime} currentLocation={currentLocation} sessionType="Demo" />
                            <LocationSelector
                                onLocationChange={setManualLocation}
                                initialLocation={manualLocation}
                            />
                            <DemoConfigSection
                                selectedProducts={selectedProducts} setSelectedProducts={setSelectedProducts}
                                selectedCrops={selectedCrops} setSelectedCrops={setSelectedCrops}
                                demoNotes={demoNotes} setDemoNotes={setDemoNotes}
                                masterProducts={products}
                                masterCrops={MOCK_CROPS}
                            />
                            <FarmerSelector
                                searchTerm={searchTerm}
                                onSearchChange={handleSearchFarmer}
                                searchResult={searchResult}
                                onSelect={handleAddFromSearch}
                                onRegister={() => setIsAddFarmerModalOpen(true)}
                                contextName="Demo"
                            />
                        </div>
                        <WorkInteractionLog
                            addedFarmers={addedFarmers}
                            onRemoveFarmer={(idx) => setAddedFarmers(addedFarmers.filter((_, i) => i !== idx))}
                            interactionTitle="Farmers Attending Demo"
                        />
                    </div>

                    <div className="flex justify-center pt-4">
                        <button
                            onClick={handleEndDemo}
                            disabled={isSubmitting}
                            className="flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white px-8 py-4 rounded-2xl text-lg font-bold transition-all shadow-xl shadow-rose-200 hover:scale-105 active:scale-95 disabled:opacity-50"
                        >
                            <Square size={24} fill="currentColor" /> {isSubmitting ? 'Saving...' : 'End Demo'}
                        </button>
                    </div>
                </>
            )}

            {!isDemoActive && endTime && (
                <WorkCompletionSummary
                    onDismiss={() => { setEndTime(null); if (isModal) onClose(); }}
                    sessionTypeName="Demo"
                    summaryData={[
                        { label: "Total Time", value: formatDuration(timer), icon: Timer },
                        { label: "Farmers", value: addedFarmers.length, icon: Users },
                        { label: "Products", value: selectedProducts.length > 0 ? selectedProducts.length : '0', icon: Package },
                        { label: "Crops", value: selectedCrops.length > 0 ? selectedCrops.length : '0', icon: Wheat }
                    ]}
                />
            )}

            <Modal isOpen={isAddFarmerModalOpen} onClose={() => setIsAddFarmerModalOpen(false)} title="Register New Farmer" maxWidth="max-w-2xl">
                <div className="p-2 space-y-6">
                    <AddFarmerForm
                        initialMobile={searchTerm}
                        onCancel={() => setIsAddFarmerModalOpen(false)}
                        onSubmit={handleNewFarmerAdded}
                    />
                </div>
            </Modal>
        </div>
    );
};

export default DemoManager;