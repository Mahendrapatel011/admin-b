import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';

const MasterTable = ({ data, type, config, searchTerm, onEdit, onDelete }) => {
    const filteredData = data.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="overflow-x-auto flex-1">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-muted/30 text-xs uppercase tracking-wider text-muted-foreground border-b border-border">
                        <th className="px-6 py-4 font-semibold w-24">Sr. No.</th>
                        <th className="px-6 py-4 font-semibold uppercase">{config.title} Name</th>
                        {type === 'crop' && <th className="px-6 py-4 font-semibold uppercase">Crop Days</th>}
                        {type === 'technical' && <th className="px-6 py-4 font-semibold uppercase">Crop</th>}
                        <th className="px-6 py-4 font-semibold text-right uppercase">Action</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-border">
                    {filteredData.map((item, idx) => (
                        <tr key={item.id} className="hover:bg-muted/20 transition-colors group">
                            <td className="px-6 py-4 font-medium text-muted-foreground">
                                {(idx + 1).toString().padStart(2, '0')}
                            </td>
                            <td className="px-6 py-4">
                                <span className="font-bold text-foreground">{item.name}</span>
                            </td>
                            {type === 'crop' && (
                                <td className="px-6 py-4">
                                    <span className="text-sm font-medium text-muted-foreground">{item.cropDays} Days</span>
                                </td>
                            )}
                            {type === 'technical' && (
                                <td className="px-6 py-4">
                                    <span className="text-sm font-medium text-muted-foreground">
                                        {Array.isArray(item.crop) ? item.crop.join(', ') : item.crop || 'N/A'}
                                    </span>
                                </td>
                            )}
                            <td className="px-6 py-4 text-right">
                                <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button
                                        onClick={() => onEdit(item)}
                                        className="p-2 rounded-lg hover:bg-primary/10 text-primary transition-colors"
                                        title="Edit"
                                    >
                                        <Edit2 size={16} />
                                    </button>
                                    <button
                                        onClick={() => onDelete(item.id)}
                                        className="p-2 rounded-lg hover:bg-destructive/10 text-destructive transition-colors"
                                        title="Delete"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                    {filteredData.length === 0 && (
                        <tr>
                            <td colSpan={type === 'crop' || type === 'technical' ? 5 : 4} className="px-6 py-12 text-center text-muted-foreground italic">
                                No records found matching "{searchTerm}"
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default MasterTable;
