import { Heart, Pencil, Trash2, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Artwork } from '../types/artwork';
import { formatArtworkDate, getCategoryLabel } from '../utils/storage';
import { ArtworkImage } from './ArtworkImage';

interface ArtworkDetailModalProps {
  artwork: Artwork | null;
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
  onEdit: (artwork: Artwork) => void;
  onRequestDelete: (artwork: Artwork) => void;
}

export function ArtworkDetailModal({
  artwork,
  onClose,
  onToggleFavorite,
  onEdit,
  onRequestDelete,
}: ArtworkDetailModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!artwork) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [artwork, onClose]);

  if (!artwork) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1A22]/70 p-4 backdrop-blur-sm sm:p-6"
    >
      <div className="relative grid max-h-[92vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-2xl bg-white shadow-2xl md:grid-cols-12">
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalles de la obra"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E7E0D7] bg-white/95 text-[#241F26] transition-colors hover:bg-[#F3EEE7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D597A]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Media viewer */}
        <div className="flex min-h-[280px] items-center justify-center bg-[#F3EEE7] md:col-span-7 md:min-h-[460px]">
          <ArtworkImage
            src={artwork.imageUrl}
            alt={`${artwork.title} — ${artwork.artist}`}
            title={artwork.title}
            loading="eager"
            className="h-full max-h-[76vh] w-full object-cover"
          />
        </div>

        {/* Curatorial metadata & actions */}
        <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 pr-10 text-xs font-medium text-[#756A7B]">
              <span className="text-[#6D597A]">{getCategoryLabel(artwork.category)}</span>
              <span aria-hidden="true">·</span>
              <span>{formatArtworkDate(artwork.createdAt)}</span>
            </div>

            <h2
              id="detail-modal-title"
              className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#241F26]"
            >
              {artwork.title}
            </h2>

            <p className="mt-1.5 text-sm text-[#625967]">
              Por <span className="font-semibold text-[#241F26]">{artwork.artist}</span>
            </p>

            <div className="my-5 h-px bg-[#EAE3DA]" />

            <p className="whitespace-pre-line text-sm leading-relaxed text-[#4F4754]">
              {artwork.description}
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => onToggleFavorite(artwork.id)}
              aria-pressed={artwork.isFavorite}
              className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D597A] ${
                artwork.isFavorite
                  ? 'border-[#C98597] bg-[#FBF0F3] text-[#9E4A60] hover:bg-[#F6E2E7]'
                  : 'border-[#E2DAD0] bg-[#FAF8F5] text-[#241F26] hover:border-[#B56576] hover:bg-[#FBF0F3]'
              }`}
            >
              <Heart
                className="h-4 w-4"
                fill={artwork.isFavorite ? 'currentColor' : 'none'}
              />
              <span>
                {artwork.isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
              </span>
            </button>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onEdit(artwork)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#DBD2C7] bg-white px-4 py-2 text-sm font-medium text-[#241F26] transition-colors hover:bg-[#F3EEE7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D597A]"
              >
                <Pencil className="h-4 w-4" />
                <span>Editar</span>
              </button>

              <button
                type="button"
                onClick={() => onRequestDelete(artwork)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#ECCACA] bg-[#FDF4F4] px-4 py-2 text-sm font-medium text-[#A43843] transition-colors hover:bg-[#A43843] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A43843]"
              >
                <Trash2 className="h-4 w-4" />
                <span>Eliminar</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
