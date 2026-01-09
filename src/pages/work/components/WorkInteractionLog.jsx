import React from 'react';
import { Users, Phone, MapPin, Trash2 } from 'lucide-react';

const WorkInteractionLog = ({ addedFarmers, onRemoveFarmer, interactionTitle = 'Farmers Interaction' }) => {
    return (
        <div className="lg:col-span-2 bg-card border border-border rounded-2xl shadow-sm overflow-hidden flex flex-col min-h-[500px]">
            <div className="p-6 border-b border-border bg-muted/20 flex items-center justify-between">
                <h3 className="font-bold text-lg">{interactionTitle} ({addedFarmers.length})</h3>
                {addedFarmers.length === 0 && <span className="text-xs text-muted-foreground">Waiting for selection...</span>}
            </div>

            <div className="flex-1 overflow-y-auto p-6">
                {addedFarmers.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                        <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-4">
                            <Users size={40} className="text-muted-foreground" />
                        </div>
                        <h4 className="text-xl font-bold">No Farmers Added</h4>
                        <p className="text-sm max-w-[250px] mt-2">Search and add farmers you interact with during this session.</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {addedFarmers.map((f, i) => (
                            <div key={i} className="flex items-center justify-between p-4 bg-muted/30 border border-border rounded-2xl hover:border-primary/30 transition-all group">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg ring-4 ring-background">
                                        {f.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-bold text-foreground">{f.name}</p>
                                        <div className="flex items-center gap-3 mt-1">
                                            <span className="flex items-center gap-1 text-[11px] text-muted-foreground font-medium">
                                                <Phone size={10} /> {f.mobile}
                                            </span>
                                            <span className="flex items-center gap-1 text-[11px] text-muted-foreground font-medium line-clamp-1">
                                                <MapPin size={10} /> {f.cityVillage}, {f.district}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right flex items-center gap-4">
                                    <div className="hidden sm:block">
                                        <p className="text-[10px] text-muted-foreground font-bold uppercase">Added At</p>
                                        <p className="text-xs font-bold text-primary">{f.time}</p>
                                    </div>
                                    <button
                                        onClick={() => onRemoveFarmer(i)}
                                        className="p-2 rounded-lg text-rose-300 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default WorkInteractionLog;
