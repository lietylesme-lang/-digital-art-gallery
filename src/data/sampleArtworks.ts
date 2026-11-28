import { Artwork } from '../types/artwork';

export const SAMPLE_ARTWORKS: Artwork[] = [
  {
    id: 'sample-1',
    title: 'Crepúsculo sobre el valle',
    artist: 'Sofía Mendoza',
    description:
      'Estudio paisajístico en óleo sobre lienzo que explora la transición cromática del atardecer con pinceladas texturizadas en tonos malva, lavanda y ocre cálido.',
    category: 'pintura',
    createdAt: '2026-01-14',
    imageUrl: '/src/assets/images/artwork_oil_twilight_1795897929576.jpg',
    isFavorite: true,
  },
  {
    id: 'sample-2',
    title: 'Estudio de ánfora y pliegues',
    artist: 'Mateo Ríos',
    description:
      'Práctica académica de carboncillo y grafito sobre papel de algodón, centrada en el claroscuro de telas dobladas y el volumen cerámico bajo luz natural de taller.',
    category: 'dibujo',
    createdAt: '2026-02-06',
    imageUrl: '/src/assets/images/artwork_charcoal_study_1795897929138.jpg',
    isFavorite: false,
  },
  {
    id: 'sample-3',
    title: 'Higuera silvestre y ave azul',
    artist: 'Valentina Cruz',
    description:
      'Ilustración botánica y ornitológica en acuarela y tinta fina sobre papel prensado en frío, inspirada en cuadernos de campo naturalistas.',
    category: 'ilustracion',
    createdAt: '2026-02-22',
    imageUrl: '/src/assets/images/artwork_botanical_ink_1795897930260.jpg',
    isFavorite: true,
  },
  {
    id: 'sample-4',
    title: 'Arcos cromáticos en reposo',
    artist: 'Lucas Navarro',
    description:
      'Composición digital minimalista construida mediante planos translúcidos y geometría orgánica en paleta neutra con acentos ciruela, rosa empolvado y arena.',
    category: 'arte-digital',
    createdAt: '2026-03-11',
    imageUrl: '/src/assets/images/artwork_digital_forms_1795897930079.jpg',
    isFavorite: false,
  },
  {
    id: 'sample-5',
    title: 'Sombras del claustro sur',
    artist: 'Elena Salgado',
    description:
      'Fotografía arquitectónica monocromática capturada a media tarde para resaltar el ritmo de las arcadas de piedra y las diagonales proyectadas sobre el patio.',
    category: 'fotografia',
    createdAt: '2026-03-27',
    imageUrl: '/src/assets/images/artwork_arch_photo_1795897931299.jpg',
    isFavorite: false,
  },
  {
    id: 'sample-6',
    title: 'Bodegón con granadas y lavanda',
    artist: 'Clara Villalobos',
    description:
      'Naturaleza muerta realizada con gouache y pastel suave sobre papel artesanal, combinando cerámica esmaltada, flores secas y textiles neutros.',
    category: 'pintura',
    createdAt: '2026-04-08',
    imageUrl: '/src/assets/images/artwork_gouache_stilllife_1795897931350.jpg',
    isFavorite: true,
  },
];
