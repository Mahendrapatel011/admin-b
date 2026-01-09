import React from 'react';
import { User, Phone, Mail, Calendar, MapPin, ArrowRightLeft } from 'lucide-react';
import Card from '../../../components/ui/Card';

const GodownInfoSection = ({ manager, address, type, onChangeManager }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Manager Details */}
            <Card className="p-4">
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                            <User size={20} />
                        </div>
                        <div>
                            <div className="flex items-center gap-2 mb-0.5">
                                <h3 className="text-sm font-bold text-foreground">Manager Details</h3>
                                <span className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-wider border ${type === 'Main' ? 'bg-indigo-50 text-indigo-700 border-indigo-100' : 'bg-blue-50 text-blue-700 border-blue-100'
                                    }`}>
                                    {type} Godown
                                </span>
                            </div>
                            <p className="font-bold text-sm text-foreground">{manager.name}</p>
                            <p className="text-[10px] text-primary font-medium uppercase tracking-wider">{manager.role}</p>
                            <button
                                className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-50 text-rose-600 border border-rose-100 rounded-lg text-[10px] font-black uppercase tracking-wider hover:bg-rose-100 hover:border-rose-200 transition-all mt-2"
                                onClick={onChangeManager}
                            >
                                <ArrowRightLeft size={12} />
                                Change Manager
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-col items-end gap-1.5 text-right pr-4">
                        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                            <span>{manager.contact}</span>
                            <Phone size={16} className="text-primary" />
                        </div>
                        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                            <span className="truncate max-w-[200px]">{manager.email}</span>
                            <Mail size={16} className="text-primary" />
                        </div>
                        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                            <span>Assigned: {manager.assignedDate}</span>
                            <Calendar size={16} className="text-primary" />
                        </div>
                    </div>
                </div>
            </Card>

            {/* Location Details */}
            <Card className="p-6 h-full">
                <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600">
                        <MapPin size={20} />
                    </div>
                    <div>
                        <h3 className="font-bold text-foreground">Location</h3>
                    </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                    {address}
                </p>
            </Card>
        </div>
    );
};

export default GodownInfoSection;
