import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Square, Timer, Users, Package, Wheat } from 'lucide-react';
import { cn } from '../../lib/utils';

// Components
import Modal from '../../components/ui/Modal';
import AddFarmerForm from '../../components/features/farmer/AddFarmerForm';
import WorkSessionStatus from './components/WorkSessionStatus';
import FarmerSelector from '../../components/features/farmer/shared/FarmerSelector';
import WorkInteractionLog from './components/WorkInteractionLog';
import WorkCompletionSummary from './components/WorkCompletionSummary';
import DemoConfigSection from './components/DemoConfigSection';
import LocationSelector from './components/LocationSelector';

// Mock Data & Helpers
import { MOCK_FARMERS, MOCK_PRODUCTS, MOCK_CROPS, MOCK_LOCATION, formatDuration } from './mockData';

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
    const timerRef = useRef(null);
    const searchInputRef = useRef(null);

    // Demo-specific state
    const [selectedProducts, setSelectedProducts] = useState([]);
    const [selectedCrops, setSelectedCrops] = useState([]);
    const [demoNotes, setDemoNotes] = useState('');

    useEffect(() => {
        if (isDemoActive) {
            timerRef.current = setInterval(() => setTimer(prev => prev + 1), 1000);
        } else {
            clearInterval(timerRef.current);
        }
        return () => clearInterval(timerRef.current);
    }, [isDemoActive]);

    const handleStartDemo = useCallback(() => {
        // Check if geolocation is supported
        if (!navigator.geolocation) {
            alert('⚠️ GPS Not Supported\n\nYour browser does not support location services. Please use a modern browser to start a demo.');
            return;
        }

        // Request GPS permission and location
        navigator.geolocation.getCurrentPosition(
            (position) => {
                // SUCCESS - Only start demo after getting location
                setIsDemoActive(true);
                setStartTime(new Date());
                setEndTime(null);
                setTimer(0);
                setAddedFarmers([]);
                setSelectedProducts([]);
                setSelectedCrops([]);
                setDemoNotes('');
                setCurrentLocation({
                    lat: position.coords.latitude.toFixed(6),
                    lng: position.coords.longitude.toFixed(6),
                    address: 'Current Location'
                });
            },
            (error) => {
                // FAILURE - Don't start demo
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

    const handleEndDemo = () => { setIsDemoActive(false); setEndTime(new Date()); };

    useEffect(() => {
        if (isModal && !isDemoActive) handleStartDemo();
    }, [isModal, isDemoActive, handleStartDemo]);

    const handleSearchFarmer = (e) => {
        const value = e.target.value.replace(/\D/g, '');
        if (value.length > 10) return;
        setSearchTerm(value);
        setSearchResult(null);
        if (value.length === 10) {
            const farmer = MOCK_FARMERS.find(f => f.mobile === value);
            setSearchResult(farmer ? { type: 'match', data: farmer } : { type: 'no-match' });
        }
    };

    const handleAddFromSearch = (farmer) => {
        if (!addedFarmers.find(af => af.id === farmer.id)) {
            setAddedFarmers([...addedFarmers, { ...farmer, time: new Date().toLocaleTimeString() }]);
        }
        setSearchTerm(''); setSearchResult(null); searchInputRef.current?.focus();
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
                        <button onClick={handleEndDemo} className="flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white px-8 py-4 rounded-2xl text-lg font-bold transition-all shadow-xl shadow-rose-200 hover:scale-105 active:scale-95">
                            <Square size={24} fill="currentColor" /> End Demo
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
                                masterProducts={MOCK_PRODUCTS} masterCrops={MOCK_CROPS}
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

                    {/* End Demo Button - Always visible when demo is active */}
                    <div className="flex justify-center pt-4">
                        <button
                            onClick={handleEndDemo}
                            className="flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white px-8 py-4 rounded-2xl text-lg font-bold transition-all shadow-xl shadow-rose-200 hover:scale-105 active:scale-95"
                        >
                            <Square size={24} fill="currentColor" /> End Demo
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
                        initialMobile={searchTerm} onCancel={() => setIsAddFarmerModalOpen(false)}
                        onSubmit={(data) => {
                            setAddedFarmers([...addedFarmers, { ...data, id: Date.now(), time: new Date().toLocaleTimeString() }]);
                            setIsAddFarmerModalOpen(false); setSearchTerm('');
                        }}
                    />
                </div>
            </Modal>
        </div>
    );
};

export default DemoManager;
