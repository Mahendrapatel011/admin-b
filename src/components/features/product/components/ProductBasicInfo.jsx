import React from 'react';
import { Info } from 'lucide-react';
import Input from '../../../ui/Input';

const Section = ({ title, icon: Icon, children }) => (
    <div className="space-y-4 pt-6 first:pt-0">
        <div className="flex items-center gap-2 pb-2 border-b border-border/50">
            {Icon && <Icon size={18} className="text-primary" />}
            <h3 className="font-bold text-lg tracking-tight text-foreground">{title}</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {children}
        </div>
    </div>
);

const ProductBasicInfo = ({ formData, errors, handleChange, handleBlur }) => {
    return (
        <Section title="Basic Information" icon={Info}>
            <Input
                label="Product ID"
                readOnly
                value={formData.productId}
                className="bg-muted/50 cursor-not-allowed"
            />
            <Input
                label="Product Name"
                required
                placeholder="Enter English name"
                value={formData.productName}
                onChange={(e) => handleChange('productName', e.target.value)}
                onBlur={(e) => handleBlur('productName', e.target.value)}
                error={errors.productName}
            />
            <Input
                label="Hindi Name"
                required
                placeholder="उत्पाद का नाम"
                value={formData.hindiName}
                onChange={(e) => handleChange('hindiName', e.target.value)}
                onBlur={(e) => handleBlur('hindiName', e.target.value)}
                error={errors.hindiName}
            />
            <Input
                label="HSN / SAC Code"
                placeholder="Enter 6-8 digit HSN code"
                value={formData.hsnCode}
                onChange={(e) => handleChange('hsnCode', e.target.value)}
                onBlur={(e) => handleBlur('hsnCode', e.target.value)}
                error={errors.hsnCode}
                maxLength={8}
            />
        </Section>
    );
};

export default ProductBasicInfo;
export { Section };
