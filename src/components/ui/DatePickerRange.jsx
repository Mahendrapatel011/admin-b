import React from 'react';
import { Calendar } from 'lucide-react';

/**
 * DatePickerRange - Date range selection component
 * 
 * Provides inputs for start and end dates with optional labels and specific styling.
 * Supports clearing the selection.
 * 
 * @component
 * @param {Object} props
 * @param {string} [props.start] - Start date value (YYYY-MM-DD)
 * @param {string} [props.end] - End date value (YYYY-MM-DD)
 * @param {Function} props.onStartChange - Callback when start date changes
 * @param {Function} props.onEndChange - Callback when end date changes
 * @param {Function} [props.onClear] - Callback to clear selection
 * @param {boolean} [props.showLabels=true] - Whether to show "From" and "To" labels
 * @returns {JSX.Element} DatePickerRange component
 * 
 * @example
 * <DatePickerRange
 *   start={startDate}
 *   end={endDate}
 *   onStartChange={setStartDate}
 *   onEndChange={setEndDate}
 *   onClear={() => { setStartDate(''); setEndDate(''); }}
 * />
 */
const DatePickerRange = ({
    start,
    end,
    onStartChange,
    onEndChange,
    onClear,
    showLabels = true
}) => {
    return (
        <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
                {showLabels && <span className="text-[10px] font-bold text-muted-foreground uppercase">From</span>}
                <input
                    type="date"
                    value={start || ''}
                    onChange={(e) => onStartChange(e.target.value)}
                    className="bg-background border border-border rounded-lg px-2 py-1.5 text-xs font-bold focus:ring-2 focus:ring-primary/20 outline-none transition-all hover:border-primary/50"
                />
            </div>
            <div className="flex items-center gap-2">
                {showLabels && <span className="text-[10px] font-bold text-muted-foreground uppercase">To</span>}
                <input
                    type="date"
                    value={end || ''}
                    onChange={(e) => onEndChange(e.target.value)}
                    className="bg-background border border-border rounded-lg px-2 py-1.5 text-xs font-bold focus:ring-2 focus:ring-primary/20 outline-none transition-all hover:border-primary/50"
                />
            </div>
            {(start || end) && onClear && (
                <button
                    onClick={onClear}
                    className="text-[10px] font-bold text-rose-600 hover:text-rose-700 underline focus:outline-none"
                >
                    Clear Filter
                </button>
            )}
        </div>
    );
};

export default DatePickerRange;
