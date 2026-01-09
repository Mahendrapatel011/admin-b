import React from 'react';
import { Building, CreditCard } from 'lucide-react';
import Input from '../ui/Input';

/**
 * BankDetails - Form section for capturing bank and payment information
 * 
 * Collects bank account number, IFSC code, and UPI ID.
 * Used in both Farmer and Employee registration forms.
 * 
 * @component
 * @param {Object} props
 * @param {Object} props.formData - Form data object containing bank fields
 * @param {string} props.formData.bankAccountNumber - Bank account number
 * @param {string} props.formData.ifscCode - Bank IFSC code
 * @param {string} props.formData.upiId - UPI ID (e.g., example@upi)
 * @param {Function} props.setFormData - State setter for form data
 * @param {Object} [props.errors={}] - Error messages for fields
 * @param {boolean} [props.required=false] - Whether fields are required
 * @returns {JSX.Element} BankDetails component
 */
const BankDetails = ({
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
                <Building size={18} className="text-primary" />
                <h3 className="font-bold text-sm uppercase tracking-widest text-foreground/80">Bank & Payment Details</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                    label="Bank Account Number"
                    name="bankAccountNumber"
                    placeholder="Enter account number"
                    required={required}
                    value={formData.bankAccountNumber}
                    onChange={handleChange}
                    error={errors.bankAccountNumber}
                />
                <Input
                    label="IFSC Code"
                    name="ifscCode"
                    placeholder="e.g. SBIN0001234"
                    required={required}
                    value={formData.ifscCode}
                    onChange={handleChange}
                    error={errors.ifscCode}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                    label="UPI ID (PhonePe / GPay)"
                    name="upiId"
                    icon={CreditCard}
                    placeholder="example@ybl"
                    required={required}
                    value={formData.upiId}
                    onChange={handleChange}
                    error={errors.upiId}
                />
            </div>
        </div>
    );
};

export default BankDetails;
