import React from 'react';
import { Activity, Clock, MapPin } from 'lucide-react';
import { formatDuration } from '../mockData';

const WorkSessionStatus = ({ timer, startTime, currentLocation, sessionType = 'Session' }) => {
    return (
        <div className="bg-card border-2 border-primary/20 rounded-2xl p-6 shadow-lg shadow-primary/5">
            <div className="flex items-center gap-2 text-primary mb-4">
                <Activity size={20} className="animate-pulse" />
                <span className="text-sm font-bold uppercase tracking-widest">Live {sessionType}</span>
            </div>

            <div className="space-y-6">
                <div className="text-center py-4 bg-muted/30 rounded-2xl border border-border">
                    <p className="text-xs font-bold text-muted-foreground uppercase mb-1">Time Elapsed</p>
                    <p className="text-4xl font-black text-primary font-mono tabular-nums">
                        {formatDuration(timer)}
                    </p>
                </div>

                <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-background border border-border">
                        <div className="p-2 rounded-lg bg-primary/10 text-primary">
                            <Clock size={18} />
                        </div>
                        <div>
                            <p className="text-[10px] text-muted-foreground font-bold uppercase">Started At</p>
                            <p className="text-sm font-bold">{startTime?.toLocaleTimeString()}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-background border border-border">
                        <div className="p-2 rounded-lg bg-emerald-100 text-emerald-600">
                            <MapPin size={18} />
                        </div>
                        <div className="flex-1">
                            <p className="text-[10px] text-muted-foreground font-bold uppercase">Current Location</p>
                            <p className="text-xs font-medium truncate">{currentLocation?.address}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WorkSessionStatus;
