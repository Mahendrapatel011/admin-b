import React from 'react';
import MultiSelect from '../../../ui/MultiSelect';
import Textarea from '../../../ui/Textarea';

const ProductTargets = ({ formData, setFormData, errors, handleChange, handleBlur, masterData }) => {
    const isInsecticide = formData.subCategories.includes('Insecticide');
    const isFungicide = formData.subCategories.includes('Fungicide');
    const isHerbicide = formData.subCategories.includes('Herbicide');

    return (
        <div className="space-y-6">
            <Textarea
                label="Product Description *"
                required
                placeholder="Detailed information about the product..."
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
                onBlur={(e) => handleBlur('description', e.target.value)}
                error={errors.description}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <MultiSelect
                    label="Crops (Master Data Integration)"
                    options={masterData.crops}
                    value={formData.crops}
                    onChange={(val) => setFormData({ ...formData, crops: val })}
                />

                {isInsecticide && (
                    <div className="animate-in slide-in-from-top-2 duration-300">
                        <MultiSelect
                            label="Insect Targets"
                            options={masterData.pests.insect}
                            value={formData.insects}
                            onChange={(val) => setFormData({ ...formData, insects: val })}
                        />
                    </div>
                )}

                {isFungicide && (
                    <div className="animate-in slide-in-from-top-2 duration-300">
                        <MultiSelect
                            label="Fungus Targets"
                            options={masterData.pests.fungus}
                            value={formData.fungus}
                            onChange={(val) => setFormData({ ...formData, fungus: val })}
                        />
                    </div>
                )}

                {isHerbicide && (
                    <div className="animate-in slide-in-from-top-2 duration-300">
                        <MultiSelect
                            label="Weed Targets"
                            options={masterData.pests.weed}
                            value={formData.weeds}
                            onChange={(val) => setFormData({ ...formData, weeds: val })}
                        />
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductTargets;
