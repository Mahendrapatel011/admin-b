import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { cn } from '../../lib/utils';
import ActionButton from './ActionButton';

/**
 * PageHeader - Reusable page header component
 * 
 * Displays page title, description, optional back button, and action buttons.
 * Responsive layout that stacks on mobile and aligns horizontally on desktop.
 * 
 * @component
 * @param {Object} props
 * @param {string} props.title - Page title
 * @param {string} [props.description] - Page description/subtitle
 * @param {boolean} [props.backButton=false] - Show back navigation button
 * @param {Array<Object>} [props.actions=[]] - Array of action button configs
 * @param {string} [props.className] - Additional CSS classes
 * @returns {JSX.Element} PageHeader component
 * 
 * @example
 * <PageHeader
 *   title="Farmer Management"
 *   description="Manage all registered farmers"
 *   backButton={true}
 *   actions={[
 *     { icon: Plus, label: "Add Farmer", variant: "primary", onClick: handleAdd }
 *   ]}
 * />
 */
const PageHeader = ({
    title,
    description,
    backButton = false,
    actions = [],
    className
}) => {
    const navigate = useNavigate();

    return (
        <div className={cn("flex flex-col md:flex-row md:items-center justify-between gap-4 py-2", className)}>
            <div className="flex items-center gap-4">
                {backButton && (
                    <button
                        onClick={() => navigate(-1)}
                        className="p-2 rounded-full bg-card border border-border hover:bg-muted transition-all text-muted-foreground group"
                    >
                        <ArrowLeft size={20} className="group-hover:-translate-x-0.5 transition-transform" />
                    </button>
                )}
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">{title}</h1>
                    {description && <p className="text-muted-foreground text-sm md:text-base">{description}</p>}
                </div>
            </div>

            {actions.length > 0 && (
                <div className="flex flex-wrap items-center gap-3">
                    {actions.map((action, index) => (
                        <ActionButton
                            key={index}
                            {...action}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default PageHeader;
