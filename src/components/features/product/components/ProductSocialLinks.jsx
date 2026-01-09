import React from 'react';
import { Share2, Plus, Trash2 } from 'lucide-react';
import { MOCK_SOCIAL_PLATFORMS } from '../../../../pages/product/mockData';

const ProductSocialLinks = ({ links, handleSocialLinkChange, handleAddSocialLink, handleRemoveSocialLink }) => {
    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-border/50">
                <div className="flex items-center gap-2">
                    <Share2 size={18} className="text-primary" />
                    <h3 className="font-bold text-lg text-foreground">Social Media Links</h3>
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                        {links.length} / 6
                    </span>
                </div>
                {links.length < 6 && (
                    <button
                        type="button"
                        onClick={handleAddSocialLink}
                        className="flex items-center gap-2 text-primary hover:bg-primary/5 px-3 py-1.5 rounded-lg text-sm font-semibold transition-all"
                    >
                        <Plus size={16} />
                        Add Social Link
                    </button>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {links.map((link) => (
                    <div key={link.id} className="flex gap-3 p-3 bg-muted/20 rounded-xl border border-border group relative">
                        <div className="w-1/3">
                            <select
                                className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary appearance-none cursor-pointer"
                                value={link.platform}
                                onChange={(e) => handleSocialLinkChange(link.id, 'platform', e.target.value)}
                            >
                                <option value="">Platform</option>
                                {MOCK_SOCIAL_PLATFORMS.map(platform => (
                                    <option key={platform} value={platform}>{platform}</option>
                                ))}
                            </select>
                        </div>
                        <div className="flex-1">
                            <input
                                type="url"
                                placeholder="https://..."
                                className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                                value={link.url}
                                onChange={(e) => handleSocialLinkChange(link.id, 'url', e.target.value)}
                            />
                        </div>
                        <button
                            type="button"
                            onClick={() => handleRemoveSocialLink(link.id)}
                            className="p-2 text-destructive hover:bg-destructive/10 rounded-lg transition-colors border border-transparent hover:border-destructive/20"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                ))}
                {links.length === 0 && (
                    <div className="col-span-full py-8 border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center text-muted-foreground/50">
                        <Share2 size={24} className="mb-2" />
                        <p className="text-sm">No social links added yet. Max 6 allowed.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductSocialLinks;
