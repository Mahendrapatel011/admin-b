import React from 'react';
import { Calendar, AlertCircle } from 'lucide-react';
import Card from '../../../components/ui/Card';
import Input from '../../../components/ui/Input';
import { cn } from '../../../lib/utils';

/**
 * OrderScheduling - Manage order and delivery dates
 * 
 * @component
 */
const OrderScheduling = ({
    orderDate,
    setOrderDate,
    deliveryDate,
    setDeliveryDate,
    isUrgent,
    setIsUrgent,
    getMinDeliveryDate
}) => {
    return (
        <Card title="Order Scheduling" icon={Calendar} className="h-fit">
            <div className="p-6 space-y-4">
                <Input
                    label="Order Date"
                    type="date"
                    value={orderDate}
                    onChange={(e) => setOrderDate(e.target.value)}
                />
                <div className="space-y-1">
                    <div className="flex justify-between items-center px-1">
                        <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest text-left">Expected Delivery Date</label>
                        <button
                            type="button"
                            onClick={() => setIsUrgent(!isUrgent)}
                            className={cn(
                                "flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider transition-all border",
                                isUrgent
                                    ? "bg-rose-500 text-white border-rose-600 shadow-sm"
                                    : "bg-white text-muted-foreground border-border hover:border-primary/50"
                            )}
                        >
                            <AlertCircle size={10} />
                            {isUrgent ? "Urgent Mode Active" : "Click if Urgent"}
                        </button>
                    </div>
                    <Input
                        type="date"
                        value={deliveryDate}
                        min={getMinDeliveryDate(orderDate, isUrgent)}
                        onChange={(e) => setDeliveryDate(e.target.value)}
                        className={cn(isUrgent && "border-rose-300 focus:border-rose-500 focus:ring-rose-500/20")}
                    />
                    {!isUrgent && (
                        <p className="text-[9px] text-muted-foreground italic px-1">
                            Note: Minimum 8-day delivery time applied.
                        </p>
                    )}
                </div>
            </div>
        </Card>
    );
};

export default OrderScheduling;
