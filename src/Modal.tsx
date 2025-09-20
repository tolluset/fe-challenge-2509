import type { ReactNode } from 'react';
import React from 'react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  titleId: string;
  descriptionId: string;
  children: ReactNode;
  modalRef?: React.RefObject<HTMLDialogElement>;
}

export const Modal = ({
  open,
  onClose,
  titleId,
  descriptionId,
  children,
  modalRef,
}: ModalProps) => {
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!open) return null;

  return (
    <div
      className="modal-overlay"
      onClick={handleOverlayClick}
    >
      <dialog
        ref={modalRef}
        open={open}
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="modal-dialog"
      >
        {children}
      </dialog>
    </div>
  );
};