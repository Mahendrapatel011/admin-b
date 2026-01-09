import React from 'react';
import { Image as ImageIcon } from 'lucide-react';
import Modal from '../../../components/ui/Modal';


const ProductDetailModal = ({ isOpen, onClose, product }) => {
    if (!product) return null;

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Product Details"
            maxWidth="max-w-3xl"
        >
            <div className="space-y-6">
                <div className="flex flex-col md:flex-row gap-6">
                    <div className="w-full md:w-48 h-48 rounded-xl overflow-hidden bg-muted flex items-center justify-center border border-border text-muted-foreground/40">
                        {product.image ? (
                            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                        ) : (
                            <ImageIcon size={48} />
                        )}
                    </div>
                    <div className="flex-1 space-y-4">
                        <div>
                            <h2 className="text-2xl font-black text-foreground">{product.name}</h2>
                            <p className="text-lg text-primary font-bold">{product.hindiName}</p>
                        </div>
                        <div className="p-3 bg-muted/50 rounded-xl border border-border/50">
                            <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest mb-2">Consolidated Catalog</p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {product.skus.map((s, i) => (
                                    <div key={i} className="bg-background p-3 rounded-lg border border-border shadow-sm">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-sm font-black text-foreground">{s.unit}</span>
                                        </div>
                                        <div className="space-y-1">
                                            <div className="flex items-center justify-between">
                                                <span className="text-[10px] text-muted-foreground font-semibold">MRP:</span>
                                                <span className="text-xs font-bold text-foreground">₹{s.mrp}</span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-[10px] text-muted-foreground font-semibold">Selling Price:</span>
                                                <span className="text-xs font-bold text-primary">₹{s.price}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Product Information Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="p-3 bg-muted/50 rounded-xl border border-border/50">
                        <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest mb-1">HSN / SAC Code</p>
                        <p className="text-sm font-black">{product.hsnCode || 'N/A'}</p>
                    </div>
                    <div className="p-3 bg-muted/50 rounded-xl border border-border/50">
                        <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest mb-1">Product Category</p>
                        <p className="text-sm font-black">{product.category}</p>
                    </div>
                    <div className="p-3 bg-muted/50 rounded-xl border border-border/50">
                        <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest mb-1">Product SubCategory</p>
                        <p className="text-sm font-black">{product.subCategory?.join(', ') || 'N/A'}</p>
                    </div>
                    <div className="p-3 bg-muted/50 rounded-xl border border-border/50">
                        <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest mb-1">Technical Name</p>
                        <p className="text-sm font-black">{product.technical}</p>
                    </div>
                </div>

                {/* Product Description */}
                <div className="p-5 bg-card rounded-2xl border border-border italic text-sm text-foreground/70 leading-relaxed shadow-inner">
                    <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest mb-2 not-italic">Product Description</p>
                    <span className="text-primary font-black not-italic mr-2 font-mono">"</span>
                    {product.description}
                    <span className="text-primary font-black not-italic ml-1 font-mono">"</span>
                </div>

                {/* Target Crops */}
                {
                    product.crops && product.crops.length > 0 && (
                        <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                            <p className="text-[10px] text-emerald-700 font-black uppercase tracking-widest mb-3">Target Crops</p>
                            <div className="flex flex-wrap gap-2">
                                {product.crops.map((crop, i) => (
                                    <span key={i} className="px-3 py-1.5 bg-emerald-100 text-emerald-700 rounded-lg text-xs font-bold border border-emerald-200">
                                        {crop}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )
                }

                {/* Pest Control - Insects */}
                {
                    product.insects && product.insects.length > 0 && (
                        <div className="p-4 bg-rose-50 rounded-2xl border border-rose-100">
                            <p className="text-[10px] text-rose-700 font-black uppercase tracking-widest mb-3">Target Insects</p>
                            <div className="flex flex-wrap gap-2">
                                {product.insects.map((insect, i) => (
                                    <span key={i} className="px-3 py-1.5 bg-rose-100 text-rose-700 rounded-lg text-xs font-bold border border-rose-200">
                                        {insect}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )
                }

                {/* Pest Control - Fungus */}
                {
                    product.fungus && product.fungus.length > 0 && (
                        <div className="p-4 bg-orange-50 rounded-2xl border border-orange-100">
                            <p className="text-[10px] text-orange-700 font-black uppercase tracking-widest mb-3">Target Fungus</p>
                            <div className="flex flex-wrap gap-2">
                                {product.fungus.map((f, i) => (
                                    <span key={i} className="px-3 py-1.5 bg-orange-100 text-orange-700 rounded-lg text-xs font-bold border border-orange-200">
                                        {f}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )
                }

                {/* Pest Control - Weeds */}
                {
                    product.weeds && product.weeds.length > 0 && (
                        <div className="p-4 bg-purple-50 rounded-2xl border border-purple-100">
                            <p className="text-[10px] text-purple-700 font-black uppercase tracking-widest mb-3">Target Weeds</p>
                            <div className="flex flex-wrap gap-2">
                                {product.weeds.map((weed, i) => (
                                    <span key={i} className="px-3 py-1.5 bg-purple-100 text-purple-700 rounded-lg text-xs font-bold border border-purple-200">
                                        {weed}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )
                }

                {/* Schemas */}
                {
                    product.schemas && product.schemas.active && (
                        <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                            <p className="text-[10px] text-blue-700 font-black uppercase tracking-widest mb-2">Certification / Schema</p>
                            <p className="text-sm font-bold text-blue-700">{product.schemas.type}</p>
                        </div>
                    )
                }

                {/* Social Media Links */}
                {
                    product.socialLinks && product.socialLinks.length > 0 && (
                        <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                            <p className="text-[10px] text-indigo-700 font-black uppercase tracking-widest mb-3">Social Media Links</p>
                            <div className="flex flex-wrap gap-2">
                                {product.socialLinks.map((link, i) => (
                                    <a
                                        key={i}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-3 py-1.5 bg-indigo-100 text-indigo-700 rounded-lg text-xs font-bold border border-indigo-200 hover:bg-indigo-200 transition-colors"
                                    >
                                        {link.platform}
                                    </a>
                                ))}
                            </div>
                        </div>
                    )
                }

                {/* Product Images */}
                {product.images && product.images.length > 0 && (
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <p className="text-[10px] text-slate-700 font-black uppercase tracking-widest mb-3">Product Images</p>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                            {product.images.map((img, i) => (
                                <div key={i} className="aspect-video rounded-lg overflow-hidden border border-slate-200 bg-white">
                                    <img src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover" />
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Product Label PDF */}
                {product.pdfLabel && (
                    <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100">
                        <p className="text-[10px] text-amber-700 font-black uppercase tracking-widest mb-2">Product Label PDF</p>
                        <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-amber-200">
                            <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center text-amber-600">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                    <polyline points="14 2 14 8 20 8"></polyline>
                                    <line x1="16" y1="13" x2="8" y2="13"></line>
                                    <line x1="16" y1="17" x2="8" y2="17"></line>
                                    <polyline points="10 9 9 9 8 9"></polyline>
                                </svg>
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-bold text-foreground">{product.pdfLabel}</p>
                                <p className="text-xs text-muted-foreground">Product Label Document</p>
                            </div>
                            <button className="px-4 py-2 bg-amber-600 text-white rounded-lg text-xs font-bold hover:bg-amber-700 transition-colors">
                                Download
                            </button>
                        </div>
                    </div>
                )}
            </div >
        </Modal >
    );
};

export default ProductDetailModal;
