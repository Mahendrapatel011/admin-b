import React from 'react';
import { Bell, User, Menu } from 'lucide-react';

/**
 * Header - Application header component
 * 
 * Displays the top navigation bar with:
 * - Mobile menu toggle button (visible only on mobile)
 * - Notification bell with indicator
 * - User profile information and avatar
 * 
 * @component
 * @param {Object} props
 * @param {Function} props.toggleSidebar - Callback to toggle sidebar on mobile
 * @returns {JSX.Element} Header component
 */
const Header = ({ toggleSidebar }) => {
    return (
        <header className="h-16 bg-card border-b border-border px-4 lg:px-6 flex items-center justify-between sticky top-0 z-30">
            <div className="flex items-center gap-4 flex-1">
                <button
                    onClick={toggleSidebar}
                    className="p-2 lg:hidden text-muted-foreground hover:bg-muted rounded-md"
                >
                    <Menu size={24} />
                </button>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
                <button className="p-2 rounded-full hover:bg-muted relative text-muted-foreground">
                    <Bell size={20} />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full border-2 border-card"></span>
                </button>
                <div className="flex items-center gap-3 pl-2 sm:pl-4 border-l border-border">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-semibold whitespace-nowrap">Admin User</p>
                        <p className="text-xs text-muted-foreground">Super Admin</p>
                    </div>
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                        <User size={18} className="sm:size-5" />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
