import React from 'react';
import { Mail, Smartphone, MapPin, Briefcase, Award, Target, Calendar, Users } from 'lucide-react';
import Card from '../../../components/ui/Card';
import ActionButton from '../../../components/ui/ActionButton';
import AccountStatusCard from '../../../components/shared/AccountStatusCard';

const ProfileSection = ({ employee, isAM, onAction, onToggleStatus }) => {
    return (
        <div className="lg:col-span-1 space-y-6">
            <Card className="overflow-hidden">
                <div className="h-24 bg-gradient-to-r from-primary/20 to-primary/5" />
                <div className="px-6 pb-6">
                    <div className="relative -mt-12 mb-4">
                        <div className="w-24 h-24 rounded-2xl bg-primary/10 border-4 border-background flex items-center justify-center text-primary text-3xl font-bold shadow-lg">
                            {employee.name.charAt(0)}
                        </div>
                        <div className="absolute bottom-1 right-1 w-5 h-5 bg-emerald-500 border-2 border-background rounded-full" />
                    </div>

                    <div className="space-y-1 mb-6">
                        <h2 className="text-xl font-bold text-foreground">{employee.name}</h2>
                        <p className="text-primary font-semibold text-sm">{employee.role}</p>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center gap-3 text-sm text-muted-foreground transition-colors">
                            <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                                <Award size={16} />
                            </div>
                            <div className="space-y-0.5">
                                <p className="text-[10px] uppercase font-bold text-muted-foreground/50 tracking-wider">Employee ID</p>
                                <p className="font-bold text-foreground">{employee.id}</p>
                            </div>
                        </div>
                        {[
                            { icon: Mail, label: employee.email },
                            { icon: Smartphone, label: employee.mobile },
                            { icon: MapPin, label: employee.location },
                        ].map((item, idx) => (
                            <div key={idx} className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                                <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                                    <item.icon size={16} />
                                </div>
                                <span className="truncate font-medium">{item.label}</span>
                            </div>
                        ))}
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                            <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                                <Briefcase size={16} />
                            </div>
                            <div className="space-y-0.5">
                                <p className="text-[10px] uppercase font-bold text-muted-foreground/50 tracking-wider">Reports To</p>
                                <p className="font-bold text-xs">{employee.reportingManager}</p>
                            </div>
                        </div>
                    </div>


                </div>
            </Card>

            <AccountStatusCard
                status={employee.status || 'Active'}
                onToggle={onToggleStatus}
            />

            <div className="grid grid-cols-2 gap-3">
                <ActionButton
                    icon={MapPin}
                    label="Set Area"
                    className="flex-col p-4 h-auto text-[10px] uppercase tracking-wider font-black bg-indigo-50 text-indigo-600 border-indigo-100 hover:bg-indigo-100 hover:border-indigo-200"
                    onClick={() => onAction('area')}
                />
                <ActionButton
                    icon={Briefcase}
                    label="Set Hierarchy"
                    className="flex-col p-4 h-auto text-[10px] uppercase tracking-wider font-black bg-amber-50 text-amber-600 border-amber-100 hover:bg-amber-100 hover:border-amber-200"
                    onClick={() => onAction('hierarchy')}
                />
                <ActionButton
                    icon={Calendar}
                    label="Leave Req."
                    className="flex-col p-4 h-auto text-[10px] uppercase tracking-wider font-black bg-rose-50 text-rose-600 border-rose-100 hover:bg-rose-100 hover:border-rose-200"
                    onClick={() => onAction('leave')}
                />
                <ActionButton
                    icon={Target}
                    label="View Targets"
                    className="flex-col p-4 h-auto text-[10px] uppercase tracking-wider font-black bg-violet-50 text-violet-600 border-violet-100 hover:bg-violet-100 hover:border-violet-200"
                    onClick={() => onAction('target')}
                />

            </div>
        </div >
    );
};

export default ProfileSection;
