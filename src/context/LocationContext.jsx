import React, { createContext, useContext, useState, useEffect } from 'react';

const LocationContext = createContext();

export const useLocationContext = () => {
    const context = useContext(LocationContext);
    if (!context) {
        throw new Error('useLocationContext must be used within a LocationProvider');
    }
    return context;
};

export const LocationProvider = ({ children }) => {
    // Initial state from localStorage or empty array
    const [locations, setLocations] = useState(() => {
        try {
            const savedLocations = localStorage.getItem('location_registry');
            return savedLocations ? JSON.parse(savedLocations) : [];
        } catch (error) {
            console.error('Error loading locations from localStorage:', error);
            return [];
        }
    });

    // Save to localStorage whenever locations change
    useEffect(() => {
        try {
            localStorage.setItem('location_registry', JSON.stringify(locations));
        } catch (error) {
            console.error('Error saving locations to localStorage:', error);
        }
    }, [locations]);

    // Helper to generate a unique key for a location
    // Matches on: State + District + Tehsil + Village/City + Pincode
    // Explicitly ignores: Full Address / Street / House No
    const generateLocationKey = (data) => {
        const state = (data.state || '').trim().toLowerCase();
        const district = (data.district || '').trim().toLowerCase();
        const tehsil = (data.tehsil || '').trim().toLowerCase();

        // Handle variations in village/city field name (some forms might use cityVillage, others village, or name)
        const village = (data.cityVillage || data.village || data.name || '').trim().toLowerCase();

        const pincode = (data.pincode || '').trim();

        return `${state}|${district}|${tehsil}|${village}|${pincode}`;
    };

    /**
     * Records usage of a location.
     * If location exists, increments count.
     * If not, adds new location.
     * @param {Object} locationData - Object containing address fields
     */
    const recordLocationUsage = (locationData) => {
        const key = generateLocationKey(locationData);

        setLocations(prevLocations => {
            const existingIndex = prevLocations.findIndex(loc => generateLocationKey(loc) === key);

            if (existingIndex >= 0) {
                // Location exists, increment count
                const updatedLocations = [...prevLocations];
                updatedLocations[existingIndex] = {
                    ...updatedLocations[existingIndex],
                    count: (updatedLocations[existingIndex].count || 0) + 1,
                    lastUsed: new Date().toISOString()
                };
                return updatedLocations;
            } else {
                // New location, add to registry
                // Normalize field names for consistency
                const newLocation = {
                    id: Date.now().toString(), // Simple ID generation
                    state: locationData.state || '',
                    district: locationData.district || '',
                    tehsil: locationData.tehsil || '',
                    // Standardization: use 'name' as the primary label for the village/area in the list
                    name: locationData.cityVillage || locationData.village || locationData.name || '',
                    village: locationData.cityVillage || locationData.village || '', // Keep original field too if needed
                    postOffice: locationData.postOffice || '',
                    pincode: locationData.pincode || '',
                    status: 'Active',
                    count: 1,
                    firstAdded: new Date().toISOString(),
                    lastUsed: new Date().toISOString()
                };
                return [...prevLocations, newLocation];
            }
        });
    };

    /**
     * Admin function to manually add/update/delete locations if needed
     * (Methods from original LocationList can be moved here if we want full centralization, 
     * but for now we focus on the "Live Tracking" requirement)
     */
    const updateLocationStatus = (id) => {
        setLocations(prev => prev.map(item =>
            item.id === id ? { ...item, status: item.status === 'Active' ? 'Blocked' : 'Active' } : item
        ));
    };

    const deleteLocation = (id) => {
        setLocations(prev => prev.filter(item => item.id !== id));
    };

    const value = {
        locations,
        recordLocationUsage,
        updateLocationStatus,
        deleteLocation
    };

    return (
        <LocationContext.Provider value={value}>
            {children}
        </LocationContext.Provider>
    );
};
