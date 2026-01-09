import React from 'react';
import { CreditCard, ShieldCheck } from 'lucide-react';
import Input from '../ui/Input';

/**
 * IdentityDetails - Form section for government identity documents
 * 
 * Collects Aadhar Number and PAN Number with validation hooks.
 * 
 * @component
 * @param {Object} props
 * @param {Object} props.formData - Form data object containing identity fields
 * @param {string} props.formData.aadharNumber - 12-digit Aadhar number
 * @param {string} props.formData.panNumber - 10-character PAN number
 * @param {Function} props.setFormData - State setter for form data
 * @param {Object} [props.errors={}] - Error messages for fields
 * @param {boolean} [props.required=false] - Whether fields are required
 * @returns {JSX.Element} IdentityDetails component
 */
const IdentityDetails = ({
    formData,
    setFormData,
    errors = {},
    required = false
}) => {
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-border">
                <ShieldCheck size={18} className="text-primary" />
                <h3 className="font-bold text-sm uppercase tracking-widest text-foreground/80">Government Identity Details</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                    label="Aadhar Number"
                    name="aadharNumber"
                    placeholder="12 digit Aadhar number"
                    maxLength={12}
                    required={required}
                    value={formData.aadharNumber}
                    onChange={(e) => {
                        if (e.target.value.length <= 12 && /^\d*$/.test(e.target.value)) handleChange(e);
                    }}
                    error={errors.aadharNumber}
                />
                <Input
                    label="PAN Number"
                    name="panNumber"
                    icon={CreditCard}
                    placeholder="e.g. ABCDE1234F"
                    maxLength={10}
                    required={required}
                    value={formData.panNumber}
                    onChange={(e) => {
                        const val = e.target.value.toUpperCase();
                        if (val.length <= 10) setFormData(prev => ({ ...prev, panNumber: val }));
                    }}
                    error={errors.panNumber}
                />
            </div>
        </div>
    );
};

export default IdentityDetails;
