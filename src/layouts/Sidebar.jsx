
import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    MapPin,
    Package,
    ShoppingCart,
    AlertCircle,
    UserCircle,
    Settings,
    ChevronDown,
    ChevronRight,
    LogOut,
    Flower2,
    Briefcase,
    Warehouse,
    Shield,
    X,
    Menu,
    FileText,
    Wallet
} from 'lucide-react';
import { cn } from '../lib/utils';

const menuItems = [
    {
        title: 'Dashboard',
        icon: LayoutDashboard,
        path: '/'
    },
    {
        title: 'Location Manage',
        icon: MapPin,
        path: '/location/state'
    },
    {
        title: 'Farmer Manage',
        icon: Users,
        subItems: [
            { title: 'Farmer List', path: '/farmer/list' },
            { title: 'Farmer Type', path: '/farmer/type' },
        ]
    },
    {
        title: 'Order Manage',
        icon: ShoppingCart,
        subItems: [
            { title: 'Order Dashboard', path: '/order/dashboard' },
            { title: 'Farmer Order', path: '/order/farmer' },
            { title: 'Sales Officer Order', path: '/order/sales' },
            { title: 'Area Manager Order', path: '/order/area' },
        ]
    },
    {
        title: 'Employee Manage',
        icon: UserCircle,
        subItems: [
            { title: 'Employee Dashboard', path: '/employee/dashboard' },
            { title: 'Sales Officer', path: '/sales-officer' },
            { title: 'Area Manager', path: '/area-manager' },
            { title: 'Manager', path: '/managers/list' },
        ]
    },
    {
        title: 'Godown Manage',
        icon: Warehouse,
        subItems: [
            { title: 'Godown List', path: '/godown/list' },
            { title: 'Godown Managers', path: '/godown/managers' },
        ]
    },
    {
        title: 'Work Manage',
        icon: LayoutDashboard,
        subItems: [
            { title: 'Visit', path: '/work/visit' },
            { title: 'Demo', path: '/work/demo' },
        ]
    },
    {
        title: 'Complaint Manage',
        icon: AlertCircle,
        subItems: [
            { title: 'Complaint', path: '/complaint/list' },
            { title: 'Type', path: '/complaint/type' },
        ]
    },

    {
        title: 'View Route Manage',
        icon: MapPin,
        path: '/work/route-view'
    },
    {
        title: 'Product Manage',
        icon: Package,
        subItems: [
            { title: 'Product List', path: '/product/list' },
            { title: 'Category', path: '/product/category' },
            { title: 'Sub-Category', path: '/product/sub-category' },
            { title: 'SKU', path: '/product/sku' },
            { title: 'Schemas', path: '/product/schemas' },
        ]
    },
    {
        title: 'Sub-Admin',
        icon: UserCircle,
        path: '/sub-admin'
    },
    {
        title: 'Report',
        icon: FileText,
        subItems: [
            { title: 'Sales Report', path: '/report/sales' },
            { title: 'Farmer Report', path: '/report/farmer' },
            { title: 'Order Report', path: '/report/order' },
        ]
    },
    {
        title: 'Employee Head',
        icon: UserCircle,
        subItems: [
            { title: 'Team Setting', path: '/settings/team' },
            { title: 'Policy Settings', path: '/settings/policy' },
            { title: 'Leaves Manage', path: '/employee/leaves' },
            { title: 'Designation', path: '/managers/designation' },
        ]
    },
    {
        title: 'Master Data',
        icon: Briefcase,
        subItems: [
            { title: 'Crop', path: '/master/crop' },
            { title: 'Technical', path: '/master/technical' },
            { title: 'Fungas', path: '/master/fungas' },
            { title: 'Weeds', path: '/master/weeds' },
            { title: 'Insect', path: '/master/insect' },
        ]
    },
    {
        title: 'Settings',
        icon: Settings,
        subItems: [
            { title: 'General Settings', path: '/settings/general' },
            { title: 'App Banner', path: '/settings/banner' },
            { title: 'Notifications', path: '/settings/notifications' },
            { title: 'Payment QR', path: '/settings/payment-qr' },
        ]
    }
];

