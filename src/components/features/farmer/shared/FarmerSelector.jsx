import React from 'react';
import { Search, UserPlus, MapPin, CheckCircle2, User, Info, Plus } from 'lucide-react';
import { cn } from '../../../../lib/utils';
import Card from '../../../ui/Card';

/**
 * FarmerSelector - Unified component for searching and selecting a farmer
 * 
 * @component
 * @param {Object} props
 * @param {string} props.searchTerm - Mobile number being searched
 * @param {Function} props.onSearchChange - Handler for search input
 * @param {Object} [props.selectedFarmer] - Currently selected farmer data
 * @param {Object} [props.searchResult] - Dynamic search feedback { type: 'match'|'no-match', data: {} }
 * @param {Function} [props.onSelect] - Call when a farmer is chosen
 * @param {Function} [props.onClear] - Reset selection
 * @param {Function} [props.onRegister] - Optional handler for registering a new farmer
 * @param {string} [props.contextName] - e.g., 'Order', 'Visit', 'Demo'
 */
const FarmerSelector = ({
    searchTerm,
    onSearchChange,
    selectedFarmer,
    searchResult,
    onSelect,
    onClear,
    onRegister,
    contextName = 'Activity'
}) => {
    return (
        <Card title="Farmer Identification" icon={User} className="h-fit border-primary/10 shadow-lg shadow-primary/[0.02]">
            <div className="p-6 space-y-5">
                {/* Search Interaction */}
                <div className="space-y-4">
                    <div className="relative group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/50 group-focus-within:text-primary transition-colors" size={18} />
                        <input
                            type="tel"
                            maxLength={10}
                            placeholder="Search 10-digit mobile..."
                            className={cn(
                                "w-full bg-background border border-border rounded-xl pl-10 pr-4 py-3 text-sm focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-bold tracking-wider",
                                searchResult?.type === 'no-match' && "border-rose-300 bg-rose-50/10",
                                searchResult?.type === 'match' && "border-primary/50"
                            )}
                            value={searchTerm}
                            onChange={onSearchChange}
                        />
                    </div>

                    {/* Search Feedback / Quick Actions */}
                    {searchResult && !selectedFarmer && (
                        <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                            {searchResult.type === 'match' ? (
                                <div className="p-4 bg-primary/5 border border-primary/10 rounded-xl flex items-center justify-between group hover:bg-primary/10 transition-colors cursor-pointer" onClick={() => onSelect(searchResult.data)}>
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-black shadow-inner">
                                            {searchResult.data.name?.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-foreground">{searchResult.data.name}</p>
                                            <p className="text-[10px] text-muted-foreground flex items-center gap-1 font-bold italic">
                                                <MapPin size={10} /> {searchResult.data.village || searchResult.data.address || 'N/A'}
                                            </p>
                                        </div>
                                    </div>
                                    <Plus size={18} className="text-primary opacity-40 group-hover:opacity-100 transition-opacity" />
                                </div>
                            ) : (
                                <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl flex flex-col items-center text-center gap-2">
                                    <p className="text-[10px] font-black text-rose-600 uppercase tracking-widest">No Record Found</p>
                                    <button
                                        onClick={onRegister}
                                        className="w-full py-2 bg-rose-600 text-white rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-rose-700 transition-all shadow-lg shadow-rose-200"
                                    >
                                        Register New Farmer
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Selected State Overlay */}
                {selectedFarmer ? (
                    <div className="p-5 bg-gradient-to-br from-primary/[0.02] to-primary/[0.08] border border-primary/20 rounded-2xl relative overflow-hidden animate-in zoom-in-95 duration-300">
                        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                            <User size={64} />
                        </div>

                        <div className="flex justify-between items-start relative z-10">
                            <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                    <h4 className="font-black text-primary text-base tracking-tight">{selectedFarmer.name}</h4>
                                    <CheckCircle2 className="text-primary shadow-sm" size={16} />
                                </div>
                                <p className="text-xs font-bold text-muted-foreground tracking-wider">{selectedFarmer.mobile}</p>
                                <p className="text-xs text-muted-foreground/80 mt-2 italic leading-relaxed max-w-[200px]">
                                    {selectedFarmer.address}
                                </p>
                            </div>
                        </div>

                        <div className="mt-5 pt-4 border-t border-primary/10 flex justify-between items-center">
                            <span className="text-[9px] font-black text-primary/60 uppercase tracking-[0.2em]">Ready for {contextName}</span>
                            <button
                                onClick={onClear}
                                className="text-[10px] font-black text-rose-600 uppercase tracking-wider hover:text-rose-700 underline underline-offset-4 decoration-rose-200"
                            >
                                Change
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="p-10 border-2 border-dashed border-border/60 rounded-2xl flex flex-col items-center justify-center text-center space-y-3 bg-muted/5">
                        <div className="w-12 h-12 rounded-2xl bg-muted/40 flex items-center justify-center text-muted-foreground/30">
                            <Info size={24} />
                        </div>
                        <div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">Verification Required</p>
                            <p className="text-xs font-bold text-muted-foreground/40 mt-1 max-w-[140px]">Search mobile number to initiate activity</p>
                        </div>
                    </div>
                )}

                {/* Global Registration Shortcut */}
                {!selectedFarmer && !searchResult && onRegister && (
                    <button
                        onClick={onRegister}
                        className="w-full flex items-center justify-center gap-2 py-3.5 bg-background hover:bg-primary/5 text-primary border border-primary/20 rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-sm group"
                    >
                        <UserPlus size={16} className="group-hover:translate-x-0.5 transition-transform" />
                        Quick Register Farmer
                    </button>
                )}
            </div>
        </Card>
    );
};

export default FarmerSelector;
