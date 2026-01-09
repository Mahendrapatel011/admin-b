import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Award, Layers, ChevronUp, ChevronDown, X, Check, ArrowUp, ArrowDown } from 'lucide-react';
import { cn } from '../../lib/utils';
import Modal from '../../components/ui/Modal';
import EmptyState from '../../components/ui/EmptyState';
import Input from '../../components/ui/Input';

/**
 * DesignationList - Manages employee hierarchy levels and designations
 * 
 * Provides an interface to:
 * - View all designations sorted by hierarchy level
 * - Add new designations with automatic level assignment
 * - Edit existing designation names and levels
 * - Delete designations
 * 
 * Features:
 * - Visual hierarchy indicators (colors, arrows)
 * - Level conflict detection
 * - Validation for names and levels
 * 
 * @component
 * @returns {JSX.Element} DesignationList page component
 */

import { MOCK_DESIGNATIONS } from './designationMockData';

const DesignationList = () => {
    const [designations, setDesignations] = useState(MOCK_DESIGNATIONS);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingDesignation, setEditingDesignation] = useState(null);
    const [formData, setFormData] = useState({ name: '', level: '' });

    const handleOpenModal = (designation = null) => {
        if (designation) {
            setEditingDesignation(designation);
            setFormData({ name: designation.name, level: designation.level.toString() });
        } else {
            setEditingDesignation(null);
            const nextLevel = designations.length > 0 ? Math.max(...designations.map(d => d.level)) + 1 : 1;
            setFormData({ name: '', level: nextLevel.toString() });
        }
        setIsModalOpen(true);
    };

    const [errors, setErrors] = useState({});

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingDesignation(null);
        setFormData({ name: '', level: '' });
        setErrors({});
    };

    const validateField = (name, value) => {
        let error = '';
        if (name === 'name' && !value?.trim()) {
            error = 'Designation name is required';
        }
        if (name === 'level') {
            const level = parseInt(value);
            if (!value || isNaN(level) || level < 1) {
                error = 'Valid level number is required (min 1)';
            }
            // Duplicate check removed to allow insertion/shifting
        }
        return error;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const newErrors = {};
        Object.keys(formData).forEach(key => {
            const error = validateField(key, formData[key]);
            if (error) newErrors[key] = error;
        });

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        const targetLevel = parseInt(formData.level);

        setDesignations(prev => {
            let updatedList = [...prev];

            if (editingDesignation) {
                // Edit / Move Logic
                const oldLevel = editingDesignation.level;

                if (oldLevel !== targetLevel) {
                    // Remove the item being edited temporarily to calculate shifts comfortably
                    updatedList = updatedList.filter(d => d.id !== editingDesignation.id);

                    if (targetLevel < oldLevel) {
                        // Moving UP (e.g. 5 -> 2): Shift items at 2, 3, 4 DOWN to 3, 4, 5
                        updatedList = updatedList.map(d => {
                            if (d.level >= targetLevel && d.level < oldLevel) {
                                return { ...d, level: d.level + 1 };
                            }
                            return d;
                        });
                    } else {
                        // Moving DOWN (e.g. 2 -> 5): Shift items at 3, 4, 5 UP to 2, 3, 4
                        updatedList = updatedList.map(d => {
                            if (d.level > oldLevel && d.level <= targetLevel) {
                                return { ...d, level: d.level - 1 };
                            }
                            return d;
                        });
                    }

                    // Add back the edited item
                    updatedList.push({ ...editingDesignation, name: formData.name, level: targetLevel });
                } else {
                    // Just name update
                    updatedList = updatedList.map(d =>
                        d.id === editingDesignation.id ? { ...d, name: formData.name } : d
                    );
                }

            } else {
                // New Add Logic: Insert at targetLevel
                // Shift all designations with level >= targetLevel up by +1
                updatedList = updatedList.map(d => {
                    if (d.level >= targetLevel) {
                        return { ...d, level: d.level + 1 };
                    }
                    return d;
                });

                updatedList.push({
                    id: Date.now(),
                    name: formData.name,
                    level: targetLevel
                });
            }

            return updatedList.sort((a, b) => a.level - b.level);
        });

        handleCloseModal();
    };

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this designation?')) {
            setDesignations(prev => {
                const itemToDelete = prev.find(d => d.id === id);
                if (!itemToDelete) return prev;

                const deletedLevel = itemToDelete.level;
                // Filter out deleted item AND shift subsequent items up (decrement level)
                return prev
                    .filter(d => d.id !== id)
                    .map(d => {
                        if (d.level > deletedLevel) {
                            return { ...d, level: d.level - 1 };
                        }
                        return d;
                    })
                    .sort((a, b) => a.level - b.level);
            });
        }
    };

    // Sort designations by level (Level 1 is TOP/Highest, so Ascending order)
    const sortedDesignations = [...designations].sort((a, b) => a.level - b.level);

    const getLevelColor = (level) => {
        // Inverse logic: Level 1 is highest priority
        if (designations.length === 0) return 'bg-gray-100 text-gray-700 border-gray-200';

        const maxLevel = Math.max(...designations.map(d => d.level));
        // Calculate inverse strength (1 is strongest)
        // If level is 1, ratio is 1.0. If level is max, ratio is small.
        const percentage = (maxLevel - level + 1) / maxLevel;

        if (level === 1) return 'bg-purple-100 text-purple-700 border-purple-200'; // Top level
        if (percentage >= 0.75) return 'bg-blue-100 text-blue-700 border-blue-200';
        if (percentage >= 0.5) return 'bg-emerald-100 text-emerald-700 border-emerald-200';
        if (percentage >= 0.25) return 'bg-amber-100 text-amber-700 border-amber-200';
        return 'bg-gray-100 text-gray-700 border-gray-200';
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-black text-foreground tracking-tight">Designations</h1>
                    <p className="text-muted-foreground mt-1">Manage employee designations and hierarchy levels</p>
                </div>
                <button
                    onClick={() => handleOpenModal()}
                    className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-primary/20 hover:scale-105 active:scale-95"
                >
                    <Plus size={20} />
                    Add New Designation
                </button>
            </div>

            {/* Info Card */}
            <div className="bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 border border-primary/20 rounded-2xl p-4">
                <div className="flex items-start gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                        <Layers size={20} className="text-primary" />
                    </div>
                    <div>
                        <p className="font-bold text-foreground">Level Hierarchy</p>
                        <p className="text-sm text-muted-foreground mt-0.5">
                            <span className="font-bold text-primary">Level 1</span> represents the <span className="font-bold">HIGHEST</span> designation (Top Management). Larger numbers represent junior positions.
                        </p>
                    </div>
                </div>
            </div>

            {/* Designations Table */}
            <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
                <table className="w-full">
                    <thead className="bg-muted/50 border-b border-border">
                        <tr>
                            <th className="px-6 py-4 text-left text-xs font-black uppercase tracking-widest text-muted-foreground w-20">S.N.</th>
                            <th className="px-6 py-4 text-left text-xs font-black uppercase tracking-widest text-muted-foreground">Designation</th>
                            <th className="px-6 py-4 text-center text-xs font-black uppercase tracking-widest text-muted-foreground w-40">Level Number</th>
                            <th className="px-6 py-4 text-center text-xs font-black uppercase tracking-widest text-muted-foreground w-32">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sortedDesignations.map((designation, index) => (
                            <tr
                                key={designation.id}
                                className="border-b border-border last:border-b-0 hover:bg-muted/20 transition-colors"
                            >
                                <td className="px-6 py-4">
                                    <span className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-sm font-bold text-muted-foreground">
                                        {index + 1}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className={cn(
                                            "w-10 h-10 rounded-xl flex items-center justify-center border",
                                            getLevelColor(designation.level)
                                        )}>
                                            <Award size={18} />
                                        </div>
                                        <span className="font-bold text-foreground">{designation.name}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-center">
                                    <div className="flex items-center justify-center gap-2">
                                        <span className={cn(
                                            "px-4 py-1.5 rounded-full text-sm font-black border",
                                            getLevelColor(designation.level)
                                        )}>
                                            Level {designation.level}
                                        </span>
                                        {/* Min level (1) is TOP -> Up Arrow */}
                                        {designation.level === Math.min(...designations.map(d => d.level)) && (
                                            <ArrowUp size={16} className="text-purple-500" />
                                        )}
                                        {/* Max level is BOTTOM -> Down Arrow */}
                                        {designation.level === Math.max(...designations.map(d => d.level)) && designations.length > 1 && (
                                            <ArrowDown size={16} className="text-gray-400" />
                                        )}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center justify-center gap-2">
                                        <button
                                            onClick={() => handleOpenModal(designation)}
                                            className="p-2 rounded-lg hover:bg-blue-50 text-blue-600 transition-colors"
                                            title="Edit"
                                        >
                                            <Edit2 size={16} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(designation.id)}
                                            className="p-2 rounded-lg hover:bg-rose-50 text-rose-600 transition-colors"
                                            title="Delete"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {designations.length === 0 && (
                    <EmptyState
                        icon={Award}
                        title="No designations added yet"
                        description="Click 'Add New Designation' to get started"
                        variant="compact"
                    />
                )}
            </div>

            {/* Add/Edit Modal */}
            {isModalOpen && (
                <Modal
                    isOpen={isModalOpen}
                    onClose={handleCloseModal}
                    title={editingDesignation ? 'Edit Designation' : 'Add New Designation'}
                    maxWidth="max-w-md"
                >
                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* Designation Name */}
                        <Input
                            label="Designation Name"
                            name="name"
                            icon={Award}
                            value={formData.name}
                            onChange={(e) => {
                                setFormData({ ...formData, name: e.target.value });
                                setErrors(prev => ({ ...prev, name: '' }));
                            }}
                            onBlur={(e) => {
                                const error = validateField('name', e.target.value);
                                if (error) setErrors(prev => ({ ...prev, name: error }));
                            }}
                            placeholder="e.g. Area Manager"
                            required
                            error={errors.name}
                        />

                        {/* Level Number */}
                        <div className="space-y-4">
                            <Input
                                label="Level Number"
                                name="level"
                                type="number"
                                icon={Layers}
                                min="1"
                                value={formData.level}
                                onChange={(e) => {
                                    setFormData({ ...formData, level: e.target.value });
                                    setErrors(prev => ({ ...prev, level: '' }));
                                }}
                                onBlur={(e) => {
                                    const error = validateField('level', e.target.value);
                                    if (error) setErrors(prev => ({ ...prev, level: error }));
                                }}
                                placeholder="e.g. 1 (Top Level)"
                                required
                                error={errors.level}
                            />
                            <p className="text-[10px] text-muted-foreground uppercase tracking-wider bg-muted/30 p-2 rounded-lg border border-border">
                                <span className="font-black text-primary">Info:</span> 1 is the <span className="font-bold">HIGHEST</span> position. Larger numbers mean junior hierarchy.
                            </p>
                        </div>

                        {/* Level Preview */}
                        {formData.level && (
                            <div className={cn(
                                "p-4 rounded-xl border flex items-center justify-between",
                                getLevelColor(parseInt(formData.level) || 1)
                            )}>
                                <div className="flex items-center gap-3">
                                    <Award size={20} />
                                    <span className="font-bold">{formData.name || 'Designation Name'}</span>
                                </div>
                                <span className="text-sm font-black">Level {formData.level}</span>
                            </div>
                        )}

                        {/* Actions */}
                        <div className="flex gap-3 pt-4 border-t border-border">
                            <button
                                type="button"
                                onClick={handleCloseModal}
                                className="flex-1 px-4 py-3 border border-border rounded-xl font-bold text-muted-foreground hover:bg-muted transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="flex-1 px-4 py-3 bg-primary text-primary-foreground rounded-xl font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center justify-center gap-2"
                            >
                                <Check size={18} />
                                {editingDesignation ? 'Update' : 'Add Designation'}
                            </button>
                        </div>
                    </form>
                </Modal>
            )}
        </div>
    );
};

export default DesignationList;
