# ArtGallery

**ArtGallery** es una galería digital minimalista creada para artistas principiantes, estudiantes de arte e ilustradores que necesitan un espacio único, ordenado y visualmente cuidado para registrar, organizar y exhibir sus creaciones.

## Problema que resuelve

Con frecuencia, los dibujos, pinturas e ilustraciones de quienes están comenzando quedan dispersos entre distintos dispositivos y carpetas, lo que dificulta consultar su evolución o mostrar un portafolio coherente. **ArtGallery** reúne todas las piezas en una colección digital estructurada por categorías, con búsqueda instantánea y almacenamiento persistente en el navegador.

## Funcionalidades principales

- **Página de inicio**: Presenta la plataforma, muestra estadísticas básicas en tiempo real (total de obras registradas, favoritas y categorías representadas) y exhibe una selección de obras destacadas.
- **Galería de obras**: Visualización protagonizada por la imagen en tarjetas limpias con categoría, año, título y artista.
- **Búsqueda y filtros**: Búsqueda instantánea por título o nombre del artista (insensible a mayúsculas y acentos) combinada con filtros por categoría (*Dibujo, Pintura, Ilustración, Arte digital, Fotografía*).
- **Registro y edición de obras**: Formulario con validación completa para título, artista, categoría, fecha de creación, URL de imagen y descripción, acompañado de una vista previa en vivo.
- **Vista de detalle**: Modal ampliado con toda la información de la obra y acciones para marcar como favorita, editar o eliminar.
- **Eliminación segura**: Modal de confirmación antes de borrar cualquier obra.
- **Mis favoritos**: Sección dedicada para consultar rápidamente las piezas marcadas como favoritas.
- **Imagen alternativa automática**: Validación de URLs y respaldo visual elegante cuando una imagen externa no carga.
- **Persistencia local**: Guardado automático en `localStorage` con 6 obras de ejemplo precargadas.

## Tecnologías utilizadas

- **React 19 + TypeScript**
- **Vite**
- **Tailwind CSS v4**
- **Persistencia en `localStorage`**

## Cómo ejecutar la aplicación

1. Instala las dependencias del proyecto:
   ```bash
   npm install
   ```
2. Inicia el servidor de desarrollo en el puerto 3000:
   ```bash
   npm run dev
   ```
3. Abre `http://localhost:3000` en tu navegador.
4. Para generar la versión de producción:
   ```bash
   npm run build
   ```
