import React from 'react';
import { Banknote, User, Edit2, Trash2, QrCode } from 'lucide-react';
import { cn } from '../../../lib/utils';

const QRTable = ({ data, onToggleStatus, onEdit, onDelete }) => {
    return (
        <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-muted/30 text-[10px] uppercase font-bold tracking-widest text-muted-foreground border-b border-border">
                        <th className="px-6 py-4 w-16">S.N.</th>
                        <th className="px-6 py-4">Bank Details</th>
                        <th className="px-6 py-4">QR Image</th>
                        <th className="px-6 py-4 text-center">Status</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-border">
                    {data.map((qr, index) => (
                        <tr key={qr.id} className="group hover:bg-muted/10 transition-colors">
                            <td className="px-6 py-4">
                                <span className="text-sm font-medium text-muted-foreground">
                                    {(index + 1).toString().padStart(2, '0')}
                                </span>
                            </td>
                            <td className="px-6 py-4">
                                <div className="space-y-1">
                                    <div className="font-bold text-sm text-foreground flex items-center gap-2">
                                        <Banknote size={14} className="text-primary" />
                                        {qr.bankName}
                                    </div>
                                    <div className="text-xs text-muted-foreground flex items-center gap-2">
                                        <User size={12} />
                                        {qr.accountHolder}
                                    </div>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <div className="w-12 h-12 rounded-lg border border-border p-1 bg-white flex items-center justify-center group-hover:scale-110 transition-transform cursor-pointer overflow-hidden">
                                    <img src={qr.qrImage} alt="QR Code" className="w-full h-full object-contain" />
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex justify-center">
                                    <button
                                        onClick={() => onToggleStatus(qr.id)}
                                        className={cn(
                                            "relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none",
                                            qr.isActive ? "bg-primary" : "bg-muted"
                                        )}
                                    >
                                        <span
                                            className={cn(
                                                "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
                                                qr.isActive ? "translate-x-6" : "translate-x-1"
                                            )}
                                        />
                                    </button>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center justify-end gap-2 text-right">
                                    <button
                                        onClick={() => onEdit(qr)}
                                        className="p-2 text-muted-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-colors"
                                        title="Edit"
                                    >
                                        <Edit2 size={16} />
                                    </button>
                                    <button
                                        onClick={() => onDelete(qr.id)}
                                        className="p-2 text-muted-foreground hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                                        title="Delete"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                    {data.length === 0 && (
                        <tr>
                            <td colSpan="5" className="px-6 py-12 text-center">
                                <div className="flex flex-col items-center justify-center space-y-3 opacity-50">
                                    <QrCode size={48} className="text-muted-foreground" />
                                    <p className="text-sm font-medium">No QR codes found</p>
                                </div>
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default QRTable;
