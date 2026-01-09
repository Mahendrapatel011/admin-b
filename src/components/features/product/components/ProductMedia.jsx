import React from 'react';
import { Image, FileText, Upload, X, Trash2 } from 'lucide-react';

const ProductMedia = ({ images, pdfLabel, setPdfLabel, handleImageUpload, removeImage }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Images */}
            <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/50">
                    <Image size={18} className="text-primary" />
                    <h3 className="font-bold text-lg text-foreground">Product Images</h3>
                </div>
                <div className="border-2 border-dashed border-border rounded-xl p-6 text-center hover:border-primary/50 transition-colors cursor-pointer relative group">
                    <input
                        type="file"
                        multiple
                        accept="image/*"
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        onChange={handleImageUpload}
                    />
                    <Upload className="mx-auto mb-2 text-muted-foreground group-hover:text-primary" />
                    <p className="text-sm text-muted-foreground">Unlimited images. Click or drag to upload.</p>
                </div>
                {images.length > 0 && (
                    <div className="grid grid-cols-4 gap-2">
                        {images.map((img, i) => (
                            <div key={i} className="relative group aspect-square rounded-lg border border-border overflow-hidden bg-muted">
                                <img
                                    src={URL.createObjectURL(img)}
                                    alt=""
                                    className="w-full h-full object-cover"
                                />
                                <button
                                    onClick={() => removeImage(i)}
                                    className="absolute top-1 right-1 p-1 bg-destructive text-destructive-foreground rounded-full scale-0 group-hover:scale-100 transition-transform"
                                >
                                    <X size={10} />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* PDF Label */}
            <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/50">
                    <FileText size={18} className="text-primary" />
                    <h3 className="font-bold text-lg text-foreground">Product Label PDF</h3>
                </div>
                {!pdfLabel ? (
                    <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer relative group">
                        <input
                            type="file"
                            accept=".pdf"
                            className="absolute inset-0 opacity-0 cursor-pointer"
                            onChange={(e) => setPdfLabel(e.target.files[0])}
                        />
                        <FileText className="mx-auto mb-2 text-muted-foreground group-hover:text-primary" />
                        <p className="text-sm text-muted-foreground">Upload label PDF</p>
                    </div>
                ) : (
                    <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <FileText className="text-primary" />
                            <div>
                                <p className="text-sm font-semibold truncate max-w-[200px]">{pdfLabel.name}</p>
                                <p className="text-[10px] text-muted-foreground">{(pdfLabel.size / 1024).toFixed(1)} KB</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setPdfLabel(null)}
                            className="p-1.5 hover:bg-destructive/10 text-destructive rounded-lg"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductMedia;
