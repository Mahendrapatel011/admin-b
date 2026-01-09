import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Square, Timer, Users, Clock, History } from 'lucide-react';

// Components
import Modal from '../../components/ui/Modal';
import AddFarmerForm from '../../components/features/farmer/AddFarmerForm';
import WorkSessionStatus from './components/WorkSessionStatus';
import FarmerSelector from '../../components/features/farmer/shared/FarmerSelector';
import WorkInteractionLog from './components/WorkInteractionLog';
import WorkCompletionSummary from './components/WorkCompletionSummary';
import LocationSelector from './components/LocationSelector';

// Mock Data & Helpers
import { MOCK_FARMERS, MOCK_LOCATION, formatDuration } from './mockData';

const VisitManager = ({ isModal = false, onClose = () => { } }) => {
    const [isVisitActive, setIsVisitActive] = useState(false);
    const [startTime, setStartTime] = useState(null);
    const [endTime, setEndTime] = useState(null);
    const [currentLocation, setCurrentLocation] = useState(null);
    const [manualLocation, setManualLocation] = useState({ state: '', district: '', tehsil: '', village: '' });
    const [visitNotes, setVisitNotes] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [addedFarmers, setAddedFarmers] = useState([]);
    const [isAddFarmerModalOpen, setIsAddFarmerModalOpen] = useState(false);
    const [timer, setTimer] = useState(0);
    const [searchResult, setSearchResult] = useState(null);
    const timerRef = useRef(null);
    const searchInputRef = useRef(null);

    useEffect(() => {
        if (isVisitActive) {
            timerRef.current = setInterval(() => setTimer(prev => prev + 1), 1000);
        } else {
            clearInterval(timerRef.current);
        }
        return () => clearInterval(timerRef.current);
    }, [isVisitActive]);

    const handleStartVisit = useCallback(() => {
        // Check if geolocation is supported
        if (!navigator.geolocation) {
            alert('⚠️ GPS Not Supported\n\nYour browser does not support location services. Please use a modern browser to start a visit.');
            return;
        }

        // Request GPS permission and location
        navigator.geolocation.getCurrentPosition(
            (position) => {
                // SUCCESS - Only start visit after getting location
                setIsVisitActive(true);
                setStartTime(new Date());
                setEndTime(null);
                setTimer(0);
                setAddedFarmers([]);
                setCurrentLocation({
                    lat: position.coords.latitude.toFixed(6),
                    lng: position.coords.longitude.toFixed(6),
                    address: 'Current Location'
                });
            },
            (error) => {
                // FAILURE - Don't start visit
                console.error('Location error:', error);

                let errorMessage = '⚠️ GPS Permission Required\n\n';
                if (error.code === 1) {
                    errorMessage += 'You denied location access. Please enable GPS permission in your browser settings to start a visit.';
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

    const handleEndVisit = () => {
        setIsVisitActive(false);
        setEndTime(new Date());
    };

    useEffect(() => {
        if (isModal && !isVisitActive) handleStartVisit();
    }, [isModal, isVisitActive, handleStartVisit]);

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
        setSearchTerm('');
        setSearchResult(null);
        searchInputRef.current?.focus();
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">Field Visit Manager</h1>
                    <p className="text-muted-foreground">Track your field activities and farmer interactions in real-time.</p>
                </div>
                {!isVisitActive ? (
                    <button onClick={handleStartVisit} className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-2xl text-lg font-bold transition-all shadow-xl shadow-primary/20 hover:scale-105 active:scale-95">
                        <Play size={24} fill="currentColor" /> Start New Visit
                    </button>
                ) : (
                    <button onClick={handleEndVisit} className="flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white px-8 py-4 rounded-2xl text-lg font-bold transition-all shadow-xl shadow-rose-200 hover:scale-105 active:scale-95">
                        <Square size={24} fill="currentColor" /> End Visit
                    </button>
                )}
            </div>

            {isVisitActive && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in zoom-in-95 duration-300">
                    <div className="lg:col-span-1 space-y-6">
                        <WorkSessionStatus timer={timer} startTime={startTime} currentLocation={currentLocation} sessionType="Visit" />
                        <LocationSelector
                            onLocationChange={setManualLocation}
                            initialLocation={manualLocation}
                        />

                        {/* Visit Notes/Description */}
                        <div className="bg-card border border-border rounded-xl p-4 space-y-3">
                            <label className="text-xs font-bold text-muted-foreground uppercase">Visit Description / Notes</label>
                            <textarea
                                value={visitNotes}
                                onChange={(e) => setVisitNotes(e.target.value)}
                                placeholder="Enter visit details, observations, or notes..."
                                rows={4}
                                className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none placeholder:text-muted-foreground/50"
                            />
                        </div>

                        <FarmerSelector
                            searchTerm={searchTerm}
                            onSearchChange={handleSearchFarmer}
                            searchResult={searchResult}
                            onSelect={handleAddFromSearch}
                            onRegister={() => { setSearchResult(null); setIsAddFarmerModalOpen(true); }}
                            contextName="Visit"
                        />
                    </div>
                    <WorkInteractionLog
                        addedFarmers={addedFarmers}
                        onRemoveFarmer={(idx) => setAddedFarmers(addedFarmers.filter((_, i) => i !== idx))}
                        interactionTitle="Farmers Interaction"
                    />
                </div>
            )}

            {!isVisitActive && endTime && (
                <WorkCompletionSummary
                    onDismiss={() => { setEndTime(null); if (isModal) onClose(); }}
                    sessionTypeName="Visit"
                    summaryData={[
                        { label: 'Total Time', value: formatDuration(timer), icon: Timer },
                        { label: 'Farmers Met', value: addedFarmers.length, icon: Users },
                        { label: 'Start Time', value: startTime?.toLocaleTimeString(), icon: Clock },
                        { label: 'End Time', value: endTime?.toLocaleTimeString(), icon: History }
                    ]}
                />
            )}

            <Modal isOpen={isAddFarmerModalOpen} onClose={() => setIsAddFarmerModalOpen(false)} title="Register New Farmer" maxWidth="max-w-2xl">
                <div className="p-2 space-y-6">
                    <AddFarmerForm
                        initialMobile={searchTerm || searchResult?.data?.mobile}
                        onCancel={() => setIsAddFarmerModalOpen(false)}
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

export default VisitManager;
