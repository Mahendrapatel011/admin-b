import React, { useState } from 'react';
import { productAPI, categoryAPI, subCategoryAPI, skuAPI, masterAPI } from '../../../services/api';

import ProductBasicInfo from './components/ProductBasicInfo';
import ProductCategorization from './components/ProductCategorization';
import ProductMedia from './components/ProductMedia';
import ProductTargets from './components/ProductTargets';
import ProductSkuPricing from './components/ProductSkuPricing';
import ProductSocialLinks from './components/ProductSocialLinks';
import { Loader2 } from 'lucide-react';

const ProductForm = ({ product, onSuccess }) => {
    const [dynamicMasterData, setDynamicMasterData] = useState({
        categories: [],
        subCategories: {},
        technicals: [],
        crops: [],
        insects: [],
        fungus: [],
        weeds: [],
        skus: []
    });
    const [isLoadingData, setIsLoadingData] = useState(true);

    React.useEffect(() => {
        const loadMasterData = async () => {
            try {
                const [catsRes, subCatsRes, skusRes, cropsRes, insectsRes, fungusRes, weedsRes, technicalsRes] = await Promise.all([
                    categoryAPI.getAll(),
                    subCategoryAPI.getAll(),
                    skuAPI.getAll(),
                    masterAPI.getAllByType('crop'),
                    masterAPI.getAllByType('insect'),
                    masterAPI.getAllByType('fungus'),
                    masterAPI.getAllByType('weed'),
                    masterAPI.getAllByType('technical')
                ]);

                // Categories
                const cats = Array.isArray(catsRes.data || catsRes) ? (catsRes.data || catsRes) : [];
                const catNames = cats.map(c => c.categorie || c.name || c.categoryName).filter(Boolean);

                // SubCategories
                const subCats = Array.isArray(subCatsRes.data || subCatsRes) ? (subCatsRes.data || subCatsRes) : [];
                const subCatMap = {};
                subCats.forEach(sc => {
                    const parent = sc.categorie || sc.category || sc.parentCategory;
                    const name = sc.subCategorie || sc.name || sc.subCategoryName;
                    if (parent && name) {
                        if (!subCatMap[parent]) subCatMap[parent] = [];
                        subCatMap[parent].push(name);
                    }
                });

                // Technicals
                const technicals = (technicalsRes.data || []).map(t => t.name);

                // SKUs
                const skusRaw = Array.isArray(skusRes.data || skusRes) ? (skusRes.data || skusRes) : [];
                const formattedSkus = skusRaw.map(s => ({
                    id: s._id || s.id,
                    label: `${s.amount} ${s.unit} - ${s.packing}`
                }));

                setDynamicMasterData({
                    categories: catNames,
                    subCategories: subCatMap,
                    technicals,
                    crops: (cropsRes.data || []).map(c => c.name),
                    insects: (insectsRes.data || []).map(i => i.name),
                    fungus: (fungusRes.data || []).map(f => f.name),
                    weeds: (weedsRes.data || []).map(w => w.name),
                    skus: formattedSkus
                });
            } catch (e) {
                console.error("Master Data Load Error", e);
            } finally {
                setIsLoadingData(false);
            }
        };
        loadMasterData();
    }, []);

    const [formData, setFormData] = useState(() => (product ? {
        productId: product.sku,
        category: product.category,
        subCategories: product.subCategory || [],
        productName: product.name,
        hindiName: product.hindiName,
        technicalName: product.technical || '',
        description: product.description || '',
        hsnCode: product.hsnCode || '',
        crops: product.crops || [],
        insects: product.insects || [],
        fungus: product.fungus || [],
        weeds: product.weeds || [],
        skus: product.skus.map(s => ({ ...s, id: Math.random() })) || [{ id: Date.now(), unit: '', mrp: '', basePrice: '', gst: '', gstAmount: '', totalAmount: '' }],
        socialLinks: product.socialLinks || []
    } : {
        productId: 'PRD-' + Math.floor(1000 + Math.random() * 9000),
        category: '',
        subCategories: [],
        productName: '',
        hindiName: '',
        technicalName: '',
        description: '',
        hsnCode: '',
        crops: [],
        insects: [],
        fungus: [],
        weeds: [],
        skus: [{ id: Date.now(), unit: '', mrp: '', basePrice: '', gst: '', gstAmount: '', totalAmount: '' }],
        socialLinks: []
    }));

    const [errors, setErrors] = useState({});
    const [images, setImages] = useState([]);
    const [pdfLabel, setPdfLabel] = useState(null);

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
    };

    const handleBlur = (field, value) => {
        let error = '';
        if (['productName', 'hindiName', 'category', 'technicalName', 'description'].includes(field) && !value?.trim()) {
            error = `${field.replace(/([A-Z])/g, ' $1').toLowerCase()} is required`;
        } else if (field === 'subCategories' && (!value || value.length === 0)) {
            error = 'at least one sub-category is required';
        } else if (field === 'hsnCode' && value && !/^\d{6,8}$/.test(value)) {
            error = 'HSN Code must be 6-8 digits';
        }
        if (error) setErrors(prev => ({ ...prev, [field]: error.charAt(0).toUpperCase() + error.slice(1) }));
    };

    const validateForm = () => {
        const newErrors = {};
        const required = ['productName', 'hindiName', 'category', 'technicalName', 'description'];
        required.forEach(field => { if (!formData[field]?.trim()) newErrors[field] = 'Required'; });
        if (formData.subCategories.length === 0) newErrors.subCategories = 'Required';

        const skuErrors = {};
        formData.skus.forEach(sku => {
            if (!sku.unit.trim()) skuErrors[sku.id] = { ...skuErrors[sku.id], unit: 'Required' };
            if (!sku.mrp) skuErrors[sku.id] = { ...skuErrors[sku.id], mrp: 'Required' };
            if (!sku.basePrice) skuErrors[sku.id] = { ...skuErrors[sku.id], basePrice: 'Required' };
            if (!sku.gst) skuErrors[sku.id] = { ...skuErrors[sku.id], gst: 'Required' };
        });
        if (Object.keys(skuErrors).length > 0) newErrors.skus = skuErrors;

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (validateForm()) {
            try {
                const apiData = new FormData();

                apiData.append('productCategory', formData.category);
                apiData.append('productSubCategory', formData.subCategories.join(', '));
                apiData.append('productName', formData.productName);
                apiData.append('hindiName', formData.hindiName);
                apiData.append('technicalName', formData.technicalName);
                apiData.append('productDescription', formData.description);
                apiData.append('hsnSacCode', formData.hsnCode);

                apiData.append('pricing', JSON.stringify({
                    mrpWithGst: formData.skus[0]?.mrp,
                    amountWithGst: formData.skus[0]?.basePrice
                }));
                apiData.append('crops', JSON.stringify(formData.crops));
                apiData.append('skuPacking', JSON.stringify(formData.skus));
                apiData.append('insect', JSON.stringify(formData.insects));
                apiData.append('fungiside', JSON.stringify(formData.fungus));
                apiData.append('weed', JSON.stringify(formData.weeds));
                apiData.append('socialMediaVideoLinks', JSON.stringify(formData.socialLinks));

                if (images.length > 0) {
                    images.forEach(img => apiData.append('productImages', img));
                }
                if (pdfLabel) {
                    apiData.append('productLabelPdf', pdfLabel);
                }

                console.log('Submitting Product API Data...');

                if (product) {
                    await productAPI.update(product.id || product._id || formData.productId, apiData);
                    alert('Product Updated Successfully!');
                } else {
                    await productAPI.create(apiData);
                    alert('Product Created Successfully!');
                }

                if (onSuccess) onSuccess();

            } catch (error) {
                console.error('API Submission Failed:', error);
                alert(`Failed to ${product ? 'update' : 'create'} product. Check console for details.`);
            }
        } else {
            const firstError = document.querySelector('.border-destructive');
            if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    };

    const handleAddSku = () => setFormData(prev => ({ ...prev, skus: [...prev.skus, { id: Date.now(), unit: '', mrp: '', basePrice: '', gst: '', gstAmount: '', totalAmount: '' }] }));
    const handleRemoveSku = (id) => formData.skus.length > 1 && setFormData(prev => ({ ...prev, skus: prev.skus.filter(s => s.id !== id) }));
    const handleSkuChange = (id, field, value) => {
        setFormData(prev => ({
            ...prev,
            skus: prev.skus.map(s => {
                if (s.id !== id) return s;

                const updatedSku = { ...s, [field]: value };

                if (field === 'basePrice' || field === 'gst') {
                    const priceNum = parseFloat(field === 'basePrice' ? value : s.basePrice) || 0;
                    const gstNum = parseFloat(field === 'gst' ? value : s.gst) || 0;

                    const gstAmount = (priceNum * gstNum) / 100;
                    updatedSku.gstAmount = gstAmount.toFixed(2);
                    updatedSku.totalAmount = (priceNum + gstAmount).toFixed(2);
                }

                return updatedSku;
            })
        }));
    };

    const handleImageUpload = (e) => setImages(prev => [...prev, ...Array.from(e.target.files)]);
    const removeImage = (index) => setImages(prev => prev.filter((_, i) => i !== index));

    const handleSocialLinkChange = (id, field, value) => setFormData(prev => ({ ...prev, socialLinks: prev.socialLinks.map(l => l.id === id ? { ...l, [field]: value } : l) }));
    const handleAddSocialLink = () => formData.socialLinks.length < 6 && setFormData(prev => ({ ...prev, socialLinks: [...prev.socialLinks, { id: Date.now(), platform: '', url: '' }] }));
    const handleRemoveSocialLink = (id) => setFormData(prev => ({ ...prev, socialLinks: prev.socialLinks.filter(l => l.id !== id) }));

    if (isLoadingData) {
        return (
            <div className="flex flex-col items-center justify-center p-12 space-y-4">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
                <p className="text-muted-foreground font-medium">Loading Master Data...</p>
            </div>
        );
    }

    return (
        <form className="space-y-10" onSubmit={handleSubmit}>
            <ProductBasicInfo formData={formData} errors={errors} handleChange={handleChange} handleBlur={handleBlur} />
            <ProductCategorization formData={formData} errors={errors} handleChange={handleChange} handleBlur={handleBlur} masterData={dynamicMasterData} />

            <ProductMedia
                images={images} setImages={setImages}
                pdfLabel={pdfLabel} setPdfLabel={setPdfLabel}
                handleImageUpload={handleImageUpload} removeImage={removeImage}
            />

            <ProductTargets
                formData={formData} setFormData={setFormData}
                errors={errors} handleChange={handleChange} handleBlur={handleBlur}
                masterData={dynamicMasterData}
            />

            <ProductSkuPricing
                skus={formData.skus} errors={errors.skus}
                handleAddSku={handleAddSku} handleRemoveSku={handleRemoveSku} handleSkuChange={handleSkuChange}
                masterData={dynamicMasterData}
            />

            <ProductSocialLinks
                links={formData.socialLinks}
                handleSocialLinkChange={handleSocialLinkChange}
                handleAddSocialLink={handleAddSocialLink}
                handleRemoveSocialLink={handleRemoveSocialLink}
            />

            <div className="pt-8 flex justify-end gap-3 sticky bottom-0 bg-background/80 backdrop-blur-sm py-4 border-t border-border z-20">
                <button type="button" className="px-6 py-2.5 border border-border rounded-xl text-sm font-bold hover:bg-muted transition-colors">
                    Save as Draft
                </button>
                <button type="submit" className="px-8 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-bold hover:bg-primary/90 transition-all shadow-xl shadow-primary/20">
                    {product ? 'Save Changes' : 'Publish Product'}
                </button>
            </div>
        </form>
    );
};

export default ProductForm;