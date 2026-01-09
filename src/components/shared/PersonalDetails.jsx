import React, { useRef, useState } from 'react';
import { User, Camera, X, Phone, Smartphone, Mail, Briefcase } from 'lucide-react';
import Input from '../ui/Input';
import { cn } from '../../lib/utils';

/**
 * PersonalDetails - Form section for basic personal information
 * 
 * Handles profile image upload/preview and collects personal details like
 * Name, Father's Name (for Farmers), Designation (for Employees), Mobile, Email, etc.
 * 
 * Features:
 * - Profile image upload with preview and remove functionality
 * - Conditional rendering based on userType (Farmer vs Employee)
 * - Input validation helpers
 * 
 * @component
 * @param {Object} props
 * @param {Object} props.formData - Form data object
 * @param {string} [props.formData.profileImage] - Base64 or URL of profile image
 * @param {string} props.formData.name - Full name
 * @param {string} [props.formData.fatherName] - Father's name (Farmer only)
 * @param {string} [props.formData.designation] - Job title (Employee only)
 * @param {string} props.formData.mobile - Primary mobile number
 * @param {string} [props.formData.whatsapp] - WhatsApp number
 * @param {string} [props.formData.email] - Email address
 * @param {string} [props.formData.gender] - Gender selection
 * @param {Function} props.setFormData - State setter for form data
 * @param {Object} [props.errors={}] - Error messages for fields
 * @param {'farmer'|'employee'} [props.userType='farmer'] - Context for the form
 * @param {boolean} [props.required=false] - Whether fields are required
 * @returns {JSX.Element} PersonalDetails component
 */
const PersonalDetails = ({
    formData,
    setFormData,
    errors = {},
    userType = 'farmer', // 'farmer' or 'employee'
    required = false,
    designationOptions = [],
    showGender = true
}) => {
    const fileInputRef = useRef(null);
    const [previewImage, setPreviewImage] = useState(formData.profileImage || null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewImage(reader.result);
                setFormData(prev => ({ ...prev, profileImage: reader.result, imageFile: file })); // Store raw file
            };
            reader.readAsDataURL(file);
        }
    };

    const removeImage = () => {
        setPreviewImage(null);
        setFormData(prev => ({ ...prev, profileImage: null }));
    };

    const isEmployee = userType === 'employee';
    const labelPrefix = isEmployee ? 'Employee' : 'Kisan';

    return (
        <div className="space-y-8">
            {/* Profile Image Section */}
            <div className="flex flex-col items-center justify-center gap-4 py-4 bg-muted/20 rounded-2xl border-2 border-dashed border-border group hover:border-primary/30 transition-all">
                <div className="relative">
                    <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center overflow-hidden border-4 border-background shadow-lg">
                        {previewImage ? (
                            <img src={previewImage} alt="Profile Preview" className="w-full h-full object-cover" />
                        ) : (
                            <User size={40} className="text-muted-foreground" />
                        )}
                    </div>
                    <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="absolute bottom-0 right-0 p-2 bg-primary text-white rounded-full shadow-lg hover:scale-110 transition-transform"
                    >
                        <Camera size={14} />
                    </button>
                    {previewImage && (
                        <button
                            type="button"
                            onClick={removeImage}
                            className="absolute -top-2 -right-2 p-1 bg-rose-500 text-white rounded-full shadow-lg hover:scale-110 transition-transform"
                        >
                            <X size={12} />
                        </button>
                    )}
                </div>
                <div className="text-center">
                    <p className="text-xs font-bold text-foreground">Profile Image</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">Click camera to upload</p>
                </div>
                <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    accept="image/*"
                    onChange={handleImageChange}
                />
            </div>

            {/* Basic Details Section */}
            <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border">
                    <User size={18} className="text-primary" />
                    <h3 className="font-bold text-sm uppercase tracking-widest text-foreground/80">{labelPrefix} Profile Details</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label={`${labelPrefix} Name`}
                        name="name"
                        placeholder={`e.g. Ram Singh`}
                        required={required}
                        value={formData.name}
                        onChange={handleChange}
                        error={errors.name}
                    />
                    {!isEmployee ? (
                        <Input
                            label="Kisan Father Name"
                            name="fatherName"
                            placeholder="Father's Full Name"
                            required={required}
                            value={formData.fatherName}
                            onChange={handleChange}
                            error={errors.fatherName}
                        />
                    ) : (
                        designationOptions.length > 0 ? (
                            <div className="space-y-1.5">
                                <label className="text-sm font-semibold text-foreground/80 flex items-center gap-2">
                                    <Briefcase size={14} className="text-primary" />
                                    Designation {required && <span className="text-destructive">*</span>}
                                </label>
                                <div className="relative group">
                                    <select
                                        name="designation"
                                        value={formData.designation}
                                        onChange={handleChange}
                                        className={cn(
                                            "w-full bg-background border border-border rounded-lg px-3 py-2 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary appearance-none cursor-pointer placeholder:text-muted-foreground/50 hover:border-primary/50",
                                            errors.designation ? "border-destructive focus:ring-destructive/20 focus:border-destructive" : "border-border"
                                        )}
                                    >
                                        <option value="">Select Designation</option>
                                        {designationOptions.map((opt) => (
                                            <option key={opt} value={opt}>{opt}</option>
                                        ))}
                                    </select>
                                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground/50">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                                    </div>
                                </div>
                                {errors.designation && <p className="text-xs text-destructive font-medium mt-1">{errors.designation}</p>}
                            </div>
                        ) : (
                            <Input
                                label="Designation"
                                name="designation"
                                icon={Briefcase}
                                placeholder="e.g. Sales Officer"
                                required={required}
                                value={formData.designation}
                                onChange={handleChange}
                                error={errors.designation}
                            />
                        )
                    )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label={`${labelPrefix} Mobile Number`}
                        name="mobile"
                        icon={Phone}
                        placeholder="10 digit number"
                        required={required}
                        value={formData.mobile}
                        onChange={(e) => {
                            if (e.target.value.length <= 10 && /^\d*$/.test(e.target.value)) handleChange(e);
                        }}
                        error={errors.mobile}
                    />
                    <Input
                        label="WhatsApp Number"
                        name="whatsapp"
                        icon={Smartphone}
                        placeholder="WhatsApp number"
                        value={formData.whatsapp}
                        onChange={(e) => {
                            if (e.target.value.length <= 10 && /^\d*$/.test(e.target.value)) handleChange(e);
                        }}
                        error={errors.whatsapp}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="Mail Id"
                        name="email"
                        icon={Mail}
                        type="email"
                        placeholder="example@demo.com"
                        value={formData.email}
                        onChange={handleChange}
                        error={errors.email}
                    />
                    {showGender && (
                        <div className="space-y-1.5">
                            <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Gender</label>
                            <div className="flex gap-2 p-1 bg-muted/30 rounded-xl border border-border w-fit">
                                {['Male', 'Female', 'Other'].map(g => (
                                    <button
                                        key={g}
                                        type="button"
                                        onClick={() => setFormData({ ...formData, gender: g })}
                                        className={cn(
                                            "px-4 py-1.5 rounded-lg text-xs font-bold transition-all",
                                            formData.gender === g ? "bg-primary text-white shadow-md" : "text-muted-foreground hover:bg-muted"
                                        )}
                                    >
                                        {g}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PersonalDetails;
