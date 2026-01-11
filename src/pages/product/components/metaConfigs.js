import {
    Layers, LayoutGrid, Box, FileSpreadsheet,
    CheckCircle2, XCircle, Clock, AlertTriangle,
    Sprout, Bug, ShieldAlert, Flower2, FlaskConical
} from 'lucide-react';

export const META_CONFIGS = {
    category: {
        title: 'Product Category',
        icon: Layers,
        stats: [
            { label: 'Total Categories', value: '0', icon: Layers, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Active', value: '0', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Inactive', value: '0', icon: XCircle, color: 'text-rose-600', bg: 'bg-rose-50' },
            { label: 'Recently Added', value: '0', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
        ]
    },
    'sub-category': {
        title: 'Product Sub-Category',
        icon: LayoutGrid,
        stats: [
            { label: 'Total Sub-Categories', value: '0', icon: LayoutGrid, color: 'text-indigo-600', bg: 'bg-indigo-50' },
            { label: 'Linked Categories', value: '0', icon: Layers, color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Unlinked', value: '0', icon: AlertTriangle, color: 'text-rose-600', bg: 'bg-rose-50' },
            { label: 'Active', value: '0', icon: CheckCircle2, color: 'text-blue-600', bg: 'bg-blue-50' },
        ]
    },
    sku: {
        title: 'Product SKU',
        icon: Box,
        stats: [
            { label: 'Total SKUs', value: '0', icon: Box, color: 'text-violet-600', bg: 'bg-violet-50' },
            { label: 'Available', value: '0', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Low Stock', value: '0', icon: AlertTriangle, color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Out of Stock', value: '0', icon: XCircle, color: 'text-rose-600', bg: 'bg-rose-50' },
        ]
    },
    schemas: {
        title: 'Product Schemas',
        icon: FileSpreadsheet,
        stats: [
            { label: 'Total Schemas', value: '0', icon: FileSpreadsheet, color: 'text-cyan-600', bg: 'bg-cyan-50' },
            { label: 'Active Schemas', value: '0', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Pending', value: '0', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Legacy', value: '0', icon: Box, color: 'text-muted-foreground', bg: 'bg-muted/50' },
        ]
    },
    crop: {
        title: 'Master Crops',
        icon: Sprout,
        stats: [
            { label: 'Total Crops', value: '0', icon: Sprout, color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Active', value: '0', icon: CheckCircle2, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Inactive', value: '0', icon: XCircle, color: 'text-rose-600', bg: 'bg-rose-50' },
            { label: 'Recently Added', value: '0', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
        ]
    },
    insect: {
        title: 'Master Insects',
        icon: Bug,
        stats: [
            { label: 'Total Insects', value: '0', icon: Bug, color: 'text-rose-600', bg: 'bg-rose-50' },
            { label: 'Active', value: '0', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Critical', value: '0', icon: AlertTriangle, color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Recently Added', value: '0', icon: Clock, color: 'text-blue-600', bg: 'bg-blue-50' },
        ]
    },
    fungus: {
        title: 'Master Fungus',
        icon: ShieldAlert,
        stats: [
            { label: 'Total Fungus', value: '0', icon: ShieldAlert, color: 'text-orange-600', bg: 'bg-orange-50' },
            { label: 'Active', value: '0', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Inactive', value: '0', icon: XCircle, color: 'text-rose-600', bg: 'bg-rose-50' },
            { label: 'Recently Added', value: '0', icon: Clock, color: 'text-blue-600', bg: 'bg-blue-50' },
        ]
    },
    weed: {
        title: 'Master Weeds',
        icon: Flower2,
        stats: [
            { label: 'Total Weeds', value: '0', icon: Flower2, color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Active', value: '0', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Inactive', value: '0', icon: XCircle, color: 'text-rose-600', bg: 'bg-rose-50' },
            { label: 'Recently Added', value: '0', icon: Clock, color: 'text-blue-600', bg: 'bg-blue-50' },
        ]
    },
    technical: {
        title: 'Master Technicals',
        icon: FlaskConical,
        stats: [
            { label: 'Total Technicals', value: '0', icon: FlaskConical, color: 'text-indigo-600', bg: 'bg-indigo-50' },
            { label: 'Active', value: '0', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Recently Added', value: '0', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Commonly Used', value: '0', icon: Layers, color: 'text-blue-600', bg: 'bg-blue-50' },
        ]
    }
};