const SidebarItem = ({ item, isCollapsed }) => {
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const hasSubItems = item.subItems && item.subItems.length > 0;

    // Auto-open if a sub-item is active
    const isSubItemActive = hasSubItems && item.subItems.some(sub => pathname === sub.path);
    const [isOpen, setIsOpen] = useState(isSubItemActive);

    const [prevPathname, setPrevPathname] = useState(pathname);

    // Adjust state during render when location changes
    if (pathname !== prevPathname) {
        setPrevPathname(pathname);
        if (isSubItemActive) setIsOpen(true);
    }

    const handleParentClick = () => {
        if (hasSubItems) {
            setIsOpen(!isOpen);
            // ONLY navigate if a parent path is explicitly defined
            if (item.path) {
                navigate(item.path);
            }
        }
    };

    return (
        <div className="mb-1">
            {hasSubItems ? (
                <button
                    onClick={handleParentClick}
                    className={cn(
                        "w-full flex items-center justify-between px-4 py-2 text-sm font-medium transition-colors rounded-lg",
                        "hover:bg-primary/10 hover:text-primary active:bg-primary/20",
                        (isOpen || isSubItemActive) ? "text-primary bg-primary/5" : "text-foreground/70"
                    )}
                >
                    <div className="flex items-center gap-3">
                        <item.icon size={20} />
                        {!isCollapsed && <span>{item.title}</span>}
                    </div>
                    {!isCollapsed && (
                        isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />
                    )}
                </button>
            ) : (
                <NavLink
                    to={item.path}
                    className={({ isActive }) => cn(
                        "flex items-center gap-3 px-4 py-2 text-sm font-medium transition-colors rounded-lg",
                        "hover:bg-primary/10 hover:text-primary active:bg-primary/20",
                        isActive ? "text-primary bg-primary/10" : "text-foreground/70"
                    )}
                >
                    <item.icon size={20} />
                    {!isCollapsed && <span>{item.title}</span>}
                </NavLink>
            )}

            {hasSubItems && isOpen && !isCollapsed && (
                <div className="mt-1 ml-9 space-y-1">
                    {item.subItems.map((sub, index) => (
                        <NavLink
                            key={index}
                            to={sub.path}
                            className={({ isActive }) => cn(
                                "block py-2 px-3 text-xs font-medium rounded-md transition-colors",
                                "hover:bg-primary/5 hover:text-primary",
                                isActive ? "text-primary bg-primary/5 font-semibold" : "text-foreground/60"
                            )}
                        >
                            {sub.title}
                        </NavLink>
                    ))}
                </div>
            )}
        </div>
    );
};

const Sidebar = ({ isOpen, setIsOpen, isCollapsed, setIsCollapsed }) => {

    return (
        <aside
            className={cn(
                "fixed left-0 top-0 h-screen bg-card border-r border-border transition-all duration-300 z-50 flex flex-col",
                isCollapsed ? "w-16" : "w-64",
                "lg:translate-x-0", // Always show on desktop
                isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0" // Toggle on mobile
            )}
        >
            <div className="h-16 flex items-center px-4 border-b border-border justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold shrink-0">
                        D
                    </div>
                    {(!isCollapsed || isOpen) && (
                        <span className="font-bold text-lg text-primary tracking-tight">demo</span>
                    )}
                </div>
                {/* Close button for mobile */}
                <button
                    onClick={() => setIsOpen(false)}
                    className="p-1 lg:hidden text-foreground/50 hover:bg-muted rounded-md"
                >
                    <X size={20} />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4 px-3 scrollbar-hide">
                {menuItems.map((item, index) => (
                    <SidebarItem key={index} item={item} isCollapsed={isCollapsed} />
                ))}
            </div>

            <div className="h-16 p-3 border-t border-border hidden lg:block">
                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-muted text-foreground/50 transition-colors"
                >
                    {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                </button>
            </div>
        </aside>
    );
};

const ChevronLeft = ({ size }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <path d="m15 18-6-6 6-6" />
    </svg>
);

export default Sidebar;
