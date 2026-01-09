import React from 'react';
import Modal from '../../../components/ui/Modal';
import { Input, Select } from './MasterUI';

const LocationModal = ({
    isOpen,
    onClose,
    editingItem,
    formData,
    setFormData,
    onSubmit,
    level,
    title,
    config,
    MOCK_OPTIONS
}) => {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={editingItem ? `Edit ${title}` : `Add New ${title}`}
            maxWidth="max-w-md"
        >
            <form onSubmit={onSubmit} className="space-y-4">
                {config[level].parent === 'state' && (
                    <Select
                        label="Select State Name"
                        required
                        options={MOCK_OPTIONS.state}
                        value={formData.state}
                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    />
                )}

                {config[level].parent === 'district' && (
                    <>
                        <Select
                            label="Select State Name"
                            required
                            options={MOCK_OPTIONS.state}
                            value={formData.state}
                            onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                        />
                        <Select
                            label="Select District Name"
                            required
                            options={MOCK_OPTIONS.district}
                            value={formData.district}
                            onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                        />
                    </>
                )}

                {config[level].parent === 'tehsil' && (
                    <>
                        <Select
                            label="Select State Name"
                            required
                            options={MOCK_OPTIONS.state}
                            value={formData.state}
                            onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                        />
                        <Select
                            label="Select District Name"
                            required
                            options={MOCK_OPTIONS.district}
                            value={formData.district}
                            onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                        />
                        <Select
                            label="Select Tehsil Name"
                            required
                            options={MOCK_OPTIONS.tehsil}
                            value={formData.tehsil}
                            onChange={(e) => setFormData({ ...formData, tehsil: e.target.value })}
                        />
                    </>
                )}

                <Input
                    label={`${title} Name`}
                    required
                    placeholder={config[level].placeholder}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />

                <div className="pt-4 flex gap-3">
                    <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 px-4 py-2 border border-border rounded-lg text-sm font-bold hover:bg-muted transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
                    >
                        {editingItem ? 'Update' : 'Save'} {title}
                    </button>
                </div>
            </form>
        </Modal>
    );
};

export default LocationModal;
