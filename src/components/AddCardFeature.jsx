import { useState } from 'react';
import Button from './ui_tools/Button';

function AddCardFeature() {
    const [isOpen, setIsOpen] = useState(false);

    function openModal() {
        setIsOpen(true);
    }

    function closeModal() {
        setIsOpen(false);
    }

    return (
        <>
            <Button
                label="Add Card"
                color="var(--dusk-blue)"
                onClick={openModal}
            />

            {isOpen && (
                <div>This feature is in development... stay tuned!</div>

            )}
        </>
    );
}
export default AddCardFeature;