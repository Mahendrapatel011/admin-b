import React from 'react';
import { Edit2, Trash2, Ban } from 'lucide-react';
import { cn } from '../../../lib/utils';

const LocationTable = ({ data, level, title, onEdit, onDelete, onToggleStatus }) => {
    return (
        <div className="overflow-x-auto flex-1">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-muted/30 text-[10px] uppercase font-bold tracking-widest text-muted-foreground border-b border-border">
                        <th className="px-6 py-4 w-20">S.N.</th>
                        <th className="px-6 py-4">State Name</th>
                        <th className="px-6 py-4">District</th>
                        <th className="px-6 py-4">Post Office</th>
                        <th className="px-6 py-4">Area / Village</th>
                        <th className="px-6 py-4">Tehsil</th>
                        <th className="px-6 py-4">Pincode</th>
                        <th className="px-6 py-4 text-center">Count</th>
                        <th className="px-6 py-4 text-center">Status</th>
                        <th className="px-6 py-4 text-center">Action</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-border text-sm">
                    {data.map((item, idx) => (
                        <tr key={item.id} className="hover:bg-muted/10 transition-colors group">
                            <td className="px-6 py-4 font-bold text-muted-foreground">
                                {(idx + 1).toString().padStart(2, '0')}
                            </td>
                            <td className="px-6 py-4 font-medium text-foreground/80">{item.state || '-'}</td>
                            <td className="px-6 py-4 font-medium text-foreground/80">{item.district || '-'}</td>
                            <td className="px-6 py-4 font-medium text-foreground/80">{item.postOffice || '-'}</td>
                            <td className="px-6 py-4 font-medium text-foreground/80">{item.cityVillage || item.village || item.name || '-'}</td>
                            <td className="px-6 py-4 font-medium text-foreground/80">{item.tehsil || '-'}</td>
                            <td className="px-6 py-4 font-medium text-foreground/80">{item.pincode || '-'}</td>
                            <td className="px-6 py-4 text-center font-bold text-primary">
                                {item.count || 0}
                            </td>
                            <td className="px-6 py-4 text-center">
                                <span className={cn(
                                    "inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider",
                                    item.status === 'Active' ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"
                                )}>
                                    {item.status || 'Active'}
                                </span>
                            </td>
                            <td className="px-6 py-4 text-center">
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        className="sr-only peer"
                                        checked={item.status === 'Active'}
                                        onChange={() => onToggleStatus(item.id)}
                                    />
                                    <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                                </label>
                            </td>
                        </tr>
                    ))}
                    {data.length === 0 && (
                        <tr>
                            <td colSpan={10} className="px-6 py-12 text-center text-muted-foreground italic">
                                No records found.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default LocationTable;
