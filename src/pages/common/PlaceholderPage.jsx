import React from 'react';

/**
 * PlaceholderPage - Generic placeholder for under-construction routes
 * 
 * Usage:
 * - Displays a "Coming Soon" or "Under Construction" message
 * - Used for routes that are defined but not yet implemented
 * - Accepts a title prop to customize the page header
 * 
 * @component
 * @param {Object} props
 * @param {string} [props.title] - The title to display on the page
 * @returns {JSX.Element} PlaceholderPage component
 */
const PlaceholderPage = ({ title }) => {
    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
                    <p className="text-muted-foreground">Manage your {title.toLowerCase()} here.</p>
                </div>
                <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-primary/20">
                    Add New
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map((item) => (
                    <div key={item} className="bg-card border border-border p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-4">
                            <div className="w-6 h-6 border-2 border-primary rounded-sm opacity-50"></div>
                        </div>
                        <h3 className="font-semibold mb-1">Statistic {item}</h3>
                        <p className="text-2xl font-bold text-primary">0</p>
                    </div>
                ))}
            </div>

            <div className="mt-8 bg-card border border-border rounded-xl overflow-hidden shadow-sm">
                <div className="p-4 border-b border-border bg-muted/30">
                    <h2 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">Data Overview</h2>
                </div>
                <div className="p-8 text-center">
                    <div className="max-w-xs mx-auto">
                        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                            <div className="w-8 h-8 border-2 border-muted-foreground/30 rounded-full border-dashed animate-spin"></div>
                        </div>
                        <h3 className="text-lg font-medium mb-2">No data available</h3>
                        <p className="text-sm text-muted-foreground">
                            We couldn't find any records for {title}. Try adding a new entry to get started.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlaceholderPage;
