import React, { useState, useEffect } from 'react';
import { Plus, Search } from 'lucide-react';

// Components
import QRTable from './components/QRTable';
import QRModal from './components/QRModal';
import Card from '../../components/ui/Card';
import PageHeader from '../../components/ui/PageHeader';

/**
 * PaymentQRSettings - Management of Admin payment QR codes
 * Orchestrates specialized components for UPI QR management.
 * 
 * @component
 */
const PaymentQRSettings = () => {
    // States
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingQR, setEditingQR] = useState(null);
    const [qrData, setQrData] = useState(() => {
        const saved = localStorage.getItem('samraddhi_qr_data');
        return saved ? JSON.parse(saved) : [];
    });

    // Save to localStorage whenever qrData changes
    useEffect(() => {
        localStorage.setItem('samraddhi_qr_data', JSON.stringify(qrData));
    }, [qrData]);

    // Form State
    const [formData, setFormData] = useState({
        bankName: '',
        accountHolder: '',
        qrImage: null,
        isActive: true
    });

    // Handlers
    const handleOpenModal = (qr = null) => {
        if (qr) {
            setEditingQR(qr);
            setFormData({
                bankName: qr.bankName,
                accountHolder: qr.accountHolder,
                qrImage: qr.qrImage,
                isActive: qr.isActive
            });
        } else {
            setEditingQR(null);
            setFormData({
                bankName: '',
                accountHolder: '',
                qrImage: null,
                isActive: true
            });
        }
        setIsModalOpen(true);
    };

    const handleToggleStatus = (id) => {
        setQrData(qrData.map(qr =>
            qr.id === id ? { ...qr, isActive: !qr.isActive } : qr
        ));
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this QR code?')) {
            setQrData(qrData.filter(qr => qr.id !== id));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingQR) {
            setQrData(qrData.map(qr =>
                qr.id === editingQR.id ? { ...qr, ...formData } : qr
            ));
        } else {
            const newQR = {
                id: Date.now(),
                ...formData,
                qrImage: formData.qrImage || 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=NewQR'
            };
            setQrData([...qrData, newQR]);
        }
        setIsModalOpen(false);
    };

    const filteredQRList = qrData.filter(qr =>
        qr.bankName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        qr.accountHolder.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
            <PageHeader
                title="Payment QR Management"
                description="Manage multiple bank QR codes for receiving advance payments."
                actions={[
                    {
                        icon: Plus,
                        label: "Add New QR",
                        variant: "primary",
                        onClick: () => handleOpenModal()
                    }
                ]}
            />

            <Card>
                <div className="space-y-4">
                    {/* Search Bar */}
                    <div className="relative max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                        <input
                            type="text"
                            placeholder="Search by bank or holder name..."
                            className="w-full bg-background border border-border rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    {/* QR Table Component */}
                    <QRTable
                        data={filteredQRList}
                        onToggleStatus={handleToggleStatus}
                        onEdit={handleOpenModal}
                        onDelete={handleDelete}
                    />
                </div>
            </Card>

            {/* QR Modal Component */}
            <QRModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                editingQR={editingQR}
                formData={formData}
                setFormData={setFormData}
                onSubmit={handleSubmit}
            />
        </div>
    );
};

export default PaymentQRSettings;
