import React from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '../../lib/utils';

const Loader = ({ className, text = "Loading..." }) => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[200px] w-full gap-3 p-8">
            <Loader2 className={cn("h-8 w-8 animate-spin text-primary", className)} />
            {text && <p className="text-sm font-medium text-muted-foreground animate-pulse">{text}</p>}
        </div>
    );
};

export default Loader;
