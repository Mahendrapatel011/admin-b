import React, { useState } from 'react';
import { Bell, Mail, MessageSquare, ShoppingBag, AlertTriangle, Users } from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';

const NotificationSettings = () => {
    const [settings, setSettings] = useState({
        orders: { email: true, push: true, sms: false },
        stock: { email: true, push: true, sms: true },
        employee: { email: false, push: true, sms: false },
        system: { email: true, push: false, sms: false }
    });

    const handleToggle = (category, type) => {
        setSettings(prev => ({
            ...prev,
            [category]: { ...prev[category], [type]: !prev[category][type] }
        }));
    };

    // eslint-disable-next-line no-unused-vars
    const NotificationGroup = ({ title, icon: Icon, category, description }) => {
        return (
            <div className="flex items-start gap-4 p-4 border border-border rounded-xl bg-card hover:bg-muted/5 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Icon size={20} />
                </div>
                <div className="flex-1">
                    <h3 className="font-bold text-foreground text-sm flex items-center gap-2">
                        {title}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1 mb-4">{description}</p>

                    <div className="flex flex-wrap gap-4">
                        <Toggle
                            label="Email Alerts"
                            active={settings[category].email}
                            onChange={() => handleToggle(category, 'email')}
                            icon={Mail}
                        />
                        <Toggle
                            label="Push Notifications"
                            active={settings[category].push}
                            onChange={() => handleToggle(category, 'push')}
                            icon={Bell}
                        />
                        <Toggle
                            label="SMS Utilities"
                            active={settings[category].sms}
                            onChange={() => handleToggle(category, 'sms')}
                            icon={MessageSquare}
                        />
                    </div>
                </div>
            </div>
        );
    };

    // eslint-disable-next-line no-unused-vars
    const Toggle = ({ label, active, onChange, icon: Icon }) => (
        <button
            onClick={onChange}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-bold transition-all ${active
                ? 'bg-primary/10 border-primary/20 text-primary shadow-sm'
                : 'bg-muted/30 border-border text-muted-foreground hover:bg-muted/50'
                }`}
        >
            <Icon size={12} className={active ? "fill-primary/20" : ""} />
            {label}
            <div className={`w-6 h-3 rounded-full relative ml-1 transition-colors ${active ? 'bg-primary' : 'bg-muted-foreground/30'}`}>
                <div className={`absolute top-0.5 w-2 h-2 rounded-full bg-white transition-all shadow-sm ${active ? 'left-3.5' : 'left-0.5'}`} />
            </div>
        </button>
    );

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <PageHeader
                title="Notification Preferences"
                description="Configure how and when you want to be notified about system events."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <NotificationGroup
                    title="Order Updates"
                    icon={ShoppingBag}
                    category="orders"
                    description="New orders, cancellations, and delivery status changes."
                />
                <NotificationGroup
                    title="Low Stock Alerts"
                    icon={AlertTriangle}
                    category="stock"
                    description="Item expiry warnings and minimum quantity thresholds."
                />
                <NotificationGroup
                    title="Employee Activity"
                    icon={Users}
                    category="employee"
                    description="Daily attendance, route deviations, and target achievements."
                />
                <NotificationGroup
                    title="System Updates"
                    icon={Bell}
                    category="system"
                    description="Maintenance schedules, feature releases, and policy changes."
                />
            </div>

            <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 flex items-start gap-3">
                <AlertTriangle size={18} className="text-amber-600 mt-0.5 shrink-0" />
                <div>
                    <h4 className="text-sm font-bold text-amber-800">Note on SMS Charges</h4>
                    <p className="text-xs text-amber-700 mt-1">
                        SMS alerts are chargeable as per your carrier plan. Push notifications and Emails are free of charge.
                        Please verify your DLT registration statuses under General Settings.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default NotificationSettings;
