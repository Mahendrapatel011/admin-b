import React from 'react';
import { cn } from '../../lib/utils';

/**
 * Card - Reusable card container component
 * 
 * A styled container with border, rounded corners, and shadow.
 * Automatically becomes interactive (clickable) when onClick is provided.
 * 
 * @component
 * @param {Object} props
 * @param {React.ReactNode} props.children - Card content
 * @param {string} [props.className] - Additional CSS classes
 * @param {Function} [props.onClick] - Click handler (makes card interactive)
 * @param {Object} props...props - Additional HTML div attributes
 * @returns {JSX.Element} Card component
 * 
 * @example
 * <Card className="p-6">
 *   <h3>Card Title</h3>
 *   <p>Card content</p>
 * </Card>
 */
const Card = ({ children, className, onClick, ...props }) => {
    return (
        <div
            onClick={onClick}
            className={cn(
                "bg-card border border-border rounded-xl shadow-sm transition-all",
                onClick && "cursor-pointer hover:shadow-md hover:border-primary/50",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
};

export default Card;
