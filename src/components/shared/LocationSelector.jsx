import React from 'react';
import SearchableSelect from '../ui/SearchableSelect';
import MultiSelect from '../ui/MultiSelect';
import Input from '../ui/Input';
import { LOCATION_DATA } from '../../constants/locationData';
import { MapPin } from 'lucide-react';

/**
 * LocationSelector - Hierarchical location selection component
 * 
 * Provides cascading dropdowns for selecting location hierarchy:
 * State → District → Tehsil → City/Village
 * 
 * Features:
 * - Automatic clearing of dependent fields when parent changes
 * - Support for single or multiple village selection
 * - Optional pincode input
 * - Error state handling for each field
 * - Searchable dropdowns for better UX
 * 
 * @component
 * @param {Object} props
 * @param {Object} props.formData - Form data object containing location fields
 * @param {string} props.formData.state - Selected state
 * @param {string} props.formData.district - Selected district
 * @param {string} props.formData.tehsil - Selected tehsil
 * @param {string|string[]} props.formData.cityVillage - Selected village(s)
 * @param {string} [props.formData.pincode] - Pincode (if showPincode is true)
 * @param {Function} props.setFormData - State setter function for formData
 * @param {Object} [props.errors={}] - Error messages for each field
 * @param {boolean} [props.isMultiVillage=false] - Allow multiple village selection
 * @param {boolean} [props.showPincode=false] - Show pincode input field
 * @param {boolean} [props.required=false] - Mark all fields as required
 * @returns {JSX.Element} Location selector component
 * 
 * @example
 * <LocationSelector
 *   formData={formData}
 *   setFormData={setFormData}
 *   errors={errors}
 *   isMultiVillage={false}
 *   showPincode={true}
 *   required={true}
 * />
 */
const LocationSelector = ({
    formData,
    setFormData,
    errors = {},
    isMultiVillage = false,
    showPincode = true, // Default to true as per new requirement
    required = false
}) => {
    const [loading, setLoading] = React.useState(false);
    const [postOfficeOptions, setPostOfficeOptions] = React.useState([]);
    const [apiError, setApiError] = React.useState('');

    // Postal API Lookup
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

                    // Extract unique post office names
                    const offices = [...new Set(details.map(item => item.Name))];
                    setPostOfficeOptions(offices);

                    setFormData(prev => ({
                        ...prev,
                        pincode: pincode,
                        state: state,
                        district: district,
                        // Optional: can autofill tehsil if Block data is consistent
                        tehsil: firstMatch.Block !== 'NA' ? firstMatch.Block : prev.tehsil,
                        postOffice: '', // Reset post office on new pincode
                        cityVillage: '', // Reset manual village/area input
                        villages: [] // Reset multi-select villages if applicable
                    }));
                }
            } else {
                setApiError('Invalid Pincode or data not found');
                setPostOfficeOptions([]);
                setFormData(prev => ({ ...prev, state: '', district: '', tehsil: '', postOffice: '', cityVillage: '', villages: [], pincode: pincode }));
            }
        } catch (err) {
            setApiError('Error fetching pincode details');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handlePincodeChange = (e) => {
        const value = e.target.value;

        // Allow only numbers and max 6 digits
        if (!/^\d*$/.test(value) || value.length > 6) return;

        // Update pincode field
        setFormData(prev => ({ ...prev, pincode: value }));

        if (value.length === 6) {
            fetchPincodeDetails(value);
        } else {
            // Reset if incomplete
            setApiError('');
            if (value.length === 0) {
                setPostOfficeOptions([]);
            }
        }
    };

    const handleLocationChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // This function is now less relevant as cityVillage is a manual input,
    // but kept for backward compatibility if `isMultiVillage` was used for something else.
    const handleVillageChange = (value) => {
        setFormData(prev => ({ ...prev, villages: value }));
    };

    return (
        <div className="space-y-4 w-full">
            {/* Row 1: Pincode */}
            <div className="w-full">
                <div className="relative">
                    <Input
                        label="Pin Code"
                        name="pincode"
                        placeholder="Enter 6 digit pincode"
                        required={required}
                        maxLength={6}
                        value={formData.pincode}
                        onChange={handlePincodeChange}
                        error={errors.pincode || apiError}
                    />
                    {loading && (
                        <div className="absolute right-3 top-[38px] w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                    )}
                </div>
            </div>

            {/* Row 2: State & District (Auto-filled & Disabled) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <SearchableSelect
                    label="State"
                    name="state"
                    value={formData.state}
                    options={formData.state ? [formData.state] : []}
                    onChange={() => { }} // Disabled
                    required={required}
                    error={errors.state}
                    disabled={true}
                    placeholder={loading ? "Fetching..." : (formData.state || "Auto-fills from Pincode")}
                />
                <SearchableSelect
                    label="District"
                    name="district"
                    value={formData.district}
                    options={formData.district ? [formData.district] : []}
                    onChange={() => { }} // Disabled
                    required={required}
                    error={errors.district}
                    disabled={true}
                    placeholder={loading ? "Fetching..." : (formData.district || "Auto-fills from Pincode")}
                />
            </div>

            {/* Row 3: Post Office & Village/Area (Manual) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Post Office Dropdown */}
                <SearchableSelect
                    label="Post Office"
                    name="postOffice"
                    value={formData.postOffice}
                    options={postOfficeOptions}
                    onChange={handleLocationChange}
                    required={required}
                    error={errors.postOffice}
                    placeholder={loading ? "Loading..." : "Select Post Office"}
                />

                {/* Village / Area Manual Input */}
                {/* The `isMultiVillage` prop is now interpreted as allowing multiple manual entries if needed,
                    but for a single input field, it defaults to a standard Input.
                    If multi-select for manual entries is desired, a tagging input or similar would be needed.
                    For now, `cityVillage` is a single manual text input. */}
                <Input
                    label="Village / Area (Manual)"
                    name="cityVillage"
                    placeholder="Enter specific Village / Area"
                    value={formData.cityVillage} // Mapping manual input to cityVillage
                    onChange={handleLocationChange}
                    required={required}
                    error={errors.cityVillage}
                />
            </div>

            {/* Row 4: Tehsil */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                    label="Tehsil (Optional)"
                    name="tehsil"
                    placeholder="Enter Tehsil"
                    value={formData.tehsil}
                    onChange={handleLocationChange}
                    error={errors.tehsil}
                    required={false}
                />
            </div>
        </div>
    );
};

export default LocationSelector;
