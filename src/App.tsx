import { ArrowRight, Search, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArtworkCard } from './components/ArtworkCard';
import { ArtworkDetailModal } from './components/ArtworkDetailModal';
import { ArtworkForm } from './components/ArtworkForm';
import { ArtworkImage } from './components/ArtworkImage';
import { ConfirmDeleteModal } from './components/ConfirmDeleteModal';
import { Header } from './components/Header';
import { ToastContainer } from './components/ToastContainer';
import {
  AppSection,
  Artwork,
  ArtworkCategory,
  ArtworkPayload,
  CATEGORY_OPTIONS,
  ToastMessage,
} from './types/artwork';
import {
  generateArtworkId,
  getCategoryLabel,
  loadStoredArtworks,
  normalizeText,
  saveStoredArtworks,
} from './utils/storage';

type CategoryFilter = 'todas' | ArtworkCategory;

export default function App() {
  const [artworks, setArtworks] = useState<Artwork[]>(() => loadStoredArtworks());
  const [activeSection, setActiveSection] = useState<AppSection>('inicio');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('todas');
  const [editingArtwork, setEditingArtwork] = useState<Artwork | null>(null);
  const [detailArtworkId, setDetailArtworkId] = useState<string | null>(null);
  const [pendingDeleteArtwork, setPendingDeleteArtwork] = useState<Artwork | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    saveStoredArtworks(artworks);
  }, [artworks]);

  const addToast = useCallback(
    (message: string, type: ToastMessage['type'] = 'info') => {
      const id = generateArtworkId();
      setToasts((prev) => [...prev, { id, message, type }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 3200);
    },
    []
  );

  const navigateTo = useCallback(
    (section: AppSection, preserveEdit = false) => {
      if (section === 'agregar' && !preserveEdit) {
        setEditingArtwork(null);
      }
      setActiveSection(section);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const favoriteArtworks = useMemo(
    () => artworks.filter((item) => item.isFavorite),
    [artworks]
  );

  const distinctCategoriesCount = useMemo(
    () => new Set(artworks.map((item) => item.category)).size,
    [artworks]
  );

  const featuredArtworks = useMemo(() => {
    const sorted = [...artworks].sort(
      (a, b) => Number(b.isFavorite) - Number(a.isFavorite)
    );
    return sorted.slice(0, 3);
  }, [artworks]);

  const leadArtwork = featuredArtworks[0] ?? null;

  const filteredArtworks = useMemo(() => {
    const normalized = normalizeText(searchQuery);
    return artworks.filter((item) => {
      const matchesCategory =
        selectedCategory === 'todas' || item.category === selectedCategory;
      if (!normalized) return matchesCategory;
      const matchesTitle = normalizeText(item.title).includes(normalized);
      const matchesArtist = normalizeText(item.artist).includes(normalized);
      return matchesCategory && (matchesTitle || matchesArtist);
    });
  }, [artworks, searchQuery, selectedCategory]);

  const detailArtwork = useMemo(
    () => artworks.find((item) => item.id === detailArtworkId) ?? null,
    [artworks, detailArtworkId]
  );

  const handleToggleFavorite = useCallback(
    (id: string) => {
      const target = artworks.find((item) => item.id === id);
      if (!target) return;
      const nextFav = !target.isFavorite;
      setArtworks((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, isFavorite: nextFav } : item
        )
      );
      addToast(
        nextFav
          ? `«${target.title}» añadida a favoritos.`
          : `«${target.title}» eliminada de favoritos.`,
        'info'
      );
    },
    [artworks, addToast]
  );

  const handleFormSubmit = useCallback(
    (payload: ArtworkPayload) => {
      if (editingArtwork) {
        setArtworks((prev) =>
          prev.map((item) =>
            item.id === editingArtwork.id ? { ...item, ...payload } : item
          )
        );
        addToast(`Obra «${payload.title}» actualizada correctamente.`, 'success');
        setEditingArtwork(null);
        navigateTo('galeria');
        return;
      }

      const newArtwork: Artwork = {
        id: generateArtworkId(),
        ...payload,
        isFavorite: false,
      };
      setArtworks((prev) => [newArtwork, ...prev]);
      addToast(`Obra «${newArtwork.title}» registrada en la galería.`, 'success');
      navigateTo('galeria');
    },
    [editingArtwork, addToast, navigateTo]
  );

  const handleStartEdit = useCallback(
    (artwork: Artwork) => {
      setDetailArtworkId(null);
      setEditingArtwork(artwork);
      navigateTo('agregar', true);
    },
    [navigateTo]
  );

  const handleConfirmDelete = useCallback(() => {
    if (!pendingDeleteArtwork) return;
    const deletedTitle = pendingDeleteArtwork.title;
    const deletedId = pendingDeleteArtwork.id;
    setArtworks((prev) => prev.filter((item) => item.id !== deletedId));
    setPendingDeleteArtwork(null);
    setDetailArtworkId(null);
    addToast(`La obra «${deletedTitle}» fue eliminada de la galería.`, 'success');
  }, [pendingDeleteArtwork, addToast]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('todas');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-[#241F26]">
      <Header
        activeSection={activeSection}
        favoritesCount={favoriteArtworks.length}
        onNavigate={(section) => navigateTo(section)}
      />

      <main className="flex-1">
        {/* SECCIÓN 1: INICIO */}
        {activeSection === 'inicio' && (
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
            {/* Editorial Split Hero */}
            <section
              aria-labelledby="hero-heading"
              className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12"
            >
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-xs font-medium tracking-wider text-[#9D5C6E] uppercase">
                  Galería digital personal
                </p>
                <h1
                  id="hero-heading"
                  className="mt-3 max-w-xl text-balance font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[#241F26] sm:text-5xl lg:text-[3.35rem]"
                >
                  Tu colección artística organizada en un solo lugar
                </h1>
                <p className="mt-5 max-w-prose text-base leading-relaxed text-[#5C5361]">
                  ArtGallery reúne dibujos, pinturas, ilustraciones, arte digital y
                  fotografía de artistas emergentes y estudiantes, permitiendo catalogar
                  cada pieza, destacar favoritas y presentarla con claridad.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => navigateTo('galeria')}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#6D597A] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#584664] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D597A]"
                  >
                    <span>Explorar galería</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('agregar')}
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-[#D8CFC3] bg-white px-5 py-2.5 text-sm font-medium text-[#241F26] transition-colors hover:bg-[#F3EEE7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D597A]"
                  >
                    Registrar nueva obra
                  </button>
                </div>
              </div>

              {/* Focal visual anchor matching hero height */}
              <div className="lg:col-span-6">
                {leadArtwork ? (
                  <button
                    type="button"
                    onClick={() => setDetailArtworkId(leadArtwork.id)}
                    className="group block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6D597A]"
                    aria-label={`Ver obra destacada: ${leadArtwork.title}`}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E7E0D7] bg-[#EFEAE2] lg:h-full lg:min-h-[360px]">
                      <ArtworkImage
                        src={leadArtwork.imageUrl}
                        alt={`${leadArtwork.title} — ${leadArtwork.artist}`}
                        title={leadArtwork.title}
                        loading="eager"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <p className="mt-2.5 flex items-center justify-between text-xs text-[#625967]">
                      <span>
                        Obra destacada ·{' '}
                        <span className="font-medium text-[#241F26]">
                          {leadArtwork.title}
                        </span>{' '}
                        — {leadArtwork.artist}
                      </span>
                      <span className="text-[#6D597A] group-hover:underline">
                        Ver detalle
                      </span>
                    </p>
                  </button>
                ) : (
                  <div className="flex h-full min-h-[320px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#D8CFC3] bg-white p-8 text-center">
                    <p className="font-serif text-2xl font-medium text-[#241F26]">
                      Espacio listo para tu primera obra
                    </p>
                    <p className="mt-2 max-w-sm text-sm text-[#625967]">
                      Registra una creación para exhibirla en la portada de tu galería.
                    </p>
                  </div>
                )}
              </div>
            </section>

            {/* Full-width Statistics Row below hero split */}
            <section
              aria-label="Estadísticas de la colección"
              className="mt-12 grid grid-cols-1 divide-y divide-[#E7E0D7] border-y border-[#E7E0D7] bg-white/60 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
            >
              <div className="px-6 py-5">
                <p className="text-xs font-medium tracking-wide text-[#756A7B] uppercase">
                  Obras registradas
                </p>
                <p className="mt-1.5 font-serif text-4xl font-semibold tabular-nums text-[#241F26]">
                  {artworks.length}
                </p>
              </div>
              <div className="px-6 py-5">
                <p className="text-xs font-medium tracking-wide text-[#756A7B] uppercase">
                  Obras favoritas
                </p>
                <p className="mt-1.5 font-serif text-4xl font-semibold tabular-nums text-[#9D5C6E]">
                  {favoriteArtworks.length}
                </p>
              </div>
              <div className="px-6 py-5">
                <p className="text-xs font-medium tracking-wide text-[#756A7B] uppercase">
                  Categorías activas
                </p>
                <p className="mt-1.5 font-serif text-4xl font-semibold tabular-nums text-[#241F26]">
                  {distinctCategoriesCount}
                </p>
              </div>
            </section>

            {/* Featured Works Grid */}
            <section aria-labelledby="featured-heading" className="mt-14">
              <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium tracking-wider text-[#9D5C6E] uppercase">
                    Selección curada
                  </p>
                  <h2
                    id="featured-heading"
                    className="mt-1 font-serif text-3xl font-semibold text-[#241F26]"
                  >
                    Obras destacadas
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => navigateTo('galeria')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6D597A] transition-colors hover:text-[#4F3E5B] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6D597A]"
                >
                  <span>Ver colección completa</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              {featuredArtworks.length > 0 ? (
                <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                  {featuredArtworks.map((artwork) => (
                    <ArtworkCard
                      key={artwork.id}
                      artwork={artwork}
                      onSelect={(id) => setDetailArtworkId(id)}
                      onToggleFavorite={handleToggleFavorite}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-[#D8CFC3] bg-white p-12 text-center">
                  <h3 className="font-serif text-2xl font-semibold text-[#241F26]">
                    Tu galería está esperando su primera pieza
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-[#625967]">
                    Registra un dibujo, pintura o ilustración para comenzar tu archivo
                    digital.
                  </p>
                  <button
                    type="button"
                    onClick={() => navigateTo('agregar')}
                    className="mt-5 inline-flex min-h-[44px] items-center rounded-lg bg-[#6D597A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#584664]"
                  >
                    Registrar primera obra
                  </button>
                </div>
              )}
            </section>
          </div>
        )}

        {/* SECCIÓN 2: GALERÍA */}
        {activeSection === 'galeria' && (
          <section
            aria-labelledby="gallery-heading"
            className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8"
          >
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium tracking-wider text-[#9D5C6E] uppercase">
                  Archivo completo
                </p>
                <h1
                  id="gallery-heading"
                  className="mt-1 font-serif text-3xl font-semibold text-[#241F26] sm:text-4xl"
                >
                  Galería de obras
                </h1>
              </div>
              <p className="text-sm font-medium tabular-nums text-[#625967]">
                {filteredArtworks.length}{' '}
                {filteredArtworks.length === 1 ? 'obra' : 'obras'}
              </p>
            </div>

            {/* Search and Category Filters */}
            <div className="mb-8 space-y-4 border-y border-[#E7E0D7] py-5">
              <div className="relative">
                <label htmlFor="gallery-search" className="sr-only">
                  Buscar obras por título o nombre del artista
                </label>
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#756A7B]"
                />
                <input
                  id="gallery-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar por título o nombre del artista..."
                  className="w-full rounded-lg border border-[#D9D0C5] bg-white py-2.5 pl-10 pr-10 text-sm text-[#241F26] placeholder:text-[#8A808F] focus:border-[#6D597A] focus:outline-none focus:ring-2 focus:ring-[#6D597A]/20"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Limpiar búsqueda"
                    className="absolute right-2.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#625967] hover:bg-[#F3EEE7] hover:text-[#241F26]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div
                role="group"
                aria-label="Filtrar obras por categoría"
                className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#F1ECE4] p-1"
              >
                <button
                  type="button"
                  onClick={() => setSelectedCategory('todas')}
                  className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    selectedCategory === 'todas'
                      ? 'bg-white text-[#241F26] shadow-xs'
                      : 'text-[#625967] hover:text-[#241F26]'
                  }`}
                >
                  Todas
                </button>
                {CATEGORY_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setSelectedCategory(opt.value)}
                    className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      selectedCategory === opt.value
                        ? 'bg-white text-[#241F26] shadow-xs'
                        : 'text-[#625967] hover:text-[#241F26]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {artworks.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#D8CFC3] bg-white p-12 text-center">
                <h2 className="font-serif text-2xl font-semibold text-[#241F26]">
                  No hay obras registradas todavía
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#625967]">
                  Comienza a construir tu portafolio registrando tu primera pieza.
                </p>
                <button
                  type="button"
                  onClick={() => navigateTo('agregar')}
                  className="mt-5 inline-flex min-h-[44px] items-center rounded-lg bg-[#6D597A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#584664]"
                >
                  Agregar obra
                </button>
              </div>
            ) : filteredArtworks.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#D8CFC3] bg-white p-12 text-center">
                <h2 className="font-serif text-2xl font-semibold text-[#241F26]">
                  No se encontraron coincidencias
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#625967]">
                  Ninguna obra coincide con{' '}
                  {searchQuery ? `«${searchQuery}»` : 'el filtro actual'}
                  {selectedCategory !== 'todas'
                    ? ` en la categoría ${getCategoryLabel(selectedCategory)}`
                    : ''}
                  .
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-5 inline-flex min-h-[44px] items-center rounded-lg border border-[#D8CFC3] bg-white px-5 py-2 text-sm font-medium text-[#241F26] hover:bg-[#F3EEE7]"
                >
                  Limpiar filtros
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {filteredArtworks.map((artwork) => (
                  <ArtworkCard
                    key={artwork.id}
                    artwork={artwork}
                    onSelect={(id) => setDetailArtworkId(id)}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {/* SECCIÓN 3: MIS FAVORITOS */}
        {activeSection === 'favoritos' && (
          <section
            aria-labelledby="favorites-heading"
            className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8"
          >
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#E7E0D7] pb-6">
              <div>
                <p className="text-xs font-medium tracking-wider text-[#9D5C6E] uppercase">
                  Selección personal
                </p>
                <h1
                  id="favorites-heading"
                  className="mt-1 font-serif text-3xl font-semibold text-[#241F26] sm:text-4xl"
                >
                  Mis favoritos
                </h1>
              </div>
              <p className="text-sm font-medium tabular-nums text-[#625967]">
                {favoriteArtworks.length}{' '}
                {favoriteArtworks.length === 1 ? 'favorita' : 'favoritas'}
              </p>
            </div>

            {favoriteArtworks.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#D8CFC3] bg-white p-12 text-center">
                <h2 className="font-serif text-2xl font-semibold text-[#241F26]">
                  Aún no tienes obras favoritas
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#625967]">
                  Explora la galería y marca con el corazón las creaciones que quieras
                  tener siempre a mano.
                </p>
                <button
                  type="button"
                  onClick={() => navigateTo('galeria')}
                  className="mt-5 inline-flex min-h-[44px] items-center rounded-lg bg-[#6D597A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#584664]"
                >
                  Explorar galería
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {favoriteArtworks.map((artwork) => (
                  <ArtworkCard
                    key={artwork.id}
                    artwork={artwork}
                    onSelect={(id) => setDetailArtworkId(id)}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {/* SECCIÓN 4: AGREGAR / EDITAR OBRA */}
        {activeSection === 'agregar' && (
          <ArtworkForm
            editingArtwork={editingArtwork}
            onSubmit={handleFormSubmit}
            onCancelEdit={() => {
              setEditingArtwork(null);
              navigateTo('galeria');
            }}
          />
        )}
      </main>

      <footer className="border-t border-[#E7E0D7] bg-[#F4EFE8]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-xs text-[#625967] sm:px-6 lg:px-8">
          <p>
            <span className="font-serif text-sm font-semibold text-[#241F26]">
              ArtGallery
            </span>{' '}
            — Archivo digital para artistas principiantes, estudiantes e ilustradores.
          </p>
          <p>Colección guardada localmente en este navegador.</p>
        </div>
      </footer>

      <ArtworkDetailModal
        artwork={detailArtwork}
        onClose={() => setDetailArtworkId(null)}
        onToggleFavorite={handleToggleFavorite}
        onEdit={handleStartEdit}
        onRequestDelete={(artwork) => setPendingDeleteArtwork(artwork)}
      />

      <ConfirmDeleteModal
        artwork={pendingDeleteArtwork}
        onCancel={() => setPendingDeleteArtwork(null)}
        onConfirm={handleConfirmDelete}
      />

      <ToastContainer toasts={toasts} />
    </div>
  );
}
