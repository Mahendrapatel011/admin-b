import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { cn } from '../../lib/utils';

/**
 * Modal - Reusable modal dialog component
 * 
 * Features:
 * - Backdrop overlay with blur effect
 * - Click outside to close
 * - Close button in header
 * - Prevents body scroll when open
 * - Smooth animations (fade-in, zoom-in)
 * - Scrollable content area
 * - Customizable max width
 * 
 * @component
 * @param {Object} props
 * @param {boolean} props.isOpen - Controls modal visibility
 * @param {Function} props.onClose - Callback when modal should close
 * @param {string} props.title - Modal header title
 * @param {React.ReactNode} props.children - Modal content
 * @param {string} [props.maxWidth='max-w-2xl'] - Tailwind max-width class
 * @returns {JSX.Element|null} Modal component or null if closed
 * 
 * @example
 * <Modal
 *   isOpen={isOpen}
 *   onClose={() => setIsOpen(false)}
 *   title="Add New Item"
 *   maxWidth="max-w-4xl"
 * >
 *   <YourFormComponent />
 * </Modal>
 */
const Modal = ({ isOpen, onClose, title, children, maxWidth = "max-w-2xl" }) => {
    // Prevent body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div
                className="absolute inset-0 bg-background/80 backdrop-blur-sm animate-in fade-in"
                onClick={onClose}
            />
            <div
                className={cn(
                    "relative w-full bg-card border border-border rounded-2xl shadow-2xl animate-in zoom-in-95 duration-200 overflow-hidden flex flex-col max-h-[90vh]",
                    maxWidth
                )}
            >
                <div className="flex items-center justify-between p-6 border-b border-border bg-muted/30">
                    <h2 className="text-xl font-bold tracking-tight text-foreground">{title}</h2>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-full hover:bg-muted text-foreground/50 transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>
                <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default Modal;
