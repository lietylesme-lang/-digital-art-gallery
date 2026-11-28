import { FormEvent, useCallback, useEffect, useState } from 'react';
import {
  Artwork,
  ArtworkCategory,
  ArtworkPayload,
  CATEGORY_OPTIONS,
} from '../types/artwork';
import { isValidImageUrl } from '../utils/storage';
import { ArtworkImage } from './ArtworkImage';

interface ArtworkFormProps {
  editingArtwork: Artwork | null;
  onSubmit: (payload: ArtworkPayload) => void;
  onCancelEdit: () => void;
}

type FieldErrors = Partial<Record<keyof ArtworkPayload, string>>;

export function ArtworkForm({
  editingArtwork,
  onSubmit,
  onCancelEdit,
}: ArtworkFormProps) {
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [category, setCategory] = useState<ArtworkCategory | ''>('');
  const [createdAt, setCreatedAt] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [previewStatus, setPreviewStatus] = useState<
    'empty' | 'invalid' | 'loading' | 'loaded' | 'error'
  >('empty');

  useEffect(() => {
    if (editingArtwork) {
      setTitle(editingArtwork.title);
      setArtist(editingArtwork.artist);
      setCategory(editingArtwork.category);
      setCreatedAt(editingArtwork.createdAt);
      setImageUrl(editingArtwork.imageUrl);
      setDescription(editingArtwork.description);
      setErrors({});
    } else {
      setTitle('');
      setArtist('');
      setCategory('');
      setCreatedAt('');
      setImageUrl('');
      setDescription('');
      setErrors({});
    }
  }, [editingArtwork]);

  const handleStatusChange = useCallback(
    (status: 'empty' | 'invalid' | 'loading' | 'loaded' | 'error') => {
      setPreviewStatus(status);
    },
    []
  );

  const clearError = (field: keyof ArtworkPayload) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FieldErrors = {};
    const trimmedTitle = title.trim();
    const trimmedArtist = artist.trim();
    const trimmedUrl = imageUrl.trim();
    const trimmedDesc = description.trim();

    if (trimmedTitle.length < 2) {
      nextErrors.title = 'Ingresa un título de al menos 2 caracteres.';
    }
    if (trimmedArtist.length < 2) {
      nextErrors.artist = 'Ingresa el nombre del artista (mínimo 2 caracteres).';
    }
    if (!category) {
      nextErrors.category = 'Selecciona una categoría artística.';
    }
    if (!createdAt) {
      nextErrors.createdAt = 'Selecciona la fecha de creación.';
    }
    if (!isValidImageUrl(trimmedUrl)) {
      nextErrors.imageUrl =
        'Ingresa una URL válida que comience con http:// o https://.';
    }
    if (trimmedDesc.length < 10) {
      nextErrors.description =
        'Escribe una descripción breve de al menos 10 caracteres.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onSubmit({
      title: trimmedTitle,
      artist: trimmedArtist,
      category: category as ArtworkCategory,
      createdAt,
      imageUrl: trimmedUrl,
      description: trimmedDesc,
    });
  };

  const previewHelperText: Record<typeof previewStatus, string> = {
    empty: 'Introduce la URL de una imagen para previsualizar tu obra aquí.',
    invalid:
      'La dirección ingresada no es una URL válida. Se usará la imagen alternativa.',
    loading: 'Cargando vista previa...',
    loaded: 'Imagen cargada correctamente.',
    error:
      'No se pudo cargar la imagen desde esa URL; se mostrará la imagen alternativa.',
  };

  return (
    <section aria-labelledby="form-section-title" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-2xl">
        <p className="text-xs font-medium tracking-wider text-[#9D5C6E] uppercase">
          Archivo de creación
        </p>
        <h1
          id="form-section-title"
          className="mt-1.5 font-serif text-3xl font-semibold text-[#241F26] sm:text-4xl"
        >
          {editingArtwork ? 'Editar obra' : 'Registrar nueva obra'}
        </h1>
        <p className="mt-2 text-sm text-[#625967]">
          {editingArtwork
            ? `Actualizando los datos de «${editingArtwork.title}».`
            : 'Completa los campos para añadir una pieza a tu galería digital.'}
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-5 rounded-2xl border border-[#E7E0D7] bg-white p-6 sm:p-8 lg:col-span-7"
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="artwork-title"
                className="block text-sm font-medium text-[#241F26]"
              >
                Título de la obra <span className="text-[#9D5C6E]">*</span>
              </label>
              <input
                id="artwork-title"
                type="text"
                maxLength={100}
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  clearError('title');
                }}
                placeholder="Ej. Amanecer en el estudio"
                aria-invalid={Boolean(errors.title)}
                className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#241F26] transition-colors focus:outline-none focus:ring-2 focus:ring-[#6D597A]/25 ${
                  errors.title
                    ? 'border-[#A43843] bg-[#FDF4F4]'
                    : 'border-[#D9D0C5] bg-[#FAF8F5] focus:border-[#6D597A] focus:bg-white'
                }`}
              />
              {errors.title && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-[#A43843]">
                  {errors.title}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="artwork-artist"
                className="block text-sm font-medium text-[#241F26]"
              >
                Nombre del artista <span className="text-[#9D5C6E]">*</span>
              </label>
              <input
                id="artwork-artist"
                type="text"
                maxLength={80}
                value={artist}
                onChange={(e) => {
                  setArtist(e.target.value);
                  clearError('artist');
                }}
                placeholder="Ej. Sofía Mendoza"
                aria-invalid={Boolean(errors.artist)}
                className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#241F26] transition-colors focus:outline-none focus:ring-2 focus:ring-[#6D597A]/25 ${
                  errors.artist
                    ? 'border-[#A43843] bg-[#FDF4F4]'
                    : 'border-[#D9D0C5] bg-[#FAF8F5] focus:border-[#6D597A] focus:bg-white'
                }`}
              />
              {errors.artist && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-[#A43843]">
                  {errors.artist}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="artwork-category"
                className="block text-sm font-medium text-[#241F26]"
              >
                Categoría artística <span className="text-[#9D5C6E]">*</span>
              </label>
              <select
                id="artwork-category"
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value as ArtworkCategory | '');
                  clearError('category');
                }}
                aria-invalid={Boolean(errors.category)}
                className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#241F26] transition-colors focus:outline-none focus:ring-2 focus:ring-[#6D597A]/25 ${
                  errors.category
                    ? 'border-[#A43843] bg-[#FDF4F4]'
                    : 'border-[#D9D0C5] bg-[#FAF8F5] focus:border-[#6D597A] focus:bg-white'
                }`}
              >
                <option value="">Selecciona una categoría</option>
                {CATEGORY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-[#A43843]">
                  {errors.category}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="artwork-date"
                className="block text-sm font-medium text-[#241F26]"
              >
                Fecha de creación <span className="text-[#9D5C6E]">*</span>
              </label>
              <input
                id="artwork-date"
                type="date"
                value={createdAt}
                onChange={(e) => {
                  setCreatedAt(e.target.value);
                  clearError('createdAt');
                }}
                aria-invalid={Boolean(errors.createdAt)}
                className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#241F26] transition-colors focus:outline-none focus:ring-2 focus:ring-[#6D597A]/25 ${
                  errors.createdAt
                    ? 'border-[#A43843] bg-[#FDF4F4]'
                    : 'border-[#D9D0C5] bg-[#FAF8F5] focus:border-[#6D597A] focus:bg-white'
                }`}
              />
              {errors.createdAt && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-[#A43843]">
                  {errors.createdAt}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="artwork-image-url"
              className="block text-sm font-medium text-[#241F26]"
            >
              URL de la imagen <span className="text-[#9D597A]">*</span>
            </label>
            <input
              id="artwork-image-url"
              type="url"
              value={imageUrl}
              onChange={(e) => {
                setImageUrl(e.target.value);
                clearError('imageUrl');
              }}
              placeholder="https://ejemplo.com/mi-obra.jpg"
              aria-invalid={Boolean(errors.imageUrl)}
              className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#241F26] transition-colors focus:outline-none focus:ring-2 focus:ring-[#6D597A]/25 ${
                errors.imageUrl
                  ? 'border-[#A43843] bg-[#FDF4F4]'
                  : 'border-[#D9D0C5] bg-[#FAF8F5] focus:border-[#6D597A] focus:bg-white'
              }`}
            />
            <p className="mt-1.5 text-xs text-[#756A7B]">
              Acepta enlaces web válidos (http:// o https://). Si la imagen falla al cargar, se mostrará una vista alternativa.
            </p>
            {errors.imageUrl && (
              <p role="alert" className="mt-1 text-xs font-medium text-[#A43843]">
                {errors.imageUrl}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="artwork-description"
              className="block text-sm font-medium text-[#241F26]"
            >
              Descripción <span className="text-[#9D5C6E]">*</span>
            </label>
            <textarea
              id="artwork-description"
              rows={4}
              maxLength={600}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                clearError('description');
              }}
              placeholder="Describe la técnica empleada, materiales o inspiración detrás de la pieza..."
              aria-invalid={Boolean(errors.description)}
              className={`mt-1.5 w-full resize-y rounded-lg border px-3.5 py-2.5 text-sm text-[#241F26] transition-colors focus:outline-none focus:ring-2 focus:ring-[#6D597A]/25 ${
                errors.description
                  ? 'border-[#A43843] bg-[#FDF4F4]'
                  : 'border-[#D9D0C5] bg-[#FAF8F5] focus:border-[#6D597A] focus:bg-white'
              }`}
            />
            {errors.description && (
              <p role="alert" className="mt-1 text-xs font-medium text-[#A43843]">
                {errors.description}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="submit"
              className="min-h-[44px] rounded-lg bg-[#6D597A] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#584664] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D597A]"
            >
              {editingArtwork ? 'Guardar cambios' : 'Registrar obra'}
            </button>

            {editingArtwork && (
              <button
                type="button"
                onClick={onCancelEdit}
                className="min-h-[44px] rounded-lg border border-[#DBD2C7] bg-white px-5 py-2.5 text-sm font-medium text-[#241F26] transition-colors hover:bg-[#F3EEE7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D597A]"
              >
                Cancelar edición
              </button>
            )}
          </div>
        </form>

        {/* Live preview panel */}
        <aside className="rounded-2xl border border-[#E7E0D7] bg-white p-6 lg:sticky lg:top-24 lg:col-span-5">
          <p className="text-xs font-medium tracking-wider text-[#9D5C6E] uppercase">
            Vista previa
          </p>
          <div className="mt-3 aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#E7E0D7] bg-[#F3EEE7]">
            <ArtworkImage
              src={imageUrl}
              alt={title.trim() || 'Vista previa de la obra'}
              title={title.trim() || 'Vista previa'}
              loading="eager"
              onStatusChange={handleStatusChange}
              className="h-full w-full object-cover"
            />
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[#625967]">
            {previewHelperText[previewStatus]}
          </p>
        </aside>
      </div>
    </section>
  );
}
