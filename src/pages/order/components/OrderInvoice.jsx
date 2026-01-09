import React, { useRef } from 'react';
import { Printer, Download, X, FileText, CheckCircle2 } from 'lucide-react';

import ActionButton from '../../../components/ui/ActionButton';

/**
 * OrderInvoice - Professional tax invoice view
 * Designed for both screen preview and high-quality Printing
 */
const OrderInvoice = ({ order, onClose }) => {
    const printRef = useRef(null);

    if (!order) return null;

    const handlePrint = () => {
        const printContent = printRef.current;
        const windowUrl = 'about:blank';
        const uniqueName = new Date();
        const windowName = 'Print' + uniqueName.getTime();
        const printWindow = window.open(windowUrl, windowName, 'left=50000,top=50000,width=0,height=0');

        printWindow.document.write(`
            <html>
                <head>
                    <title>Invoice - ${order.id}</title>
                    <script src="https://cdn.tailwindcss.com"></script>
                    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
                    <style>
                        body { font-family: 'Poppins', sans-serif; }
                        @media print {
                            .no-print { display: none; }
                            body { padding: 40px; }
                        }
                    </style>
                </head>
                <body>
                    ${printContent.innerHTML}
                    <script>
                        window.onload = function() {
                            window.print();
                            window.close();
                        };
                    </script>
                </body>
            </html>
        `);
        printWindow.document.close();
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 md:p-8 animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-300">
                {/* Header Actions */}
                <div className="px-6 py-4 border-b border-border flex items-center justify-between bg-white sticky top-0 z-10">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                            <FileText size={20} />
                        </div>
                        <div>
                            <h3 className="text-sm font-black uppercase tracking-widest">Tax Invoice</h3>
                            <p className="text-[10px] text-muted-foreground font-bold">{order.id}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={handlePrint}
                            className="flex items-center gap-2 px-4 py-2 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
                        >
                            <Printer size={14} />
                            Print Invoice
                        </button>
                        <button
                            onClick={onClose}
                            className="p-2 rounded-xl border border-border hover:bg-muted transition-colors"
                        >
                            <X size={20} />
                        </button>
                    </div>
                </div>

                {/* Invoice Content */}
                <div className="flex-1 overflow-y-auto p-8 md:p-12 bg-gray-50/30">
                    <div ref={printRef} className="bg-white p-8 md:p-12 border border-border rounded-lg shadow-sm max-w-[800px] mx-auto min-h-[1000px]">
                        {/* Company Logo & Details */}
                        <div className="flex justify-between items-start mb-12">
                            <div className="space-y-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-black italic">S</div>
                                    <span className="text-xl font-black tracking-tighter text-primary">SAMRADDHI</span>
                                </div>
                                <div className="text-[10px] text-muted-foreground space-y-1 font-medium">
                                    <p>Plot No. 45, Agro Industrial Hub,</p>
                                    <p>Mehsana Highway, Gujarat - 384002</p>
                                    <p>GSTIN: 24AAACS1234A1Z1</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <h1 className="text-4xl font-black text-gray-900 tracking-tighter mb-2 uppercase">Invoice</h1>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black text-primary uppercase tracking-widest"># {order.id}</p>
                                    <p className="text-[10px] text-muted-foreground font-bold uppercase">{order.date}</p>
                                </div>
                            </div>
                        </div>

                        {/* Addresses */}
                        <div className="grid grid-cols-2 gap-12 mb-12 pb-8 border-b border-gray-100">
                            <div>
                                <h6 className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-4">Billing To:</h6>
                                <div className="space-y-1">
                                    <p className="text-sm font-black text-gray-900 uppercase tracking-tight">{order.farmer}</p>
                                    <p className="text-[10px] text-muted-foreground font-medium leading-relaxed max-w-[200px]">{order.address}</p>
                                    <p className="text-[10px] font-bold text-gray-700 font-mono mt-2">{order.phone}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <h6 className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-4">Registration Details:</h6>
                                <div className="space-y-1">
                                    <p className="text-sm font-black text-gray-900 uppercase tracking-tight">{order.officer || 'Direct Order'}</p>
                                    <p className="text-[10px] font-bold text-primary uppercase italic">{order.officerDesignation || 'Farmer Direct'}</p>
                                    <p className="text-[10px] text-muted-foreground font-medium">{order.manager || ''}</p>
                                </div>
                            </div>
                        </div>

                        {/* Items Table */}
                        <div className="mb-12">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-gray-900 text-white border-b-2 border-primary">
                                        <th className="px-4 py-3 text-[10px] font-black uppercase tracking-widest">Description</th>
                                        <th className="px-4 py-3 text-[10px] font-black uppercase tracking-widest text-center">Qty</th>
                                        <th className="px-4 py-3 text-[10px] font-black uppercase tracking-widest text-right">Price</th>
                                        <th className="px-4 py-3 text-[10px] font-black uppercase tracking-widest text-right">GST</th>
                                        <th className="px-4 py-3 text-[10px] font-black uppercase tracking-widest text-right">Amount</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 border-b border-gray-200">
                                    {order.itemsList?.map((item, idx) => (
                                        <tr key={idx}>
                                            <td className="px-4 py-5 text-xs">
                                                <div className="font-black text-gray-900 uppercase tracking-tight">{item.name}</div>
                                                <div className="text-[8px] text-muted-foreground font-mono mt-0.5">{item.sku}</div>
                                            </td>
                                            <td className="px-4 py-5 text-center text-xs font-black">{item.qty}</td>
                                            <td className="px-4 py-5 text-right text-xs font-medium text-gray-600">₹{item.price?.toLocaleString()}</td>
                                            <td className="px-4 py-5 text-right text-[10px] font-bold text-primary">{item.gst}%</td>
                                            <td className="px-4 py-5 text-right text-xs font-black text-gray-900">₹{item.total?.toLocaleString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Totals */}
                        <div className="flex justify-end pt-8">
                            <div className="w-full max-w-[280px] space-y-3">
                                <div className="flex justify-between text-xs items-center px-2">
                                    <span className="text-muted-foreground font-bold uppercase tracking-widest">Subtotal</span>
                                    <span className="font-bold text-gray-900">₹{order.subtotal?.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-xs items-center px-2">
                                    <span className="text-muted-foreground font-bold uppercase tracking-widest">Total GST</span>
                                    <span className="font-bold text-gray-900">₹{order.tax?.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-xs items-center px-2">
                                    <span className="text-muted-foreground font-bold uppercase tracking-widest">Discount</span>
                                    <span className="font-bold text-emerald-600">-₹{order.discount?.toLocaleString()}</span>
                                </div>
                                <div className="h-px bg-primary/20 mx-2" />
                                <div className="flex justify-between items-center bg-primary text-white p-4 rounded-xl shadow-lg shadow-primary/20">
                                    <span className="font-black uppercase text-[10px] tracking-widest">Total Amount</span>
                                    <span className="text-xl font-black italic">₹{order.grandTotal?.toLocaleString()}</span>
                                </div>

                                <div className="space-y-1.5 pt-4 px-2">
                                    <div className="flex justify-between text-[10px] items-center">
                                        <span className="text-muted-foreground font-bold uppercase tracking-widest">Advance Paid</span>
                                        <span className="font-black text-emerald-600">₹{order.advance?.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-[10px] items-center">
                                        <span className="text-muted-foreground font-bold uppercase tracking-widest italic">Remaining</span>
                                        <span className="font-black text-rose-600 underline">₹{order.remaining?.toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Footer Notes */}
                        <div className="mt-24 pt-12 border-t border-gray-100 grid grid-cols-2 gap-8 items-end">
                            <div className="space-y-4">
                                <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                                        <CheckCircle2 size={16} />
                                    </div>
                                    <div className="text-[10px] font-black text-emerald-800 uppercase italic">Paid via {order.paymentMethod}</div>
                                </div>
                                <div className="text-[8px] text-muted-foreground leading-relaxed uppercase tracking-widest font-bold opacity-60">
                                    Terms & Conditions:<br />
                                    1. This is a computer generated invoice.<br />
                                    2. Goods once sold will not be taken back.<br />
                                    3. Subject to Mehsana Jurisdiction.
                                </div>
                            </div>
                            <div className="text-center">
                                <div className="w-32 h-1 bg-gray-900 mx-auto mb-2 opacity-10" />
                                <div className="text-[10px] font-black uppercase tracking-tighter text-gray-800 italic">Authorized Signatory</div>
                                <div className="text-[8px] text-muted-foreground font-bold uppercase mt-1 tracking-widest">Samraddhi Agriculture Solutions</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderInvoice;
