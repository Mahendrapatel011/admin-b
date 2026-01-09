import React, { useState, useEffect, useCallback } from 'react';
import { MapPin, Clock, RotateCw } from 'lucide-react';

/**
 * useAutoCapture Hook
 * 
 * Custom hook to capture geolocation and current timestamp.
 * 
 * @param {boolean} autoCapture - Whether to capture automatically on mount
 * @returns {Object} - { location, timestamp, loading, error, capture }
 */
export const useAutoCapture = (autoCapture = false) => {
    const [location, setLocation] = useState({ lat: null, lng: null });
    const [timestamp, setTimestamp] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const capture = useCallback(() => {
        setLoading(true);
        setError(null);

        // Capture Timestamp
        const now = new Date();
        const isoString = now.toISOString();
        const readableString = now.toLocaleString();

        // Capture Geolocation
        if (!navigator.geolocation) {
            setError('Geolocation is not supported by your browser');
            setLoading(false);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setLocation({
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                });
                setTimestamp(isoString);
                setLoading(false);
            },
            (err) => {
                setError(`Location Error: ${err.message}`);
                setLoading(false);
                setTimestamp(isoString); // Still set timestamp even if location fails
            },
            { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
        );
    }, []);

    useEffect(() => {
        if (autoCapture) {
            capture();
        }
    }, [autoCapture, capture]);

    return { location, timestamp, loading, error, capture };
};

/**
 * AutoLocationCapture Component
 * 
 * Reusable UI component that displays and captures location & timestamp.
 * 
 * @component
 * @param {Function} onCapture - Callback function receiving ({ lat, lng, timestamp })
 * @param {string} mode - 'full' (visible UI) or 'hidden' (logic only)
 * @param {string} label - Label for the section
 */
const AutoLocationCapture = ({ onCapture, mode = 'full', label = 'Auto-Capture Details' }) => {
    const { location, timestamp, loading, error, capture } = useAutoCapture(true);

    // Sync with parent whenever capture succeeds
    useEffect(() => {
        if (location.lat && location.lng && timestamp) {
            if (onCapture) {
                onCapture({
                    lat: location.lat,
                    lng: location.lng,
                    timestamp: timestamp
                });
            }
        }
    }, [location, timestamp, onCapture]);

    if (mode === 'hidden') return null;

    return (
        <div className="bg-muted/30 p-4 rounded-xl border border-border space-y-3">
            <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-muted-foreground tracking-wider">{label}</span>
                <button
                    onClick={capture}
                    disabled={loading}
                    className="p-1.5 hover:bg-background rounded-lg text-primary transition-colors disabled:opacity-50"
                    title="Refresh Location"
                    type="button"
                >
                    <RotateCw size={14} className={loading ? "animate-spin" : ""} />
                </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-3 bg-background rounded-lg border border-border/50">
                    <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                        <MapPin size={16} />
                    </div>
                    <div className="min-w-0">
                        <p className="text-[10px] font-bold text-muted-foreground uppercase">Location</p>
                        {loading ? (
                            <p className="text-xs font-medium text-foreground animate-pulse">Locating...</p>
                        ) : error ? (
                            <p className="text-[10px] font-bold text-rose-500 truncate" title={error}>Failed</p>
                        ) : (
                            <div className="flex flex-col">
                                <span className="text-xs font-black text-foreground">{location.lat?.toFixed(4) || '---'}</span>
                                <span className="text-[10px] text-muted-foreground">{location.lng?.toFixed(4) || '---'}</span>
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-background rounded-lg border border-border/50">
                    <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                        <Clock size={16} />
                    </div>
                    <div className="min-w-0">
                        <p className="text-[10px] font-bold text-muted-foreground uppercase">Timestamp</p>
                        {loading ? (
                            <p className="text-xs font-medium text-foreground animate-pulse">Syncing...</p>
                        ) : (
                            <div className="flex flex-col">
                                <span className="text-xs font-black text-foreground">
                                    {timestamp ? new Date(timestamp).toLocaleTimeString() : '---'}
                                </span>
                                <span className="text-[10px] text-muted-foreground">
                                    {timestamp ? new Date(timestamp).toLocaleDateString() : '---'}
                                </span>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {error && (
                <p className="text-[10px] text-rose-500 font-medium px-1 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 inline-block" />
                    {error}
                </p>
            )}
        </div>
    );
};

export default AutoLocationCapture;
