import React from 'react';
import { FlaskConical, Package, Wheat } from 'lucide-react';
import MultiSelect from '../../../components/ui/MultiSelect';

const DemoConfigSection = ({
    selectedProducts,
    setSelectedProducts,
    selectedCrops,
    setSelectedCrops,
    demoNotes,
    setDemoNotes,
    masterProducts,
    masterCrops
}) => {
    return (
        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
            <h3 className="font-bold flex items-center gap-2 text-sm uppercase tracking-wider text-muted-foreground mb-4">
                <FlaskConical size={16} className="text-primary" />
                Demo Configuration
            </h3>

            <div className="space-y-4">
                {/* Product Selection */}
                <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground uppercase flex items-center gap-2">
                        <Package size={12} /> Select Products
                    </label>
                    <MultiSelect
                        options={masterProducts.map(p => `${p.name} (${p.category})`)}
                        value={selectedProducts}
                        onChange={setSelectedProducts}
                        placeholder="Search and select products..."
                    />
                </div>

                {/* Crop Selection */}
                <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground uppercase flex items-center gap-2">
                        <Wheat size={12} /> Select Crops
                    </label>
                    <MultiSelect
                        options={masterCrops.map(c => `${c.name} (${c.cropDays} days)`)}
                        value={selectedCrops}
                        onChange={setSelectedCrops}
                        placeholder="Search and select crops..."
                    />
                </div>

                {/* Demo Notes */}
                <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground uppercase">Demo Notes</label>
                    <textarea
                        value={demoNotes}
                        onChange={(e) => setDemoNotes(e.target.value)}
                        placeholder="Add notes about this demo..."
                        className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all min-h-[80px] resize-none"
                    />
                </div>
            </div>
        </div>
    );
};

export default DemoConfigSection;
