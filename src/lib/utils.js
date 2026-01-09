import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility function for merging Tailwind CSS classes
 * 
 * Combines multiple class names and resolves conflicts using tailwind-merge.
 * This ensures that conflicting Tailwind classes are properly merged, with
 * later classes taking precedence over earlier ones.
 * 
 * @param {...(string|string[]|Object)} inputs - Class names to merge
 * @returns {string} Merged class string
 * 
 * @example
 * cn('px-2 py-1', 'px-4') // Returns: 'py-1 px-4' (px-4 overrides px-2)
 * cn('text-red-500', condition && 'text-blue-500') // Conditional classes
 * cn({ 'bg-primary': isActive, 'bg-muted': !isActive }) // Object syntax
 */
export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

/**
 * Formats or masks a phone number
 * @param {string} phone - Phone number to format
 * @param {boolean} shouldMask - Whether to mask the first 8 digits
 * @returns {string} Formatted/Masked phone number
 */
export function formatPhone(phone, shouldMask = false) {
    if (!phone) return '';
    // Handle standard +91 or raw 10 digit numbers
    const cleanPhone = phone.replace(/\D/g, ''); // Extract digits
    if (shouldMask && cleanPhone.length >= 10) {
        // Keep last 2 digits, mask everything before that in the 10-digit sequence
        const lastTwo = cleanPhone.slice(-2);
        return `********${lastTwo}`;
    }
    return phone;
}
