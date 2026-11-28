export type ArtworkCategory =
  | 'dibujo'
  | 'pintura'
  | 'ilustracion'
  | 'arte-digital'
  | 'fotografia';

export type AppSection = 'inicio' | 'galeria' | 'favoritos' | 'agregar';

export interface Artwork {
  id: string;
  title: string;
  artist: string;
  description: string;
  category: ArtworkCategory;
  createdAt: string;
  imageUrl: string;
  isFavorite: boolean;
}

export interface ArtworkPayload {
  title: string;
  artist: string;
  description: string;
  category: ArtworkCategory;
  createdAt: string;
  imageUrl: string;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

export const CATEGORY_OPTIONS: ReadonlyArray<{
  value: ArtworkCategory;
  label: string;
}> = [
  { value: 'dibujo', label: 'Dibujo' },
  { value: 'pintura', label: 'Pintura' },
  { value: 'ilustracion', label: 'Ilustración' },
  { value: 'arte-digital', label: 'Arte digital' },
  { value: 'fotografia', label: 'Fotografía' },
];

export const CATEGORY_LABELS: Record<ArtworkCategory, string> = {
  dibujo: 'Dibujo',
  pintura: 'Pintura',
  ilustracion: 'Ilustración',
  'arte-digital': 'Arte digital',
  fotografia: 'Fotografía',
};
