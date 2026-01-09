import React, { useState } from 'react';
import { Save, Building2, Mail, Phone, MapPin, Globe } from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';

const GeneralSettings = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        brandName: 'Samraddhi Admin',
        tagline: 'Empowering Agriculture',
        supportEmail: 'support@samraddhi.com',
        contactNumber: '+91 98765 43210',
        website: 'www.samraddhi.com',
        address: '123, Krishi Bhavan, Indore, Madhya Pradesh - 452001'
    });

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSave = () => {
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            alert('Settings saved successfully!');
        }, 1000);
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <PageHeader
                title="General Settings"
                description="Manage your company profile and branding information."
                actions={[
                    {
                        label: isLoading ? "Saving..." : "Save Changes",
                        icon: Save,
                        onClick: handleSave,
                        variant: "primary",
                        disabled: isLoading
                    }
                ]}
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Brand Information */}
                <div className="lg:col-span-2 space-y-6">
                    <Card title="Company Information" icon={Building2}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input
                                label="Brand Name"
                                placeholder="Enter brand name"
                                value={formData.brandName}
                                onChange={(e) => handleChange('brandName', e.target.value)}
                                icon={Building2}
                            />
                            <Input
                                label="Tagline"
                                placeholder="Enter company tagline"
                                value={formData.tagline}
                                onChange={(e) => handleChange('tagline', e.target.value)}
                                icon={Globe}
                            />
                            <div className="md:col-span-2">
                                <Input
                                    label="Official Website"
                                    placeholder="https://example.com"
                                    value={formData.website}
                                    onChange={(e) => handleChange('website', e.target.value)}
                                    icon={Globe}
                                />
                            </div>
                        </div>
                    </Card>

                    <Card title="Contact Details" icon={Phone}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input
                                label="Support Email"
                                type="email"
                                placeholder="support@example.com"
                                value={formData.supportEmail}
                                onChange={(e) => handleChange('supportEmail', e.target.value)}
                                icon={Mail}
                            />
                            <Input
                                label="Contact Number"
                                type="tel"
                                placeholder="+91 98765 43210"
                                value={formData.contactNumber}
                                onChange={(e) => handleChange('contactNumber', e.target.value)}
                                icon={Phone}
                            />
                            <div className="md:col-span-2">
                                <label className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2.5">
                                    <div className="flex items-center gap-2">
                                        <MapPin size={14} />
                                        Office Address
                                    </div>
                                </label>
                                <textarea
                                    className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all min-h-[100px] resize-none"
                                    placeholder="Enter full office address"
                                    value={formData.address}
                                    onChange={(e) => handleChange('address', e.target.value)}
                                />
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Preview Card */}
                <div className="lg:col-span-1">
                    <div className="bg-primary/5 border border-primary/10 rounded-2xl p-6 sticky top-6">
                        <h3 className="text-sm font-black text-primary uppercase tracking-wider mb-4">Live Preview</h3>
                        <div className="bg-white rounded-xl border border-border shadow-sm p-6 space-y-4">
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-2">
                                <Building2 size={32} />
                            </div>
                            <div className="text-center">
                                <h4 className="text-lg font-black text-foreground">{formData.brandName || 'Brand Name'}</h4>
                                <p className="text-sm text-muted-foreground">{formData.tagline || 'Company Tagline'}</p>
                            </div>
                            <div className="border-t border-border border-dashed my-4"></div>
                            <div className="space-y-3">
                                <div className="flex items-center gap-3 text-sm text-foreground/80">
                                    <Mail size={16} className="text-muted-foreground" />
                                    <span>{formData.supportEmail || 'email@example.com'}</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-foreground/80">
                                    <Phone size={16} className="text-muted-foreground" />
                                    <span>{formData.contactNumber || '+91 ...'}</span>
                                </div>
                                <div className="flex items-start gap-3 text-sm text-foreground/80">
                                    <MapPin size={16} className="text-muted-foreground mt-0.5" />
                                    <span>{formData.address || 'Company Address'}</span>
                                </div>
                            </div>
                        </div>
                        <p className="text-xs text-center text-muted-foreground mt-4">
                            This information will be visible on the mobile app's "About Us" section.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GeneralSettings;
