import React, { useState, useEffect } from 'react';
import { Map, Calendar, User, Navigation, ArrowRight, ExternalLink, Search, ChevronDown, Check, X, Loader2 } from 'lucide-react';
import { cn } from '../../lib/utils';
import { visitAPI, demoAPI, salesOfficerAPI } from '../../services/api';

const RouteViewer = () => {
    const [officers, setOfficers] = useState([]);
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [selectedEmployeeId, setSelectedEmployeeId] = useState('');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [employeeSearch, setEmployeeSearch] = useState('');
    const [activities, setActivities] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isOfficersLoading, setIsOfficersLoading] = useState(false);

    // Fetch Employees on Mount
    React.useEffect(() => {
        loadOfficers();
    }, []);

    const loadOfficers = async () => {
        try {
            setIsOfficersLoading(true);
            const res = await salesOfficerAPI.getAll();
            if (res.success) {
                const mapped = (res.response || []).map(o => ({
                    id: o._id,
                    name: o.name,
                    role: o.designation || 'Sales Officer'
                }));
                setOfficers(mapped);
            }
        } catch (error) {
            console.error("Failed to load officers", error);
        } finally {
            setIsOfficersLoading(false);
        }
    };

    // Fetch Activities when Date/Employee changes
    React.useEffect(() => {
        if (selectedEmployeeId && selectedDate) {
            loadActivities();
        }
    }, [selectedEmployeeId, selectedDate]);

    const loadActivities = async () => {
        try {
            setIsLoading(true);
            const [visitRes, demoRes] = await Promise.all([
                visitAPI.getAll(),
                demoAPI.getAll()
            ]);

            let visits = [];
            if (visitRes.success) {
                visits = (visitRes.data || []).filter(v => {
                    const vDate = v.date ? new Date(v.date).toISOString().split('T')[0] : '';
                    const vId = v.salesOfficerId?._id || v.salesOfficerId;
                    return vDate === selectedDate && vId === selectedEmployeeId;
                }).map(v => ({
                    id: v._id,
                    category: 'Visit',
                    startTime: v.startTime,
                    location: { lat: v.latitude, lng: v.longitude },
                    tehsil: v.location || 'N/A',
                    farmer: v.farmerIds?.[0]?.name || 'Farmer Visit',
                    type: 'Field Visit'
                }));
            }

            let demos = [];
            if (demoRes.success) {
                demos = (demoRes.data || []).filter(d => {
                    const dDate = d.date ? new Date(d.date).toISOString().split('T')[0] : '';
                    const dId = d.salesOfficerId?._id || d.salesOfficerId;
                    return dDate === selectedDate && dId === selectedEmployeeId;
                }).map(d => ({
                    id: d._id,
                    category: 'Demo',
                    startTime: d.startTime,
                    location: { lat: d.latitude, lng: d.longitude },
                    tehsil: d.location || 'N/A',
                    farmer: d.farmerId?.[0]?.name || 'Demo Activity',
                    type: d.products?.join(', ') || 'Product Demo'
                }));
            }

            const combined = [...visits, ...demos].sort((a, b) =>
                (a.startTime || '').localeCompare(b.startTime || '')
            );
            setActivities(combined);

        } catch (error) {
            console.error("Failed to load activities", error);
        } finally {
            setIsLoading(false);
        }
    };

    const filteredOfficers = officers.filter(officer =>
        officer.name.toLowerCase().includes(employeeSearch.toLowerCase()) ||
        officer.role.toLowerCase().includes(employeeSearch.toLowerCase()) ||
        officer.id.toLowerCase().includes(employeeSearch.toLowerCase())
    );

    const selectedEmployee = officers.find(o => o.id === selectedEmployeeId);
    const sortedActivities = activities;

    // Generate Google Maps URL
    const generateMapUrl = () => {
        if (sortedActivities.length === 0) return '#';

        const baseUrl = "https://www.google.com/maps/dir/";
        const points = sortedActivities
            .filter(a => a.location?.lat && a.location?.lng)
            .map(activity => `${activity.location.lat},${activity.location.lng}`)
            .join('/');

        return `${baseUrl}${points}`;
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-foreground">Daily Route Map</h1>
                    <p className="text-muted-foreground font-medium flex items-center gap-2">
                        <Map size={16} className="text-primary" />
                        Visualize employee travel path for a specific day
                    </p>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Select Date</label>
                        <div className="relative">
                            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                            <input
                                type="date"
                                className="w-full bg-background border border-border rounded-xl pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold"
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Select Employee</label>
                        <div className="relative">
                            <div
                                className={cn(
                                    "w-full bg-background border rounded-xl pl-10 pr-4 py-2.5 text-sm font-black cursor-pointer flex items-center justify-between transition-all",
                                    isDropdownOpen ? "border-primary ring-2 ring-primary/20" : "border-border"
                                )}
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            >
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                                <span className={cn(selectedEmployee ? "text-foreground" : "text-muted-foreground")}>
                                    {selectedEmployee ? `${selectedEmployee.name} (${selectedEmployee.role})` : 'Select Employee'}
                                </span>
                                <ChevronDown size={18} className={cn("text-muted-foreground transition-transform", isDropdownOpen && "rotate-180")} />
                            </div>

                            {isDropdownOpen && (
                                <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-2xl shadow-2xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                                    <div className="p-2 border-b border-border bg-muted/30">
                                        <div className="relative">
                                            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                                            <input
                                                autoFocus
                                                type="text"
                                                placeholder="Search by name, role or ID..."
                                                className="w-full bg-background border border-border/50 rounded-lg pl-9 pr-3 py-1.5 text-xs focus:ring-2 focus:ring-primary/10 focus:border-primary outline-none font-bold"
                                                value={employeeSearch}
                                                onChange={(e) => setEmployeeSearch(e.target.value)}
                                                onClick={(e) => e.stopPropagation()}
                                            />
                                            {employeeSearch && (
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); setEmployeeSearch(''); }}
                                                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:bg-muted rounded-md text-muted-foreground"
                                                >
                                                    <X size={12} />
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                    <div className="max-h-[200px] overflow-y-auto p-1 py-2 custom-scrollbar">
                                        <div
                                            className={cn(
                                                "px-3 py-2 rounded-lg text-xs font-bold cursor-pointer transition-all flex items-center justify-between",
                                                !selectedEmployeeId ? "bg-primary/10 text-primary" : "hover:bg-muted text-muted-foreground"
                                            )}
                                            onClick={() => {
                                                setSelectedEmployeeId('');
                                                setIsDropdownOpen(false);
                                                setEmployeeSearch('');
                                            }}
                                        >
                                            Select Employee
                                            {!selectedEmployeeId && <Check size={14} />}
                                        </div>
                                        {filteredOfficers.map(officer => (
                                            <div
                                                key={officer.id}
                                                className={cn(
                                                    "px-3 py-2.5 rounded-lg text-xs font-bold cursor-pointer transition-all flex items-center justify-between mt-1",
                                                    selectedEmployeeId === officer.id ? "bg-primary text-primary-foreground" : "hover:bg-muted text-foreground"
                                                )}
                                                onClick={() => {
                                                    setSelectedEmployeeId(officer.id);
                                                    setIsDropdownOpen(false);
                                                    setEmployeeSearch('');
                                                }}
                                            >
                                                <div className="flex flex-col">
                                                    <span>{officer.name}</span>
                                                    <span className={cn(
                                                        "text-[9px] uppercase tracking-tighter opacity-70",
                                                        selectedEmployeeId === officer.id ? "text-primary-foreground" : "text-muted-foreground"
                                                    )}>
                                                        {officer.role} • {officer.id}
                                                    </span>
                                                </div>
                                                {selectedEmployeeId === officer.id && <Check size={14} />}
                                            </div>
                                        ))}
                                        {filteredOfficers.length === 0 && (
                                            <div className="px-4 py-8 text-center text-muted-foreground italic text-xs">
                                                No employees found for "{employeeSearch}"
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="flex items-end">
                        <button
                            disabled={sortedActivities.filter(a => a.location?.lat).length < 2 || isLoading}
                            onClick={() => window.open(generateMapUrl(), '_blank')}
                            className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed text-primary-foreground px-6 py-2.5 rounded-xl font-black transition-all shadow-xl shadow-primary/20 active:scale-95"
                        >
                            {isLoading ? <Loader2 size={18} className="animate-spin" /> : <Navigation size={18} />}
                            {isLoading ? 'Loading Route...' : 'View Route on Map'}
                        </button>
                    </div>
                </div>
            </div>

            {/* Timeline View */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-4">
                    <h3 className="text-lg font-black text-foreground flex items-center gap-2">
                        <ArrowRight className="text-primary" />
                        Travel Sequence ({sortedActivities.length} Stops)
                    </h3>

                    {sortedActivities.length === 0 ? (
                        <div className="p-12 text-center border-2 border-dashed border-border rounded-2xl">
                            <Map className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                            <h3 className="text-lg font-bold text-foreground">No route data found</h3>
                            <p className="text-muted-foreground">Select a date and employee to view their travel history.</p>
                        </div>
                    ) : (
                        <div className="space-y-4 relative before:absolute before:inset-0 before:ml-6 before:w-0.5 before:-translate-x-px before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
                            {sortedActivities.map((activity, index) => (
                                <div key={activity.id} className="relative flex items-center gap-4 bg-card p-4 rounded-xl border border-border shadow-sm hover:shadow-md transition-all group">
                                    <div className={cn(
                                        "absolute left-6 w-3 h-3 -ml-1.5 rounded-full ring-4 ring-background",
                                        index === 0 ? "bg-emerald-500" : index === sortedActivities.length - 1 ? "bg-rose-500" : "bg-primary"
                                    )} />

                                    <div className="ml-8 flex-1">
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="text-xs font-black uppercase tracking-wider text-muted-foreground">
                                                Stop #{index + 1} • {activity.startTime}
                                            </span>
                                            <span className={cn(
                                                "px-2 py-0.5 rounded-md text-[10px] font-bold uppercase",
                                                activity.category === 'Visit' ? "bg-blue-50 text-blue-700" : "bg-purple-50 text-purple-700"
                                            )}>
                                                {activity.category}
                                            </span>
                                        </div>
                                        <h4 className="font-bold text-foreground">{activity.farmer} ({activity.tehsil})</h4>
                                        <div className="flex items-center gap-2 mt-1">
                                            <p className="text-sm text-muted-foreground">{activity.type}</p>
                                            {activity.location && (
                                                <a
                                                    href={`https://www.google.com/maps?q=${activity.location.lat},${activity.location.lng}`}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="inline-flex items-center gap-1 text-[10px] bg-muted px-2 py-0.5 rounded-md hover:text-primary transition-colors"
                                                >
                                                    <ExternalLink size={10} />
                                                    View Point
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="space-y-6">
                    <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl">
                        <h4 className="font-bold text-emerald-800 mb-2">Route Summary</h4>
                        <div className="space-y-3">
                            <div className="flex justify-between text-sm border-b border-emerald-100 pb-2 mb-2">
                                <span className="text-emerald-700">Total Stops</span>
                                <span className="font-black text-emerald-900">{sortedActivities.length} Locations</span>
                            </div>

                            <div className="space-y-2">
                                {sortedActivities.map((activity, idx) => (
                                    <div key={activity.id} className="flex justify-between text-xs items-center">
                                        <div className="flex items-center gap-2">
                                            <span className="w-5 h-5 flex items-center justify-center bg-white rounded-full text-[10px] font-bold text-emerald-600 shadow-sm border border-emerald-100">
                                                {idx + 1}
                                            </span>
                                            <span className="text-emerald-800 font-medium truncate max-w-[120px]">{activity.tehsil}</span>
                                        </div>
                                        <span className="font-bold text-emerald-700 bg-white px-2 py-0.5 rounded-md border border-emerald-100">{activity.startTime}</span>
                                    </div>
                                ))}
                                {sortedActivities.length === 0 && <span className="text-xs text-emerald-600 italic">No activity data</span>}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RouteViewer;
