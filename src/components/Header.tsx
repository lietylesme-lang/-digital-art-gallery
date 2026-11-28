import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { AppSection } from '../types/artwork';

interface HeaderProps {
  activeSection: AppSection;
  favoritesCount: number;
  onNavigate: (section: AppSection) => void;
}

export function Header({ activeSection, favoritesCount, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (section: AppSection) => {
    onNavigate(section);
    setMobileOpen(false);
  };

  const navItems: ReadonlyArray<{ key: AppSection; label: string }> = [
    { key: 'inicio', label: 'Inicio' },
    { key: 'galeria', label: 'Galería' },
    {
      key: 'favoritos',
      label: favoritesCount > 0 ? `Mis favoritos (${favoritesCount})` : 'Mis favoritos',
    },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7E0D7] bg-[#FAF8F5]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('inicio')}
          className="shrink-0 whitespace-nowrap font-serif text-2xl font-semibold tracking-tight text-[#241F26] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6D597A]"
        >
          ArtGallery
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Navegación principal">
          {navItems.map((item) => {
            const isActive = activeSection === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleSelect(item.key)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6D597A] ${
                  isActive
                    ? 'text-[#5A4668] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-[#6D597A]'
                    : 'text-[#625967] hover:text-[#241F26]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary CTA + mobile drawer trigger */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => handleSelect('agregar')}
            className={`hidden shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D597A] md:inline-flex ${
              activeSection === 'agregar'
                ? 'bg-[#544260] text-white'
                : 'bg-[#6D597A] text-white hover:bg-[#584664]'
            }`}
          >
            Agregar obra
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E4DDD4] bg-white text-[#241F26] transition-colors hover:bg-[#F3EEE7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D597A] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navegación móvil"
          className="border-t border-[#E7E0D7] bg-[#FAF8F5] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleSelect(item.key)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EFEAF3] text-[#544260]'
                      : 'text-[#524957] hover:bg-[#F1ECE4]'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelect('agregar')}
              className="mt-1 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#6D597A] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#584664]"
            >
              Agregar obra
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
