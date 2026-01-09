import React from 'react';
import Modal from '../../../components/ui/Modal';
import MultiSelect from '../../../components/ui/MultiSelect';
import { Input, Select, Textarea } from './MasterUI';

const MasterModal = ({
    isOpen,
    onClose,
    editingItem,
    formData,
    setFormData,
    onSubmit,
    type,
    config,
    MOCK_OPTIONS
}) => {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={editingItem ? `Edit ${config.title}` : `Add New ${config.title}`}
            maxWidth="max-w-2xl"
        >
            <form onSubmit={onSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label={`${config.title} Name`}
                        required
                        placeholder={`Enter ${config.title.toLowerCase()} name`}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />

                    {type !== 'technical' && (
                        <div className="space-y-1.5 text-left">
                            <label className="text-sm font-semibold text-foreground/80">
                                {config.title} Image
                            </label>
                            <input
                                type="file"
                                accept="image/*"
                                className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary file:mr-4 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
                                onChange={(e) => setFormData({ ...formData, image: e.target.files[0] })}
                            />
                        </div>
                    )}

                    {type === 'crop' && (
                        <Input
                            label="Crop Days"
                            required
                            type="number"
                            placeholder="Enter crop days"
                            value={formData.cropDays}
                            onChange={(e) => setFormData({ ...formData, cropDays: e.target.value })}
                        />
                    )}

                    {type === 'technical' && (
                        <MultiSelect
                            label="Select Crop"
                            options={MOCK_OPTIONS.crops}
                            value={formData.crop || []}
                            onChange={(val) => setFormData({ ...formData, crop: val })}
                        />
                    )}
                </div>

                {(type === 'crop' || type === 'technical') && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <MultiSelect
                            label="Select Fungas"
                            options={MOCK_OPTIONS.fungas}
                            value={formData.fungas}
                            onChange={(val) => setFormData({ ...formData, fungas: val })}
                        />
                        <MultiSelect
                            label="Select Weeds"
                            options={MOCK_OPTIONS.weeds}
                            value={formData.weeds}
                            onChange={(val) => setFormData({ ...formData, weeds: val })}
                        />
                        <MultiSelect
                            label="Select Insect"
                            options={MOCK_OPTIONS.insect}
                            value={formData.insect}
                            onChange={(val) => setFormData({ ...formData, insect: val })}
                        />
                    </div>
                )}

                <Textarea
                    label="Description"
                    placeholder="Enter description..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />

                {type === 'technical' && (
                    <Textarea
                        label="Warnings"
                        placeholder="Enter warnings..."
                        value={formData.warnings}
                        onChange={(e) => setFormData({ ...formData, warnings: e.target.value })}
                    />
                )}

                <div className="pt-4 flex gap-3">
                    <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 px-4 py-2 border border-border rounded-lg text-sm hover:bg-muted transition-colors font-bold"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
                    >
                        {editingItem ? 'Update' : 'Save'} {config.title}
                    </button>
                </div>
            </form>
        </Modal>
    );
};

export default MasterModal;
