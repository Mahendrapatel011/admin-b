import React, { useState, useEffect } from 'react';
import { User, Smartphone, Mail, Briefcase, MapPin, CreditCard, Building, Info, ChevronDown, Users, Globe, Phone } from 'lucide-react';
import { cn } from '../../../lib/utils';
import MultiSelect from '../../ui/MultiSelect';
import Input from '../../ui/Input';
import PersonalDetails from '../../shared/PersonalDetails';
import LocationSelector from '../../shared/LocationSelector';
import BankDetails from '../../shared/BankDetails';
import IdentityDetails from '../../shared/IdentityDetails';
import { employeeAPI, designationAPI } from '../../../services/api';
import { useLocationContext } from '../../../context/LocationContext';

const Select = ({ label, icon: Icon, required, options = [], error, ...props }) => (
    <div className="space-y-1.5">
        <label className="text-sm font-semibold text-foreground/80 flex items-center gap-2">
            {Icon && <Icon size={14} className="text-primary" />}
            {label} {required && <span className="text-destructive">*</span>}
        </label>
        <div className="relative group">
            <select
                className={cn(
                    "w-full bg-background border border-border rounded-lg px-3 py-2 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary appearance-none cursor-pointer",
                    "placeholder:text-muted-foreground/50 hover:border-primary/50",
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

const Section = ({ title, icon: Icon, children, className }) => (
    <div className={cn("space-y-4 pt-4 border-t border-border mt-6 first:mt-0 first:border-0 first:pt-0", className)}>
        <div className="flex items-center gap-2 mb-4">
            <Icon size={18} className="text-primary" />
            <h3 className="font-bold text-base tracking-tight">{title}</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {children}
        </div>
    </div>
);

const EmployeeForm = ({ mode = 'full', role, onSubmit, initialData }) => {
    const { recordLocationUsage } = useLocationContext();
    const [designations, setDesignations] = useState([]);
    const [isLoadingDesignations, setIsLoadingDesignations] = useState(true);

    const [formData, setFormData] = useState(initialData || {
        name: '',
        fatherName: '',
        mobile: '',
        whatsapp: '',
        email: '',
        designation: role || '',
        state: '',
        district: '',
        tehsil: '',
        cityVillage: '',
        address: '',
        pincode: '',
        aadharNumber: '',
        panNumber: '',
        bankAccountNumber: '',
        ifscCode: '',
        upiId: '',
        reportingManager: '',
        operatingState: '',
        operatingDistricts: [],
        operatingTehsils: []
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        loadDesignations();
    }, []);

    const loadDesignations = async () => {
        console.log("🔄 Loading designations from API...");
        setIsLoadingDesignations(true);
        try {
            const response = await designationAPI.getAll();
            console.log("📦 Designation API Response:", response);
            if (response.success) {
                console.log(`✅ Loaded ${response.data?.length || 0} designations`);
                setDesignations(response.data || []);
            } else {
                console.warn("⚠️ API returned success:false");
                setDesignations([]);
            }
        } catch (error) {
            console.error("❌ Failed to load designations:", error);
            setDesignations([]);
        } finally {
            setIsLoadingDesignations(false);
            console.log("🏁 Designation loading complete");
        }
    };

    const validateField = (name, value) => {
        let error = '';
        switch (name) {
            case 'name':
                if (!value?.trim()) error = 'Employee Name is required';
                break;
            case 'mobile':
                if (!value) error = 'Mobile number is required';
                else if (!/^\d{10}$/.test(value)) error = 'Mobile number must be 10 digits';
                break;
            case 'email':
                if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = 'Invalid email address';
                break;
            case 'designation':
                if (!value) error = 'Designation is required';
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
            case 'address':
                if (!value?.trim()) error = 'Full address is required';
                break;
            case 'aadharNumber':
                if (value && !/^\d{12}$/.test(value)) error = 'Aadhar number must be 12 digits';
                break;
            case 'panNumber':
                if (value && !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(value)) error = 'Invalid PAN format (e.g. ABCDE1234F)';
                break;
            case 'ifscCode':
                if (value && !/^[A-Z]{4}0[A-Z0-9]{6}$/.test(value)) error = 'Invalid IFSC format (e.g. SBIN0001234)';
                break;
            default:
                break;
        }
        return error;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setErrors(prev => ({ ...prev, [name]: '' })); // Clear error on change
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        const error = validateField(name, value);
        if (error) {
            setErrors(prev => ({ ...prev, [name]: error }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (isSubmitting) {
            console.log("⚠️ Form already submitting, ignoring duplicate request");
            return;
        }

        const newErrors = {};
        Object.keys(formData).forEach(key => {
            const error = validateField(key, formData[key]);
            if (error) newErrors[key] = error;
        });

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            const firstErrorField = document.querySelector('.text-destructive');
            if (firstErrorField) firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
        }

        setIsSubmitting(true);

        try {
            const apiFormData = new FormData();
            apiFormData.append('name', formData.name);
            apiFormData.append('designation', formData.designation || role || 'Sales Officer');
            apiFormData.append('mobileNo', formData.mobile);
            apiFormData.append('whatsappNo', formData.whatsapp);
            apiFormData.append('mailId', formData.email);
            apiFormData.append('gender', formData.gender || 'Male');

            const locationData = {
                pincode: formData.pincode,
                state: formData.state,
                district: formData.district,
                tehsil: formData.tehsil,
                address: formData.address
            };
            apiFormData.append('location', JSON.stringify(locationData));

            apiFormData.append('adharNo', formData.aadharNumber);
            apiFormData.append('panNo', formData.panNumber);
            apiFormData.append('accountNo', formData.bankAccountNumber);
            apiFormData.append('ifscCode', formData.ifscCode);
            apiFormData.append('upild', formData.upiId);

            if (formData.imageFile) {
                apiFormData.append('image', formData.imageFile);
            }

            recordLocationUsage({
                state: formData.state,
                district: formData.district,
                tehsil: formData.tehsil,
                cityVillage: formData.cityVillage,
                pincode: formData.pincode
            });

            console.log('Submitting Employee Registration...', formData.designation);
            const response = await employeeAPI.registerSalesOfficer(apiFormData);
            console.log('✅ Registration Success:', response);
            alert('Employee Registered Successfully!');

            if (onSubmit) onSubmit(formData);

            setTimeout(() => window.location.reload(), 500);
        } catch (error) {
            console.error('❌ Registration Failed:', error);
            console.error('Error Response:', error.response?.data);

            let errorMessage = 'An error occurred';

            if (error.response?.status === 409) {
                errorMessage = 'Employee with this Email or Mobile Number already exists!';
            } else if (error.response?.status === 400) {
                errorMessage = error.response?.data?.message || 'Invalid data. Please check all fields.';
            } else if (error.response?.data?.message) {
                errorMessage = error.response.data.message;
            } else if (error.message) {
                errorMessage = error.message;
            }

            alert('Registration Failed: ' + errorMessage);
            setIsSubmitting(false);
        }
    };

    const isSimplified = mode === 'simplified';

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {isLoadingDesignations ? (
                <div className="text-center py-4">
                    <p className="text-muted-foreground">Loading designations...</p>
                </div>
            ) : (
                <PersonalDetails
                    formData={formData}
                    setFormData={setFormData}
                    errors={errors}
                    userType="employee"
                    required={true}
                    designationOptions={designations.map(d => d.name)}
                />
            )}


            {!isSimplified && (
                <>
                    <Section title="Residential Location" icon={MapPin}>
                        <div className="md:col-span-2">
                            <LocationSelector
                                formData={formData}
                                setFormData={setFormData}
                                errors={errors}
                                showPincode={true}
                                required={true}
                            />
                        </div>
                        <div className="md:col-span-2">
                            <Input
                                label="Full Address"
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                required
                                placeholder="Enter complete home address"
                                error={errors.address}
                            />
                        </div>
                    </Section>

                    <IdentityDetails
                        formData={formData}
                        setFormData={setFormData}
                        errors={errors}
                        required={true}
                    />

                    <BankDetails
                        formData={formData}
                        setFormData={setFormData}
                        errors={errors}
                        required={true}
                    />
                </>
            )}

            <div className="pt-6 border-t border-border bg-muted/20 -mx-6 px-6 pb-2 rounded-b-2xl">
                <div className="bg-primary/5 p-4 rounded-lg flex items-start gap-4 mb-6">
                    <div className="p-2 bg-primary/10 rounded-full text-primary">
                        <Info size={16} />
                    </div>
                    <div>
                        <p className="text-xs font-semibold text-primary/80 uppercase tracking-wider mb-1">Access Info</p>
                        <p className="text-sm text-foreground/70 leading-relaxed">
                            Login ID: <span className="font-bold text-foreground">{formData.email || 'Employee Mail ID'}</span><br />
                            Default Password: <span className="font-bold text-foreground">123456</span>
                        </p>
                    </div>
                </div>

                <div className="flex gap-3 justify-end">
                    <button
                        type="button"
                        onClick={() => window.location.reload()} // Simplified cancel for now
                        className="px-6 py-2.5 rounded-lg border border-border text-sm font-semibold hover:bg-muted transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`px-8 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 active:scale-[0.98] ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                        {isSubmitting ? 'Registering...' : (initialData ? 'Update Profile' : 'Create Profile')}
                    </button>
                </div>
            </div>
        </form>
    );
};

export default EmployeeForm;
