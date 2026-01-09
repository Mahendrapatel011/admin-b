import React from 'react';
import { Box, Plus, Trash2, IndianRupee, Percent } from 'lucide-react';
import { cn } from '../../../../lib/utils';
import Input from '../../../ui/Input';

const ProductSkuPricing = ({ skus, errors, handleAddSku, handleRemoveSku, handleSkuChange, masterData }) => {
    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-border/50">
                <div className="flex items-center gap-2">
                    <Box size={18} className="text-primary" />
                    <h3 className="font-bold text-lg text-foreground">SKU (Unit) & Packing</h3>
                </div>
                <button
                    type="button"
                    onClick={handleAddSku}
                    className="flex items-center gap-2 text-primary hover:bg-primary/5 px-3 py-1.5 rounded-lg text-sm font-semibold transition-all"
                >
                    <Plus size={16} />
                    Add More SKU
                </button>
            </div>

            <div className="space-y-3">
                {skus.map((sku) => (
                    <div key={sku.id} className="p-6 bg-muted/30 rounded-3xl relative group border border-border/50 hover:border-primary/20 transition-all space-y-6">
                        {/* Remove Button for the entire SKU card */}
                        <button
                            type="button"
                            onClick={() => handleRemoveSku(sku.id)}
                            disabled={skus.length === 1}
                            className="absolute top-4 right-4 h-8 w-8 flex items-center justify-center bg-rose-50 text-rose-600 hover:bg-rose-500 hover:text-white rounded-full transition-all disabled:opacity-0 disabled:pointer-events-none border border-rose-100"
                            title="Remove SKU"
                        >
                            <Trash2 size={14} />
                        </button>

                        {/* Row 1: Product Basics */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="space-y-1.5 text-left">
                                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/80">
                                    Unit / Packing <span className="text-destructive font-black">*</span>
                                </label>
                                <select
                                    required
                                    className={cn(
                                        "w-full bg-background border rounded-xl px-4 py-2.5 text-sm font-black focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary appearance-none cursor-pointer",
                                        errors?.[sku.id]?.unit ? "border-destructive" : "border-border"
                                    )}
                                    value={sku.unit}
                                    onChange={(e) => handleSkuChange(sku.id, 'unit', e.target.value)}
                                >
                                    <option value="">Select SKU</option>
                                    {masterData.skus.map(s => (
                                        <option key={s.id} value={s.label}>{s.label}</option>
                                    ))}
                                </select>
                                {errors?.[sku.id]?.unit && (
                                    <p className="text-[10px] font-bold text-destructive italic uppercase tracking-tighter mt-1">{errors[sku.id].unit}</p>
                                )}
                            </div>

                            <Input
                                label="MRP (GST incl.) *"
                                prefix={IndianRupee}
                                type="number"
                                placeholder="0.00"
                                value={sku.mrp}
                                onChange={(e) => handleSkuChange(sku.id, 'mrp', e.target.value)}
                                error={errors?.[sku.id]?.mrp}
                                labelClassName="text-[10px] uppercase font-black tracking-widest text-muted-foreground"
                                className="px-4 py-2.5 rounded-xl border-border"
                            />

                            <Input
                                label="Price (without GST) *"
                                prefix={IndianRupee}
                                type="number"
                                placeholder="0.00"
                                value={sku.basePrice}
                                onChange={(e) => handleSkuChange(sku.id, 'basePrice', e.target.value)}
                                error={errors?.[sku.id]?.basePrice}
                                labelClassName="text-[10px] uppercase font-black tracking-widest text-muted-foreground"
                                className="px-4 py-2.5 rounded-xl border-border"
                            />
                        </div>

                        {/* Row 2: Tax Breakdown */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-border/10">
                            <div className="space-y-1.5">
                                <div className="flex items-center justify-between">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/80">
                                        GST % <span className="text-destructive font-black">*</span>
                                    </label>
                                    {sku.gst && (
                                        <div className="flex gap-2">
                                            <span className="text-[8px] font-black text-primary uppercase bg-primary/10 px-2 py-0.5 rounded-full">CGST: {parseFloat(sku.gst) / 2}%</span>
                                            <span className="text-[8px] font-black text-primary uppercase bg-primary/10 px-2 py-0.5 rounded-full">SGST: {parseFloat(sku.gst) / 2}%</span>
                                        </div>
                                    )}
                                </div>
                                <Input
                                    prefix={Percent}
                                    type="number"
                                    placeholder="GST %"
                                    value={sku.gst}
                                    onChange={(e) => handleSkuChange(sku.id, 'gst', e.target.value)}
                                    error={errors?.[sku.id]?.gst}
                                    className="pt-0 px-4 py-2.5 rounded-xl"
                                />
                            </div>

                            <Input
                                label="GST AMOUNT *"
                                prefix={IndianRupee}
                                type="number"
                                placeholder="0.00"
                                value={sku.gstAmount}
                                readOnly
                                className="bg-muted/10 font-black text-primary px-4 py-2.5 rounded-xl"
                                labelClassName="text-[10px] uppercase font-black tracking-widest text-muted-foreground"
                            />

                            <Input
                                label="TOTAL AMOUNT"
                                prefix={IndianRupee}
                                type="number"
                                placeholder="0.00"
                                value={sku.totalAmount}
                                readOnly
                                className="bg-primary/5 border-primary/20 font-black text-primary px-4 py-2.5 rounded-xl"
                                labelClassName="text-[10px] uppercase font-black tracking-widest text-primary"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductSkuPricing;
