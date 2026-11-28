import { useEffect, useRef } from 'react';
import { Artwork } from '../types/artwork';

interface ConfirmDeleteModalProps {
  artwork: Artwork | null;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ConfirmDeleteModal({
  artwork,
  onCancel,
  onConfirm,
}: ConfirmDeleteModalProps) {
  const cancelBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!artwork) return;
    cancelBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [artwork, onCancel]);

  if (!artwork) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-delete-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#1F1A22]/75 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-md rounded-2xl border border-[#E7E0D7] bg-white p-6 shadow-2xl sm:p-7">
        <h2
          id="confirm-delete-title"
          className="font-serif text-2xl font-semibold text-[#241F26]"
        >
          ¿Eliminar esta obra?
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-[#625967]">
          Estás a punto de eliminar{' '}
          <span className="font-semibold text-[#241F26]">«{artwork.title}»</span> de tu
          galería. Esta acción no se puede deshacer.
        </p>

        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button
            ref={cancelBtnRef}
            type="button"
            onClick={onCancel}
            className="min-h-[42px] rounded-lg border border-[#DBD2C7] bg-white px-4 py-2 text-sm font-medium text-[#241F26] transition-colors hover:bg-[#F3EEE7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D597A]"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="min-h-[42px] rounded-lg bg-[#A43843] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#8A2C36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A43843]"
          >
            Sí, eliminar obra
          </button>
        </div>
      </div>
    </div>
  );
}
