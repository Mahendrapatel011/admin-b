import React from 'react';
import { Box } from 'lucide-react';
import { cn } from '../../../../lib/utils';
import MultiSelect from '../../../ui/MultiSelect';
import { Section } from './ProductBasicInfo';

const ProductCategorization = ({ formData, errors, handleChange, handleBlur, masterData }) => {
    return (
        <Section title="Categorization" icon={Box}>
            <div className="space-y-1.5 text-left">
                <label className="text-sm font-semibold text-foreground/80">Product Category <span className="text-destructive">*</span></label>
                <select
                    required
                    className={cn(
                        "w-full bg-background border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 appearance-none",
                        errors.category
                            ? "border-destructive focus:ring-destructive/20 focus:border-destructive"
                            : "border-border focus:ring-primary/20 focus:border-primary"
                    )}
                    value={formData.category}
                    onChange={(e) => handleChange('category', e.target.value)}
                >
                    <option value="">Select Category</option>
                    {masterData.categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                {errors.category && <p className="text-xs text-destructive font-medium">{errors.category}</p>}
            </div>

            <MultiSelect
                label="Product SubCategory (Multiple)"
                required
                options={formData.category ? masterData.subCategories[formData.category] : []}
                value={formData.subCategories}
                onChange={(val) => handleChange('subCategories', val)}
                error={errors.subCategories}
                disabled={!formData.category}
            />

            <div className="space-y-1.5 text-left">
                <label className="text-sm font-semibold text-foreground/80">Technical Name <span className="text-destructive">*</span></label>
                <div className="relative group">
                    <input
                        list="technicals-list"
                        className={cn(
                            "w-full bg-background border rounded-lg px-4 py-2 text-sm transition-all focus:outline-none focus:ring-2",
                            errors.technicalName
                                ? "border-destructive focus:ring-destructive/20 focus:border-destructive"
                                : "border-border focus:ring-primary/20 focus:border-primary"
                        )}
                        placeholder="Select or type technical name"
                        value={formData.technicalName}
                        onChange={(e) => handleChange('technicalName', e.target.value)}
                        onBlur={(e) => handleBlur('technicalName', e.target.value)}
                    />
                    <datalist id="technicals-list">
                        {masterData.technicals.map(t => <option key={t} value={t} />)}
                    </datalist>
                </div>
                {errors.technicalName && <p className="text-xs text-destructive font-medium">{errors.technicalName}</p>}
            </div>
        </Section>
    );
};

export default ProductCategorization;
