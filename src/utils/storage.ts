import { SAMPLE_ARTWORKS } from '../data/sampleArtworks';
import { Artwork, ArtworkCategory, CATEGORY_LABELS } from '../types/artwork';

export const STORAGE_KEY = 'artgallery_artworks_v1';

export function generateArtworkId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `obra-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function normalizeText(text: string): string {
  return String(text || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function isValidImageUrl(url: string): boolean {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('data:image/')) return true;
  if (trimmed.startsWith('/src/assets/')) return true;

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function formatArtworkDate(dateString: string): string {
  if (!dateString) return 'Sin fecha';
  const parts = dateString.split('-');
  if (parts.length !== 3) return dateString;
  const year = Number(parts[0]);
  const month = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  const date = new Date(year, month, day);
  if (Number.isNaN(date.getTime())) return dateString;

  return date.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function getArtworkYear(dateString: string): string {
  if (!dateString) return '';
  const year = dateString.split('-')[0];
  return /^\d{4}$/.test(year) ? year : '';
}

export function getCategoryLabel(category: ArtworkCategory | string): string {
  return CATEGORY_LABELS[category as ArtworkCategory] || 'Sin categoría';
}

export function loadStoredArtworks(): Artwork[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeded = SAMPLE_ARTWORKS.map((item) => ({ ...item }));
      saveStoredArtworks(seeded);
      return seeded;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    const seeded = SAMPLE_ARTWORKS.map((item) => ({ ...item }));
    saveStoredArtworks(seeded);
    return seeded;
  } catch {
    return SAMPLE_ARTWORKS.map((item) => ({ ...item }));
  }
}

export function saveStoredArtworks(artworks: Artwork[]): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(artworks));
    return true;
  } catch {
    return false;
  }
}
