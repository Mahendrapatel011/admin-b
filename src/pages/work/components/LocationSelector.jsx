import React, { useState } from 'react';
import { MapPin } from 'lucide-react';

// Mock location hierarchy data
const LOCATION_DATA = {
    states: [],
    districts: {},
    tehsils: {}
};

const LocationSelector = ({ onLocationChange, initialLocation = {} }) => {
    // Local state for the form within this selector
    const [formData, setFormData] = useState({
        pincode: initialLocation.pincode || '',
        state: initialLocation.state || '',
        district: initialLocation.district || '',
        tehsil: initialLocation.tehsil || '',
        postOffice: initialLocation.postOffice || '',
        village: initialLocation.village || '',
        address: initialLocation.address || ''
    });

    const [loading, setLoading] = useState(false);
    const [postOfficeOptions, setPostOfficeOptions] = useState([]);
    const [apiError, setApiError] = useState('');

    const fetchPincodeDetails = async (pincode) => {
        setLoading(true);
        setApiError('');
        try {
            const response = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);
            const data = await response.json();

            if (data && data[0] && data[0].Status === 'Success') {
                const details = data[0].PostOffice;
                if (details && details.length > 0) {
                    const firstMatch = details[0];
                    const state = firstMatch.State;
                    const district = firstMatch.District;

                    const offices = [...new Set(details.map(item => item.Name))];
                    setPostOfficeOptions(offices);

                    const newFormData = {
                        ...formData,
                        pincode: pincode,
                        state: state,
                        district: district,
                        tehsil: firstMatch.Block !== 'NA' ? firstMatch.Block : formData.tehsil,
                        postOffice: '',
                        village: ''
                    };
                    setFormData(newFormData);
                    onLocationChange(newFormData);
                }
            } else {
                setApiError('Invalid Pincode');
                setPostOfficeOptions([]);
            }
        } catch (err) {
            setApiError('Fetch Error');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handlePincodeChange = (e) => {
        const value = e.target.value;
        if (!/^\d*$/.test(value) || value.length > 6) return;

        const newFormData = { ...formData, pincode: value };
        setFormData(newFormData);

        if (value.length === 6) {
            fetchPincodeDetails(value);
        } else {
            setApiError('');
            if (value.length === 0) setPostOfficeOptions([]);
        }
        onLocationChange(newFormData);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        const newFormData = { ...formData, [name]: value };
        setFormData(newFormData);
        onLocationChange(newFormData);
    };

    return (
        <div className="bg-card border border-border rounded-xl p-4 space-y-4">
            <div className="flex items-center gap-2 mb-3">
                <MapPin size={16} className="text-primary" />
                <h4 className="text-sm font-bold text-foreground">Location Details</h4>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {/* Pincode */}
                <div className="space-y-1.5 relative">
                    <label className="text-xs font-bold text-muted-foreground uppercase">Pin Code</label>
                    <input
                        type="text"
                        name="pincode"
                        value={formData.pincode}
                        onChange={handlePincodeChange}
                        placeholder="Enter 6 digit pincode"
                        maxLength={6}
                        className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    />
                    {loading && (
                        <div className="absolute right-3 top-[28px] w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                    )}
                    {apiError && <p className="text-xs text-destructive mt-1">{apiError}</p>}
                </div>

                {/* State & District */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-muted-foreground uppercase">State</label>
                        <input
                            type="text"
                            value={formData.state}
                            disabled
                            placeholder={loading ? "Fetching..." : "Auto-filled"}
                            className="w-full bg-muted/50 border border-border rounded-lg px-3 py-2 text-sm text-foreground/70 cursor-not-allowed"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-muted-foreground uppercase">District</label>
                        <input
                            type="text"
                            value={formData.district}
                            disabled
                            placeholder={loading ? "Fetching..." : "Auto-filled"}
                            className="w-full bg-muted/50 border border-border rounded-lg px-3 py-2 text-sm text-foreground/70 cursor-not-allowed"
                        />
                    </div>
                </div>

                {/* Post Office & Village */}
                <div className="grid grid-cols-2 gap-4">
                    {/* Post Office Dropdown */}
                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-muted-foreground uppercase">Post Office</label>
                        <select
                            name="postOffice"
                            value={formData.postOffice}
                            onChange={handleChange}
                            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary"
                        >
                            <option value="">Select Post Office</option>
                            {postOfficeOptions.map(opt => (
                                <option key={opt} value={opt}>{opt}</option>
                            ))}
                        </select>
                    </div>
                    {/* Village Manual Input */}
                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-muted-foreground uppercase">Village / Area (Manual)</label>
                        <input
                            type="text"
                            name="village"
                            value={formData.village}
                            onChange={handleChange}
                            placeholder="Enter specific Village/Area"
                            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary"
                        />
                    </div>
                </div>

                {/* Tehsil & Address */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-muted-foreground uppercase">Tehsil (Optional)</label>
                        <input
                            type="text"
                            name="tehsil"
                            value={formData.tehsil}
                            onChange={handleChange}
                            placeholder="Enter Tehsil"
                            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-muted-foreground uppercase">Address (Max 20 words)</label>
                        <textarea
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="Address details..."
                            rows={1}
                            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LocationSelector;


