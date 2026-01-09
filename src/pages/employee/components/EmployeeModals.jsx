import React from 'react';
import Modal from '../../../components/ui/Modal';
import EmployeeForm from '../../../components/features/employee/EmployeeForm';

/**
 * EmployeeModals - Orchestrates employee-related modal forms
 * 
 * @component
 */
const EmployeeModals = ({
    isOpen,
    onClose,
    formMode,
    role,
    onSubmit
}) => {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={formMode === 'full' ? `Register ${role}` : `Create ${role} Profile (Admin-Only)`}
            maxWidth={formMode === 'full' ? "max-w-4xl" : "max-w-2xl"}
        >
            <EmployeeForm
                mode={formMode}
                role={role}
                onSubmit={(data) => {
                    console.log('Form Submitted:', data);
                    onSubmit();
                }}
            />
        </Modal>
    );
};

export default EmployeeModals;
