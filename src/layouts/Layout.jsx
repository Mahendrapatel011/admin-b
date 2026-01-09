import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

/**
 * Layout - Main application layout wrapper component
 * 
 * Provides the core structure for the admin dashboard with:
 * - Responsive sidebar (drawer on mobile, fixed on desktop)
 * - Collapsible sidebar on desktop
 * - Header with navigation controls
 * - Main content area with proper spacing
 * - Mobile overlay for sidebar
 * 
 * @component
 * @param {Object} props
 * @param {React.ReactNode} props.children - Page content to render
 * @returns {JSX.Element} Complete layout structure
 * 
 * @example
 * <Layout>
 *   <YourPageComponent />
 * </Layout>
 */
const Layout = ({ children }) => {
    // Sidebar visibility state (mobile drawer)
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    // Sidebar collapsed state (desktop only)
    const [isCollapsed, setIsCollapsed] = useState(false);

    const location = useLocation();
    const [prevPath, setPrevPath] = useState(location.pathname);

    // Close sidebar on mobile when navigating (route changes)
    if (location.pathname !== prevPath) {
        setPrevPath(location.pathname);
        setIsSidebarOpen(false);
    }

    return (
        <div className="flex min-h-screen bg-background text-foreground overflow-x-hidden">
            {/* Sidebar with mobile drawer support */}
            <Sidebar
                isOpen={isSidebarOpen}
                setIsOpen={setIsSidebarOpen}
                isCollapsed={isCollapsed}
                setIsCollapsed={setIsCollapsed}
            />

            <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${isCollapsed ? 'lg:ml-16' : 'lg:ml-64'}`}>
                <Header toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
                <main className="flex-1 overflow-x-hidden p-4 lg:p-6">
                    <div className="container mx-auto max-w-full">
                        {children}
                    </div>
                </main>
            </div>

            {/* Mobile Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}
        </div>
    );
};

export default Layout;
