import React from 'react';
import { IndianRupee, Award, Zap, Clock, MapPin, AlertTriangle, CheckCircle2, TrendingUp, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../../../lib/utils';
import Card from '../../../components/ui/Card';

const PayrollPolicySection = ({ employee, onViewRules, attendanceData }) => {
    const currentTarget = parseInt(employee.stats.salesTarget) || 0;
    const [currentDate, setCurrentDate] = React.useState(new Date()); // Defaults to today

    // 1. Process Attendance Data
    const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
    const totalDays = getDaysInMonth(currentDate.getFullYear(), currentDate.getMonth());

    const calendarDays = Array.from({ length: totalDays }, (_, i) => {
        const dayNum = i + 1;
        const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
        // Find record. Assuming attendanceData has 'date' or 'createdAt'
        const record = attendanceData.find(a => {
            const rDate = new Date(a.date || a.createdAt);
            return rDate.getDate() === dayNum && rDate.getMonth() === currentDate.getMonth() && rDate.getFullYear() === currentDate.getFullYear();
        });
        return {
            day: dayNum,
            status: record ? record.status : 'N/A' // N/A means no record (Absent or Holiday?)
        };
    });

    const presentCount = attendanceData.filter(a => a.status === 'Present').length;
    const leaveCount = attendanceData.filter(a => a.status === 'Leave').length; // Ensure 'Leave' matches DB status
    const absentCount = attendanceData.filter(a => a.status === 'Absent').length;

    // 2. Calculate Salary
    // TODO: Fetch real Base Salary from Policy/Employee. Using 20,000 as default base.
    const BASE_SALARY = 20000;
    // Salary = (Base / TotalDays) * PresentDays
    // Note: Usually Paid Leaves are also counted. For now, strictly 'Present'.
    const dailyRate = BASE_SALARY / totalDays;
    const currentSalary = Math.round(dailyRate * presentCount);


    const components = [
        { label: 'Basic Salary', icon: Award, achievement: currentTarget },
        { label: 'Incentive', icon: Zap, achievement: currentTarget },
        { label: 'Commission', icon: IndianRupee, achievement: currentTarget },
        { label: 'Food Allowance', icon: Clock, achievement: parseInt(employee.stats.visitTarget) || 0 },
        { label: 'Travel Allowance', icon: MapPin, achievement: parseInt(employee.stats.visitTarget) || 0 }
    ];

    return (
        <Card className="p-6">
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                    <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                        <IndianRupee size={20} className="text-primary" />
                        Payroll Status (Attendance Based)
                    </h3>
                </div>
                <button
                    onClick={onViewRules}
                    className="text-xs font-bold text-primary hover:underline uppercase tracking-wider"
                >
                    View Rules
                </button>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-5 gap-10">
                {/* Left: Payroll Bars */}
                <div className="xl:col-span-3 space-y-7">
                    {components.map((comp, idx) => (
                        <div key={idx} className="space-y-3">
                            <div className="flex items-center justify-between text-[11px] font-black uppercase tracking-widest text-muted-foreground/80">
                                <div className="flex items-center gap-2">
                                    <comp.icon size={14} className="text-primary/70" />
                                    <span>{comp.label}</span>
                                </div>
                                <span className="text-foreground font-black bg-muted/50 px-2 py-0.5 rounded text-[10px]">
                                    {comp.achievement} Points
                                </span>
                            </div>
                            <div className="h-2.5 bg-muted rounded-full overflow-hidden relative border border-border/50">
                                <div
                                    className={cn(
                                        "h-full rounded-full transition-all duration-1000",
                                        comp.achievement < 50 ? "bg-rose-500" :
                                            comp.achievement < 100 ? "bg-orange-500" :
                                                comp.achievement < 150 ? "bg-amber-500" :
                                                    comp.achievement < 200 ? "bg-blue-500" :
                                                        comp.achievement < 250 ? "bg-indigo-500" :
                                                            comp.achievement < 300 ? "bg-emerald-500" : "bg-teal-500"
                                    )}
                                    style={{ width: `${Math.min((comp.achievement / 350) * 100, 100)}%` }}
                                />
                                {[50, 100, 150, 200, 250, 300].map(pt => (
                                    <div
                                        key={pt}
                                        className="absolute top-0 bottom-0 w-px bg-white/40"
                                        style={{ left: `${(pt / 350) * 100}%` }}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}

                    {/* Overall Impact Summary Footer */}
                    <div className={cn(
                        "px-3 py-2 mt-4 rounded-xl border flex items-center justify-between gap-3 shadow-sm relative overflow-hidden",
                        currentTarget < 75 ? "bg-rose-50 border-rose-100 text-rose-600" :
                            currentTarget < 100 ? "bg-blue-50 border-blue-100 text-blue-600" : "bg-emerald-50 border-emerald-100 text-emerald-600"
                    )}>
                        <div className="flex items-center gap-3">
                            <div className={cn(
                                "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-transform hover:scale-110",
                                currentTarget < 75 ? "bg-rose-100/50" : currentTarget < 100 ? "bg-blue-100/50" : "bg-emerald-100/50"
                            )}>
                                {currentTarget < 75 ? <AlertTriangle size={16} /> :
                                    currentTarget < 100 ? <CheckCircle2 size={16} /> :
                                        <TrendingUp size={16} />}
                            </div>
                            <div>
                                <p className="text-[9px] font-bold uppercase tracking-wider opacity-80">Monthly Status</p>
                                <p className="text-sm font-bold leading-tight truncate">
                                    {currentTarget < 75 ? "Min Threshold Not Met" :
                                        currentTarget < 100 ? "Standard Payout Achieved" :
                                            "Full Payout + Incentives"}
                                </p>
                            </div>
                        </div>
                        <div className="text-right shrink-0">
                            <p className="text-[9px] font-black uppercase tracking-widest opacity-70">Score</p>
                            <p className="text-base font-black">{currentTarget}%</p>
                        </div>
                    </div>

                    {/* Total Payout Card */}
                    <div className="px-3 py-2 mt-3 rounded-xl bg-gradient-to-r from-emerald-50 to-emerald-100/50 border border-emerald-200 flex items-center justify-between gap-3 shadow-sm relative overflow-hidden group hover:border-emerald-300 transition-all">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0 text-emerald-600 transition-transform group-hover:scale-110">
                                <IndianRupee size={16} />
                            </div>
                            <div>
                                <p className="text-[9px] font-bold uppercase tracking-wider text-emerald-800/70">Estimated Salary (Based on Present Days)</p>
                                <p className="text-lg font-black text-emerald-900 leading-tight">₹ {currentSalary.toLocaleString()}</p>
                                <p className="text-[9px] text-emerald-600 font-bold flex items-center gap-1">
                                    <TrendingUp size={10} />
                                    {presentCount} Days Present / {totalDays} Working Days
                                </p>
                            </div>
                        </div>
                        <div className="text-right shrink-0 opacity-50">
                            <div className="w-12 h-12 bg-emerald-200/50 rounded-full blur-xl absolute -right-3 -top-3" />
                        </div>
                    </div>
                </div>

                {/* Right: Attendance Calendar */}
                <div className="xl:col-span-2 border-l border-border/50 pl-0 xl:pl-10">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                                <Calendar size={20} className="text-primary" />
                                Attendance
                            </h3>
                            <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest text-left">
                                {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                            </p>
                        </div>
                        <div className="flex gap-1">
                            {/* Simple Navigation Logic */}
                            <button
                                onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() - 1)))}
                                className="p-1.5 hover:bg-muted rounded-lg transition-colors text-muted-foreground"
                            >
                                <ChevronLeft size={16} />
                            </button>
                            <button
                                onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() + 1)))}
                                className="p-1.5 hover:bg-muted rounded-lg transition-colors text-muted-foreground"
                            >
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-7 gap-1 mb-6">
                        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                            <div key={day} className="text-[9px] font-black text-muted-foreground/50 uppercase text-center py-2">{day}</div>
                        ))}
                        {calendarDays.map((item, idx) => (
                            <div
                                key={idx}
                                className={cn(
                                    "aspect-square flex items-center justify-center text-[10px] font-black rounded-lg transition-all relative border border-transparent",
                                    item.status === 'Present' ? "bg-emerald-50 text-emerald-700 hover:border-emerald-200" :
                                        item.status === 'Absent' ? "bg-rose-50 text-rose-700 hover:border-rose-200" :
                                            item.status === 'Leave' ? "bg-amber-50 text-amber-700 hover:border-amber-200" :
                                                "bg-muted text-muted-foreground opacity-50"
                                )}
                            >
                                {item.day}
                            </div>
                        ))}
                    </div>

                    <div className="space-y-2 pt-4 border-t border-border">
                        <div className="grid grid-cols-3 gap-2 text-[8px] font-black uppercase tracking-wider">
                            <div className="flex flex-col items-center p-2 rounded-lg bg-emerald-50 text-emerald-600 gap-1">
                                <span>Present</span>
                                <span className="text-base font-black">{presentCount}</span>
                            </div>
                            <div className="flex flex-col items-center p-2 rounded-lg bg-rose-50 text-rose-600 gap-1">
                                <span>Absent</span>
                                <span className="text-base font-black">{absentCount}</span>
                            </div>
                            <div className="flex flex-col items-center p-2 rounded-lg bg-amber-50 text-amber-600 gap-1">
                                <span>Leave</span>
                                <span className="text-base font-black">{leaveCount}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Card>
    );
};

export default PayrollPolicySection;
