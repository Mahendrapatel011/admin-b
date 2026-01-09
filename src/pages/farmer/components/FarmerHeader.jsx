import React from 'react';
import { ChevronLeft, Star, Download, Edit2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import StatusBadge from '../../../components/ui/StatusBadge';

const FarmerHeader = ({ farmer, onExport, onEdit }) => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
                <button
                    onClick={() => navigate(-1)}
                    className="p-2 rounded-lg border border-border hover:bg-muted transition-colors"
                >
                    <ChevronLeft size={20} />
                </button>
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl ring-4 ring-background">
                    {farmer.avatar}
                </div>
                <div>
                    <div className="flex items-center gap-3">
                        <h1 className="text-2xl font-bold tracking-tight text-foreground">{farmer.name}</h1>
                        <StatusBadge
                            status={farmer.type}
                            variant={farmer.type === 'Gold' ? 'warning' : farmer.type === 'Platinum' ? 'primary' : farmer.type === 'Silver' ? 'success' : 'default'}
                            icon={Star}
                        />
                    </div>
                    <p className="text-muted-foreground text-sm font-medium">Farmer ID: {farmer.id}</p>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <button
                    onClick={onExport}
                    className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm font-semibold hover:bg-muted transition-all"
                >
                    <Download size={16} />
                    Export
                </button>
                <button
                    onClick={onEdit}
                    className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm font-semibold hover:bg-muted transition-all"
                >
                    <Edit2 size={16} />
                    Edit Profile
                </button>
            </div>
        </div>
    );
};

export default FarmerHeader;
