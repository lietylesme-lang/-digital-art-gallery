import { Heart } from 'lucide-react';
import { Artwork } from '../types/artwork';
import { getArtworkYear, getCategoryLabel } from '../utils/storage';
import { ArtworkImage } from './ArtworkImage';

interface ArtworkCardProps {
  artwork: Artwork;
  onSelect: (id: string) => void;
  onToggleFavorite: (id: string) => void;
}

export function ArtworkCard({
  artwork,
  onSelect,
  onToggleFavorite,
}: ArtworkCardProps) {
  const year = getArtworkYear(artwork.createdAt);

  return (
    <article
      tabIndex={0}
      role="button"
      onClick={() => onSelect(artwork.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(artwork.id);
        }
      }}
      aria-label={`Ver detalles de ${artwork.title} por ${artwork.artist}`}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border border-[#E7E0D7] bg-white transition-transform duration-300 ease-out hover:-translate-y-1 hover:border-[#CFC4B8] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D597A]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFEAE2]">
        <ArtworkImage
          src={artwork.imageUrl}
          alt={`${artwork.title} — ${artwork.artist}`}
          title={artwork.title}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(artwork.id);
          }}
          aria-pressed={artwork.isFavorite}
          aria-label={
            artwork.isFavorite
              ? `Quitar "${artwork.title}" de favoritos`
              : `Marcar "${artwork.title}" como favorita`
          }
          className={`absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full border transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D597A] ${
            artwork.isFavorite
              ? 'border-[#A7566B] bg-[#B56576] text-white shadow-sm'
              : 'border-white/70 bg-white/90 text-[#524957] backdrop-blur-sm hover:text-[#B56576]'
          }`}
        >
          <Heart
            className="h-4 w-4"
            fill={artwork.isFavorite ? 'currentColor' : 'none'}
            strokeWidth={2}
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-[#756A7B]">
            <span className="text-[#6D597A]">{getCategoryLabel(artwork.category)}</span>
            {year && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{year}</span>
              </>
            )}
          </div>
          <h3 className="mt-1.5 font-serif text-xl font-semibold leading-snug text-[#241F26] transition-colors group-hover:text-[#5A4668]">
            {artwork.title}
          </h3>
          <p className="mt-1 text-sm text-[#625967]">{artwork.artist}</p>
        </div>
      </div>
    </article>
  );
}
