import React from 'react';
import { Activity, Smartphone, Mail, MapPin, User, ShieldCheck, Layers, Plus } from 'lucide-react';
import { cn } from '../../../lib/utils';
import StatusBadge from '../../../components/ui/StatusBadge';

const FarmerDetailsRow = ({ farmer, transferData }) => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Contact Information */}
            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                    <Activity size={18} className="text-primary" />
                    Contact Information
                </h3>
                <div className="space-y-4">
                    <div className="flex items-start gap-3">
                        <div className="p-2 rounded-lg bg-muted text-muted-foreground">
                            <Smartphone size={16} />
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground font-semibold">Mobile Number</p>
                            <p className="text-sm font-medium text-foreground">
                                {(() => {
                                    // Mock Auth Context - Reverted to Admin for viewing
                                    const currentUser = { role: 'Admin', name: 'Admin User' };

                                    let canSeeMobile = false;

                                    // 1. Admin & Sub-Admin see EVERYTHING
                                    if (['Admin', 'Sub-Admin'].includes(currentUser.role)) {
                                        canSeeMobile = true;
                                    }
                                    // 2. AM & SO see ONLY their OWN farmers
                                    else if (['AM', 'SO'].includes(currentUser.role)) {
                                        // Check strictly if they are the registrar
                                        const registeredByName = farmer.registeredBy || farmer.addedBy?.salesOfficer?.name || farmer.addedBy?.areaManager?.name;

                                        if (registeredByName === currentUser.name) {
                                            canSeeMobile = true;
                                        }
                                    }

                                    return canSeeMobile
                                        ? farmer.mobile
                                        : `${'X'.repeat((farmer.mobile || '').length - 2)}${(farmer.mobile || '').slice(-2)}`;
                                })()}
                            </p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <div className="p-2 rounded-lg bg-muted text-muted-foreground">
                            <Mail size={16} />
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground font-semibold">Email Address</p>
                            <p className="text-sm font-medium text-foreground">{farmer.email}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <div className="p-2 rounded-lg bg-muted text-muted-foreground">
                            <MapPin size={16} />
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground font-semibold">Permanent Address</p>
                            <p className="text-sm font-medium text-foreground">
                                {farmer.location?.village || farmer.address?.village || farmer.address?.city || 'N/A'}, {farmer.location?.tehsil || farmer.address?.tehsil || 'N/A'},<br />
                                {farmer.location?.district || farmer.address?.district || 'N/A'}, {farmer.location?.state || farmer.address?.state || 'N/A'}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Current Handler Card */}
            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                    <User size={18} className="text-primary" />
                    Handler Details
                </h3>
                <div className="space-y-4">
                    {/* Current Handler */}
                    <div className="p-3 rounded-xl border bg-emerald-50 border-emerald-100">
                        <div className="flex justify-between items-start mb-2">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">Current Handler</p>
                            {(transferData.isTransferred || farmer.transferredTo?.isTransferred) && (
                                <span className="text-[10px] font-bold text-emerald-600 bg-white px-1.5 py-0.5 rounded-full border border-emerald-200">
                                    Transferred
                                </span>
                            )}
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold bg-emerald-100 text-emerald-700">
                                {((transferData.isTransferred || farmer.transferredTo?.isTransferred)
                                    ? (transferData.salesOfficer?.name || farmer.transferredTo?.salesOfficer?.name || 'N/A')
                                    : farmer.addedBy?.salesOfficer?.name || farmer.reference || 'Admin').charAt(0)}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="font-bold truncate text-emerald-900">
                                    {(transferData.isTransferred || farmer.transferredTo?.isTransferred)
                                        ? (transferData.salesOfficer?.name || farmer.transferredTo?.salesOfficer?.name || 'N/A')
                                        : farmer.addedBy?.salesOfficer?.name || farmer.reference || 'Admin'}
                                </p>
                                <p className="text-xs flex items-center gap-2 text-emerald-600">
                                    <span>
                                        {(transferData.isTransferred || farmer.transferredTo?.isTransferred)
                                            ? (transferData.salesOfficer?.id || farmer.transferredTo?.salesOfficer?.id || 'N/A')
                                            : farmer.addedBy?.salesOfficer?.id || farmer.referenceId || 'N/A'}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Smartphone size={10} />
                                        {(transferData.isTransferred || farmer.transferredTo?.isTransferred)
                                            ? (transferData.salesOfficer?.mobile || farmer.transferredTo?.salesOfficer?.mobile || 'N/A')
                                            : farmer.addedBy?.salesOfficer?.mobile || 'N/A'}
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Created By */}
                    <div className="p-3 rounded-xl border bg-blue-50 border-blue-100">
                        <div className="mb-2">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-blue-600">Created By</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold bg-blue-100 text-blue-700">
                                {(farmer.addedBy?.salesOfficer?.name || farmer.reference || 'Admin').charAt(0)}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="font-bold truncate text-blue-900">
                                    {farmer.addedBy?.salesOfficer?.name || farmer.reference || 'Admin'}
                                </p>
                                <p className="text-xs flex items-center gap-2 text-blue-600">
                                    <span>{farmer.addedBy?.salesOfficer?.id || farmer.referenceId || 'N/A'}</span>
                                    <span className="flex items-center gap-1">
                                        <Smartphone size={10} />
                                        {farmer.addedBy?.salesOfficer?.mobile || 'N/A'}
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Detail Overview Card */}
            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-foreground flex items-center gap-2">
                        <Layers size={18} className="text-primary" />
                        Detail Overview
                    </h3>
                    <button className="p-1.5 bg-primary/10 text-primary rounded-lg hover:bg-primary hover:text-white transition-all shadow-sm">
                        <Plus size={14} />
                    </button>
                </div>

                <div className="space-y-4">
                    {/* Land Info */}
                    <div className="p-4 rounded-xl border bg-emerald-50 border-emerald-100 flex items-center justify-between">
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">Total Land</p>
                            <p className="text-xl font-bold text-emerald-900">{farmer.stats?.land || farmer.sizeOfLand ? `${farmer.sizeOfLand} Acres` : 'N/A'}</p>
                        </div>
                        <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600">
                            <Layers size={20} />
                        </div>
                    </div>

                    {/* Crops Info */}
                    <div className="p-4 rounded-xl border bg-amber-50 border-amber-100">
                        <div className="flex justify-between items-start mb-2">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-amber-600">Active Crops</p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {(farmer.stats?.crops || farmer.crops || []).length > 0 ? (farmer.stats?.crops || farmer.crops || []).map((crop, idx) => (
                                <span key={idx} className="px-2 py-1 bg-white border border-amber-200 rounded-md text-xs font-bold text-amber-700">
                                    {crop}
                                </span>
                            )) : (
                                <span className="text-xs text-muted-foreground">No crops registered</span>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FarmerDetailsRow;
