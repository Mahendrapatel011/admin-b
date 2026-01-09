import React, { useState } from 'react';
import { Plus, Image as ImageIcon, Trash2, Eye, EyeOff, MoreVertical } from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader';

const BannerSettings = () => {
    // Mock Data for Banners
    const [banners, setBanners] = useState([
        { id: 1, title: 'Diwali Offer', image: 'https://via.placeholder.com/800x400/indigo/white?text=Diwali+Sale', active: true, clickCount: 1250 },
        { id: 2, title: 'New Pesticide Launch', image: 'https://via.placeholder.com/800x400/emerald/white?text=New+Product', active: true, clickCount: 890 },
        { id: 3, title: 'Monsoon Safety Tips', image: 'https://via.placeholder.com/800x400/amber/white?text=Farm+Safety', active: false, clickCount: 450 },
    ]);

    const toggleStatus = (id) => {
        setBanners(banners.map(b => b.id === id ? { ...b, active: !b.active } : b));
    };

    const deleteBanner = (id) => {
        if (window.confirm('Are you sure you want to delete this banner?')) {
            setBanners(banners.filter(b => b.id !== id));
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <PageHeader
                title="App Banners"
                description="Manage home screen sliders and promotional banners."
                actions={[
                    {
                        label: "Add New Banner",
                        icon: Plus,
                        onClick: () => alert('Upload Modal will open here'),
                        variant: "primary"
                    }
                ]}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {banners.map((banner) => (
                    <div key={banner.id} className="group bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all">
                        {/* Image Area */}
                        <div className="relative aspect-[2/1] bg-muted">
                            <img
                                src={banner.image}
                                alt={banner.title}
                                className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-4">
                                <span className="text-white text-xs font-bold bg-black/50 px-2 py-1 rounded backdrop-blur-sm">
                                    {banner.clickCount} Clicks
                                </span>
                            </div>
                            <div className={`absolute top-3 right-3 px-2 py-1 rounded-full text-[10px] font-black uppercase tracking-wider backdrop-blur-md ${banner.active
                                    ? 'bg-emerald-500/90 text-white shadow-lg shadow-emerald-500/20'
                                    : 'bg-rose-500/90 text-white shadow-lg shadow-rose-500/20'
                                }`}>
                                {banner.active ? 'Active' : 'Hidden'}
                            </div>
                        </div>

                        {/* Content Area */}
                        <div className="p-4">
                            <div className="flex items-start justify-between mb-2">
                                <h3 className="font-bold text-foreground line-clamp-1">{banner.title}</h3>
                                <button className="text-muted-foreground hover:text-foreground">
                                    <MoreVertical size={16} />
                                </button>
                            </div>

                            <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
                                <button
                                    onClick={() => toggleStatus(banner.id)}
                                    className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-bold transition-colors ${banner.active
                                            ? 'bg-rose-50 text-rose-600 hover:bg-rose-100'
                                            : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
                                        }`}
                                >
                                    {banner.active ? <EyeOff size={14} /> : <Eye size={14} />}
                                    {banner.active ? 'Hide Banner' : 'Publish'}
                                </button>
                                <button
                                    onClick={() => deleteBanner(banner.id)}
                                    className="p-2 bg-muted text-muted-foreground hover:bg-red-100 hover:text-red-600 rounded-lg transition-colors"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Empty State / Add New Placeholder */}
                <button
                    onClick={() => alert('Upload Modal will open here')}
                    className="border-2 border-dashed border-border rounded-2xl flex flex-col items-center justify-center gap-4 min-h-[250px] hover:border-primary/50 hover:bg-primary/5 transition-all group"
                >
                    <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center text-muted-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <ImageIcon size={20} />
                    </div>
                    <div className="text-center">
                        <h3 className="font-bold text-foreground group-hover:text-primary transition-colors">Create Banner</h3>
                        <p className="text-xs text-muted-foreground mt-1">Upload high-res image (1200x600)</p>
                    </div>
                </button>
            </div>
        </div>
    );
};

export default BannerSettings;
