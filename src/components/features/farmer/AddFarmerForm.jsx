import React, { useState } from 'react';
import { User, Phone, MapPin, Layers, Smartphone, ChevronDown, Mail, Camera, X, Plus, Home, Map as MapIcon, Search } from 'lucide-react';
import { cn } from '../../../lib/utils';
import Input from '../../ui/Input';
import SearchableSelect from '../../ui/SearchableSelect';
import MultiSelect from '../../ui/MultiSelect';
import LocationSelector from '../../shared/LocationSelector';
import PersonalDetails from '../../shared/PersonalDetails';
// BankDetails & IdentityDetails Removed
import { useLocationContext } from '../../../context/LocationContext';
import AutoLocationCapture from '../../shared/AutoLocationCapture'; // Import AutoLocationCapture
import { farmerAPI, masterAPI } from '../../../services/api';

// Standardized Select component for this form
const Select = ({ label, icon: Icon, required, options = [], error, ...props }) => (
    <div className="space-y-1.5 text-left">
        <label className="text-sm font-bold text-foreground/80 flex items-center gap-2 uppercase tracking-tight">
            {Icon && <Icon size={14} className="text-primary" />}
            {label} {required && <span className="text-destructive">*</span>}
        </label>
        <div className="relative group">
            <select
                className={cn(
                    "w-full h-12 bg-background border border-border rounded-xl px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all appearance-none cursor-pointer group-hover:border-primary/50",
                    error ? "border-destructive focus:ring-destructive/20 focus:border-destructive" : "border-border"
                )}
                {...props}
            >
                <option value="">Select {label}</option>
                {options.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground/50">
                <ChevronDown size={16} />
            </div>
        </div>
        {error && <p className="text-xs text-destructive font-medium mt-1">{error}</p>}
    </div>
);

/**
 * AddFarmerForm - Comprehensive form for registering new farmers
 * 
 * A multi-section form that handles:
 * 1. Personal Details (via reusable component)
 * 2. Location & Address
 * 3. Farm Information (Land size, Crops, etc.)
 * 4. Identity Details (Aadhar, PAN)
 * 5. Bank Details
 * 
 * Features:
 * - Real-time validation
 * - Location dependent dropdowns
 * - File uploads for profile image
 * - Reusable sub-components integration
 * 
 * @component
 * @param {Object} props
 * @param {Function} props.onSubmit - Callback function when form is successfully submitted
 * @param {Function} props.onCancel - Callback for cancel action
 * @param {string} [props.initialMobile=''] - Pre-filled mobile number
 * @param {Object} [props.initialData=null] - Pre-filled form data (for edit mode)
 * @returns {JSX.Element} AddFarmerForm component
 */
const AddFarmerForm = ({ onSubmit, onCancel, initialMobile = '', initialData = null }) => {
    const [formData, setFormData] = useState({
        name: initialData?.name || '',
        fatherName: initialData?.fatherName || '',
        mobile: initialData?.mobile || initialMobile,
        whatsapp: initialData?.whatsapp || initialData?.mobile || initialMobile,
        email: initialData?.email || '',
        // Gender removed as per API
        pincode: initialData?.pincode || '',
        state: initialData?.state || '',
        district: initialData?.district || '',
        tehsil: initialData?.tehsil || '',
        cityVillage: initialData?.cityVillage || '',
        address: initialData?.address || '',
        selectedCrops: initialData?.selectedCrops || [],
        totalLand: initialData?.totalLand || '',
        // Land Type removed
        // Bank & Identity removed
    });

    const [previewImage] = useState(initialData?.profileImage || null);



    const [crops, setCrops] = useState([]);

    React.useEffect(() => {
        const fetchCrops = async () => {
            try {
                const res = await masterAPI.getAllByType('crop');
                if (res.success) {
                    setCrops((res.data || []).map(c => c.name));
                }
            } catch (error) {
                console.error("Failed to fetch crops", error);
            }
        };
        fetchCrops();
    }, []);

    const [errors, setErrors] = useState({});

    // ... existing MOCK_DATA ...

    const validateField = (name, value) => {
        let error = '';
        switch (name) {
            case 'name':
            case 'fatherName':
                if (!value?.trim()) error = `${name === 'name' ? 'Kisan Name' : 'Father Name'} is required`;
                break;
            case 'mobile':
                if (!value) error = 'Mobile number is required';
                else if (!/^\d{10}$/.test(value)) error = 'Mobile number must be 10 digits';
                break;
            case 'whatsapp':
                if (value && !/^\d{10}$/.test(value)) error = 'WhatsApp number must be 10 digits';
                break;
            case 'pincode':
                if (!value) error = 'Pincode is required';
                else if (!/^\d{6}$/.test(value)) error = 'Pincode must be 6 digits';
                break;
            case 'state':
            case 'district':
            case 'tehsil':
            case 'cityVillage':
                if (!value) error = `${name.charAt(0).toUpperCase() + name.slice(1)} is required`;
                break;
            case 'selectedCrops':
                if (!value || value.length === 0) error = 'At least one crop must be selected';
                break;
            default:
                break;
        }
        return error;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        // Clear error when user types
        setErrors(prev => ({ ...prev, [name]: '' }));

        // Handle location dependent resets
        if (name === 'state') {
            setFormData(prev => ({ ...prev, state: value, district: '', tehsil: '', cityVillage: '' }));
        } else if (name === 'district') {
            setFormData(prev => ({ ...prev, district: value, tehsil: '', cityVillage: '' }));
        } else if (name === 'tehsil') {
            setFormData(prev => ({ ...prev, tehsil: value, cityVillage: '' }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: value
            }));
        }
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        const error = validateField(name, value);
        if (error) {
            setErrors(prev => ({ ...prev, [name]: error }));
        }
    };




    // Location Context Integration
    const { recordLocationUsage } = useLocationContext();
    const [capturedLocation, setCapturedLocation] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        // VALIDATION: Check Geo-Location
        if (!capturedLocation || !capturedLocation.lat) {
            alert("GPS Location is required! Please:\n1. Enable GPS/Location services on your device\n2. Allow location access in browser settings\n3. Click the refresh button to retry capturing location");
            return;
        }

        // Validate all fields
        const newErrors = {};
        Object.keys(formData).forEach(key => {
            const error = validateField(key, formData[key]);
            if (error) newErrors[key] = error;
        });

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            // Scroll to first error?
            return;
        }

        try {
            // Map to API Structure
            // Endpoint: POST {{IP}}/api/farmer/create
            const apiPayload = {
                profileImage: previewImage || "", // Handle image upload if URL available, else empty for now
                farmerName: formData.name,
                farmerFatherName: formData.fatherName,
                mobileNumber: formData.mobile,
                whatsappNumber: formData.whatsapp,
                email: formData.email,
                crops: formData.selectedCrops, // Already array
                sizeOfLand: formData.totalLand, // String or Number
                reference: "Sales Officer", // Static or dynamic if added to form
                referenceId: "", // Static or dynamic
                address: {
                    pincode: formData.pincode,
                    state: formData.state,
                    district: formData.district,
                    city: formData.cityVillage, // Mapping cityVillage to city/village logic? user screenshot had 'city' 'village' separate
                    tehsil: formData.tehsil,
                    village: formData.cityVillage, // Using cityVillage for both for now or split if needed
                    fullAddress: formData.address,
                    lat: capturedLocation.lat, // Adding lat/long to address or root? Screenshot didn't show, but good to keep
                    long: capturedLocation.lng
                }
            };

            console.log('Submitting Farmer API Data...', apiPayload);

            // Record location usage (Live Tracking) - kept internal logic
            recordLocationUsage(formData);

            const formDataToSend = new FormData();

            Object.keys(apiPayload).forEach(key => {
                if (key === 'address') {
                    formDataToSend.append('address', JSON.stringify(apiPayload[key]));
                } else if (key === 'crops') {
                    formDataToSend.append('crops', JSON.stringify(apiPayload[key]));
                } else if (apiPayload[key] !== null && apiPayload[key] !== undefined) {
                    formDataToSend.append(key, apiPayload[key]);
                }
            });

            const response = await farmerAPI.create(formDataToSend);

            if (response.success) {
                alert('Farmer Registered Successfully!');
                onSubmit?.();
            } else {
                throw new Error(response.message || 'Failed to register farmer');
            }

        } catch (error) {
            console.error('Farmer Registration Failed:', error);
            alert('Failed to register farmer. Check console for details.');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-8 py-2 overflow-y-auto max-h-[70vh] px-1 custom-scrollbar">


            <PersonalDetails
                formData={formData}
                setFormData={setFormData}
                errors={errors}
                userType="farmer"
                required={true}
                showGender={false}
            />

            {/* GPS Capture Section (Mandatory) */}
            <div className="space-y-4">
                <AutoLocationCapture
                    label="Current GPS Location (Required)"
                    onCapture={setCapturedLocation}
                />
            </div>

            {/* Section 2: Address & Location */}
            <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border">
                    <MapPin size={18} className="text-primary" />
                    <h3 className="font-bold text-sm uppercase tracking-widest text-foreground/80">Location & Address</h3>
                </div>
                <LocationSelector
                    formData={formData}
                    setFormData={setFormData}
                    errors={errors}
                    showPincode={true}
                    required={true}
                />
                <div className="space-y-1.5">
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                        <Home size={12} className="text-primary/70" />
                        Full Address
                    </label>
                    <textarea
                        name="address"
                        placeholder="Enter complete house address..."
                        className="w-full bg-background border border-border rounded-xl px-4 py-2.5 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary min-h-[80px] resize-none"
                        value={formData.address}
                        onChange={handleChange}
                    />
                </div>
            </div>

            {/* Section 3: Farm & Crops */}
            <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border">
                    <Layers size={18} className="text-primary" />
                    <h3 className="font-bold text-sm uppercase tracking-widest text-foreground/80">Farm Information</h3>
                </div>

                <div className="space-y-2.5">
                    <MultiSelect
                        label="Crops"
                        placeholder="Search and select crops..."
                        options={crops}
                        value={formData.selectedCrops}
                        onChange={(value) => {
                            setFormData(prev => ({ ...prev, selectedCrops: value }));
                            if (value.length > 0) setErrors(prev => ({ ...prev, selectedCrops: '' }));
                        }}
                        required
                        error={errors.selectedCrops}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    <Input
                        label="Total Land Size (Acres)"
                        name="totalLand"
                        type="number"
                        placeholder="e.g. 5"
                        value={formData.totalLand}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={errors.totalLand}
                    />
                </div>
            </div>

            {/* Actions */}
            <div className="pt-6 flex gap-4 border-t border-border sticky bottom-0 bg-background pb-2">
                <button
                    type="button"
                    onClick={onCancel}
                    className="flex-1 px-6 py-3 border border-border rounded-xl font-bold text-muted-foreground hover:bg-muted hover:text-foreground transition-all"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all active:scale-[0.98]"
                >
                    Register Farmer
                </button>
            </div>
        </form>
    );
};

export default AddFarmerForm;
