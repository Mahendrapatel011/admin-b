import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
    ArrowLeft, Download, ArrowUpRight, ArrowDownLeft, RefreshCcw,
    Edit2, Trash2, AlertTriangle
} from 'lucide-react';

// Components
import PageHeader from '../../components/ui/PageHeader';
import DataTable from '../../components/ui/DataTable';
import StockProductSummary from './components/StockProductSummary';
import StockHistoryModals from './components/StockHistoryModals';

// Mock Data & Helpers
// Mock Data removed - Waiting for Backend History API
// import { getInitialHistory } from './mockData';

const StockHistory = () => {
    // const { id, stockId } = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    const passedProduct = location.state?.product || {
        product: 'Loading...', sku: '...', category: '...', quantity: 0, unit: 'Units', status: 'Available'
    };

    const [history, setHistory] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [searchTerm, setSearchTerm] = useState('');

    const [modals, setModals] = useState({ edit: false, delete: false });
    const [selectedTransaction, setSelectedTransaction] = useState(null);
    const [editForm, setEditForm] = useState({ batchNumber: '', mfgPrice: '', expiryDate: '', quantity: '' });

    // Pagination Logic
    const filteredHistory = history.filter(item =>
        item.batchNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.type.toLowerCase().includes(searchTerm.toLowerCase())
    );
    const totalPages = Math.ceil(filteredHistory.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentData = filteredHistory.slice(startIndex, startIndex + itemsPerPage);

    // Handlers
    const handleEdit = (transaction) => {
        setSelectedTransaction(transaction);
        setEditForm({
            batchNumber: transaction.batchNumber,
            mfgPrice: transaction.mfgPrice,
            expiryDate: transaction.expiryDate,
            quantity: transaction.quantity
        });
        setModals(prev => ({ ...prev, edit: true }));
    };

    const handleSaveEdit = () => {
        setHistory(prev => prev.map(item => item.id === selectedTransaction.id ? { ...item, ...editForm } : item));
        setModals(prev => ({ ...prev, edit: false }));
    };

    const handleConfirmDelete = () => {
        setHistory(prev => prev.filter(item => item.id !== selectedTransaction.id));
        setModals(prev => ({ ...prev, delete: false }));
    };

    const columns = [
        { header: 'Date & Time', accessor: 'date', className: 'whitespace-nowrap', cellClassName: 'text-muted-foreground whitespace-nowrap text-sm' },
        {
            header: 'Type',
            cell: (row) => (
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider
                    ${row.type === 'Inward' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                        row.type === 'Outward' ? 'bg-rose-50 text-rose-700 border border-rose-100' :
                            row.type === 'Expired' ? 'bg-red-50 text-red-700 border border-red-100' : 'bg-orange-50 text-orange-700 border border-orange-100'}`}>
                    {row.type === 'Inward' ? <ArrowDownLeft size={12} /> : row.type === 'Outward' ? <ArrowUpRight size={12} /> : row.type === 'Expired' ? <AlertTriangle size={12} /> : <RefreshCcw size={12} />}
                    {row.type}
                </span>
            )
        },
        {
            header: 'Expiry Date',
            cell: (row) => <span className="text-sm font-medium text-foreground whitespace-nowrap">{new Date(row.expiryDate).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}</span>
        },
        { header: 'Mfg. Price', className: 'text-right', cellClassName: 'text-right whitespace-nowrap', cell: (row) => <span className="font-medium">₹{row.mfgPrice}</span> },
        { header: 'Batch Number', cell: (row) => <span className="font-mono text-xs font-bold text-foreground">{row.batchNumber}</span> },
        {
            header: 'Quantity', className: 'text-right', cellClassName: 'text-right',
            cell: (row) => <span className={`font-bold ${row.type === 'Inward' ? 'text-emerald-600' : row.type === 'Expired' ? 'text-red-600' : 'text-rose-600'}`}>{row.type === 'Inward' ? '+' : '-'}{row.quantity}</span>
        },
        {
            header: passedProduct.status === 'Expired' ? 'Total Loss' : 'Balance',
            className: 'text-right', cellClassName: passedProduct.status === 'Expired' ? 'text-right font-bold text-red-600' : 'text-right font-mono font-bold text-foreground',
            cell: (row) => passedProduct.status === 'Expired' ? `₹${(row.mfgPrice * row.quantity).toLocaleString()}` : row.balance
        },
        {
            header: 'Actions',
            cell: (row) => (
                <div className="flex justify-end items-center gap-2">
                    {passedProduct.status !== 'Expired' && (
                        <button onClick={() => handleEdit(row)} className="p-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-md transition-all" title="Edit"><Edit2 size={16} /></button>
                    )}
                    <button onClick={() => { setSelectedTransaction(row); setModals(prev => ({ ...prev, delete: true })); }} className="p-1.5 bg-rose-50 text-rose-600 hover:bg-rose-100 rounded-md transition-all" title="Delete"><Trash2 size={16} /></button>
                </div>
            )
        }
    ];

    const totalExpired = passedProduct.status === 'Expired' ? history.reduce((acc, curr) => acc + curr.quantity, 0) : 0;
    const totalLoss = passedProduct.status === 'Expired' ? `₹${history.reduce((acc, curr) => acc + (curr.mfgPrice * curr.quantity), 0).toLocaleString()}` : `0 ${passedProduct.unit}`;

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
                <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-4 transition-colors"><ArrowLeft size={16} /><span>Back to Godown</span></button>
                <PageHeader title={`Stock History: ${passedProduct.product}`} description={`View detailed transaction logs for SKU: ${passedProduct.sku}`}
                    actions={[{ label: "Export History", icon: Download, variant: "outline", onClick: () => alert('Exporting...') }]} />
            </div>

            <StockProductSummary product={passedProduct} totalExpired={totalExpired} totalLoss={totalLoss} />

            <DataTable title="Transaction Log" columns={columns} data={currentData} searchPlaceholder="Search transactions..." searchValue={searchTerm} onSearchChange={setSearchTerm}
                pagination={{
                    currentPage, totalPages, onPageChange: setCurrentPage, pageSize: itemsPerPage, onPageSizeChange: setItemsPerPage,
                    totalEntries: filteredHistory.length, startEntry: startIndex + 1, endEntry: Math.min(startIndex + itemsPerPage, filteredHistory.length)
                }} />

            <StockHistoryModals
                isEditModalOpen={modals.edit} setIsEditModalOpen={(val) => setModals(p => ({ ...p, edit: val }))}
                isDeleteModalOpen={modals.delete} setIsDeleteModalOpen={(val) => setModals(p => ({ ...p, delete: val }))}
                selectedTransaction={selectedTransaction} editForm={editForm}
                handleEditFormChange={(field, value) => setEditForm(prev => ({ ...prev, [field]: value }))}
                handleSaveEdit={handleSaveEdit} handleConfirmDelete={handleConfirmDelete} />
        </div>
    );
};

export default StockHistory;
