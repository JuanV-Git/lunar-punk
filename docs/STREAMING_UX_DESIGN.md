# 📺 Diseño UX/UI - Sección de Streaming (Videos Privados de YouTube)

## 1. Flujo de Usuario Completo

### Flujo Principal: Acceso a Streaming

1. **Usuario abre la aplicación**
   - Ve la pantalla principal con navegación inferior
   - Observa tres pestañas: "Eventos", "Noticias", "Streaming"

2. **Usuario selecciona pestaña "Streaming"**
   - La aplicación navega a `/streaming`
   - Se muestra el catálogo de videos disponibles
   - Videos se cargan con thumbnails, títulos y metadatos

3. **Usuario explora el catálogo**
   - Ve lista de videos con thumbnails y badges (LIVE, Privado)
   - Puede usar filtros por categoría (Aftermovies, En Vivo, Tutoriales, etc.)
   - Puede filtrar por estado (En Vivo, Grabados)
   - Puede buscar videos específicos
   - Ve indicador de conexión si está offline

4. **Usuario selecciona un video**
   - Toca una tarjeta de video
   - Si es video público: navega directamente al reproductor
   - Si es video privado: verifica autenticación
     - Si no está autenticado: muestra error con opción de conectar wallet
     - Si está autenticado: verifica token/permisos y carga el video

5. **Usuario reproduce el video**
   - Ve reproductor con controles personalizados
   - Puede pausar/reproducir, ajustar volumen, cambiar velocidad
   - Puede entrar en modo fullscreen
   - Ve información del video, descripción y videos relacionados
   - Si hay error (sin conexión, video no disponible): se muestra mensaje claro

6. **Usuario navega entre videos**
   - Puede volver al catálogo
   - Puede ver videos relacionados
   - Puede compartir el video

## 2. Pantallas Necesarias

### 2.1 Streaming - Lista de Videos (`/streaming`)
- **Propósito**: Mostrar catálogo de videos disponibles
- **Componentes principales**: Header, búsqueda, filtros, grid de videos, indicador de conexión

### 2.2 Streaming - Reproductor (`/streaming/[id]`)
- **Propósito**: Reproducir video con controles completos
- **Componentes principales**: Reproductor embebido, controles personalizados, información del video, videos relacionados

### 2.3 Streaming - Mensaje de Error
- **Propósito**: Mostrar errores de manera clara y accionable
- **Componentes principales**: Icono, título, descripción, botones de acción

## 3. Descripción Detallada de Pantallas

### 3.1 Streaming - Lista de Videos

#### Elementos UI:
- **Header**:
  - Título "📺 Streaming"
  - Subtítulo "Videos exclusivos de eventos y contenido"
  - Indicador de conexión (si está offline)

- **Barra de búsqueda**:
  - Input con ícono de lupa
  - Búsqueda en tiempo real
  - Botón limpiar

- **Filtros**:
  - **Por categoría**: Todas, Aftermovies, En Vivo, Tutoriales, Behind Scenes, Destacados
  - **Por estado**: Todos, En Vivo, Grabados
  - Scroll horizontal para cada grupo

- **Grid de videos**:
  - Tarjetas con thumbnail
  - Badge "EN VIVO" (rojo, animado) si está en vivo
  - Badge "🔒 Privado" si requiere autenticación
  - Duración del video
  - Título y descripción (truncados)
  - Meta información (categoría, vistas, fecha)
  - Overlay de play button al hover

#### Comportamientos:
- **Carga lazy**: Thumbnails se cargan cuando están visibles
- **Filtrado**: Filtros se aplican en tiempo real
- **Búsqueda**: Filtra por título y descripción mientras se escribe
- **Ordenamiento**: Videos en vivo primero, luego por fecha

#### Estados:
- **Cargando**: Spinner con "Cargando videos..."
- **Vacío**: Ícono y mensaje "No se encontraron videos"
- **Error**: Mensaje de error con botón "Reintentar"
- **Offline**: Indicador de conexión y mensaje específico

### 3.2 Streaming - Reproductor

#### Elementos UI:
- **Reproductor embebido**:
  - Iframe de YouTube con parámetros personalizados
  - Aspect ratio 16:9 responsivo
  - Fondo negro mientras carga

- **Controles personalizados** (overlay):
  - **Controles superiores**: Botón play/pause central
  - **Barra de progreso**: Slider con tiempo actual/total
  - **Controles inferiores**:
    - Volumen (botón mute + slider)
    - Configuración (velocidad, calidad)
    - Fullscreen
  - Controles se ocultan automáticamente después de 3 segundos
  - Aparecen al mover el mouse o tocar la pantalla

- **Información del video**:
  - Título grande
  - Badge "EN VIVO" si aplica
  - Meta información (vistas, likes, fecha)
  - Descripción expandible
  - Aviso si es privado

- **Videos relacionados**:
  - Lista horizontal de videos sugeridos
  - Thumbnail, título, vistas
  - Click navega al video

#### Comportamiento del Reproductor:
- **Fullscreen**:
  - Botón para entrar/salir de fullscreen
  - Usa API nativa del navegador
  - Controles adaptados al modo fullscreen

- **Controles**:
  - Play/Pause: Controla reproducción
  - Volumen: Slider de 0 a 100%
  - Progreso: Slider para saltar a cualquier punto
  - Velocidad: 0.5x, 0.75x, 1x, 1.25x, 1.5x, 2x
  - Calidad: Auto, 1080p, 720p, 480p, 360p

- **Manejo de videos privados**:
  - URL incluye token de autenticación
  - Verificación antes de cargar
  - Mensaje claro si no tiene acceso

#### Manejo de Errores:
- **Video no disponible**:
  - Icono: ❌
  - Título: "Video No Encontrado"
  - Descripción: "El video que buscas no está disponible o ha sido eliminado."
  - Acción: Botón "Volver a Videos"

- **Sin conexión**:
  - Icono: 📡
  - Título: "Sin Conexión"
  - Descripción: "No hay conexión a internet. Verifica tu conexión e intenta de nuevo."
  - Acción: Botón "Reintentar"

- **Acceso denegado**:
  - Icono: 🔒
  - Título: "Acceso Restringido"
  - Descripción: "Este video es privado y requiere autenticación. Conecta tu wallet para acceder."
  - Acción: Botón "Conectar Wallet"

- **Error de carga**:
  - Icono: ⚠️
  - Título: "Error al Cargar"
  - Descripción: "Hubo un problema al cargar el video. Por favor intenta de nuevo."
  - Acción: Botón "Reintentar"

## 4. Autenticación para Videos Privados de YouTube

### 4.1 Método de Autenticación

**Sistema implementado: Token en URL**

Para videos privados de YouTube, se utiliza un sistema de tokens:

1. **Almacenamiento de tokens**:
   - Cada video privado tiene un `privateToken` asociado
   - Los tokens se almacenan en la base de datos/contrato
   - Solo usuarios autenticados pueden acceder a los tokens

2. **Verificación de acceso**:
   - Al intentar ver un video privado, se verifica:
     - Si el usuario tiene wallet conectada
     - Si el usuario tiene permisos (NFT de entrada, suscripción, etc.)
   - Si tiene acceso, se obtiene el token del video

3. **Construcción de URL**:
   ```
   https://www.youtube.com/embed/VIDEO_ID?token=PRIVATE_TOKEN&autoplay=0&controls=1
   ```

4. **Alternativa: Enlaces privados de YouTube**:
   - YouTube permite crear enlaces privados únicos
   - Estos enlaces se pueden generar dinámicamente
   - Se incluyen en la URL del embed

### 4.2 Flujo de Autenticación

```
Usuario selecciona video privado
    ↓
¿Tiene wallet conectada?
    ├─ NO → Mostrar error "Acceso Restringido" + Botón "Conectar Wallet"
    └─ SÍ → Verificar permisos
            ├─ ¿Tiene acceso? → Obtener token → Cargar video
            └─ ¿No tiene acceso? → Mostrar error "Acceso Denegado"
```

### 4.3 Integración con Blockchain

- Los permisos pueden estar en un smart contract
- Los NFTs de entrada pueden dar acceso a videos exclusivos
- Los tokens de energía lunar pueden desbloquear contenido premium

## 5. Diseño Visual

### 5.1 Colores
- **Fondo principal**: Gradiente oscuro (`#1a1a2e` → `#16213e`)
- **Tarjetas de video**: `rgba(255, 255, 255, 0.05)` con blur
- **Texto principal**: Blanco (`#ffffff`)
- **Texto secundario**: `rgba(255, 255, 255, 0.7)`
- **Badge LIVE**: Rojo (`#ff0000`) con animación
- **Badge Privado**: Amarillo (`#ffc107`)
- **Controles**: Fondo semitransparente oscuro con blur
- **Botones activos**: Gradiente púrpura (`#667eea` → `#764ba2`)

### 5.2 Tipografía
- **Títulos principales**: 2.5rem, bold
- **Títulos de video**: 1.1rem, semibold
- **Descripción**: 0.9rem, line-height 1.5
- **Meta información**: 0.85rem, opacity 0.6
- **Fuente**: System fonts

### 5.3 Iconos y Badges
- **Streaming**: 📺
- **En Vivo**: 🔴 (con animación de pulso)
- **Privado**: 🔒
- **Play**: ▶
- **Pausa**: ⏸
- **Volumen**: 🔊 / 🔇
- **Fullscreen**: ⛶
- **Configuración**: ⚙️

### 5.4 Efectos Visuales
- **Hover en tarjetas**: Transform translateY(-5px), sombra aumentada
- **Overlay de play**: Aparece al hover con fade in
- **Badge LIVE**: Animación de pulso constante
- **Controles**: Fade in/out automático
- **Transiciones**: 0.3s ease para todas las interacciones

## 6. Wireframes en Texto

### 6.1 Lista de Videos

```
┌─────────────────────────────────────────┐
│  📺 Streaming              ⚠️ Sin conexión│
│  Videos exclusivos de eventos...        │
├─────────────────────────────────────────┤
│  [🔍 Buscar videos...            ✕]     │
├─────────────────────────────────────────┤
│  Categoría                              │
│  [Todas] [Aftermovies] [En Vivo]...    │
│                                         │
│  Estado                                 │
│  [Todos] [En Vivo] [Grabados]          │
├─────────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐          │
│  │ [Thumb]  │  │ [Thumb]   │          │
│  │ 🔴 LIVE   │  │ 🔒 Privado│          │
│  │ 15:30    │  │ 8:45      │          │
│  │          │  │           │          │
│  │ DJ Set   │  │ Tutorial  │          │
│  │ En Vivo  │  │ Energía   │          │
│  │          │  │ Lunar     │          │
│  │ 8.5K     │  │ 3.2K      │          │
│  └──────────┘  └──────────┘          │
│                                         │
└─────────────────────────────────────────┘
  [🎵 Eventos] [📰 Noticias] [📺 Streaming]
```

### 6.2 Reproductor

```
┌─────────────────────────────────────────┐
│  ← Volver              Reproductor     │
├─────────────────────────────────────────┤
│                                         │
│  ┌───────────────────────────────────┐ │
│  │                                     │ │
│  │    [Reproductor de YouTube]        │ │
│  │                                     │ │
│  │    [▶]  [━━━━━━━━━━━━━━━━━━━━]     │ │
│  │    0:15 / 15:30                    │ │
│  │    [🔊] [⚙️] [⛶]                   │ │
│  └───────────────────────────────────┘ │
│                                         │
│  Lunar Rave 2024 - Aftermovie  🔴 LIVE │
│                                         │
│  Vistas: 12.5K  Me gusta: 450          │
│  Fecha: Hace 2 días                     │
│                                         │
│  Resumen épico del evento más grande...│
│  [Mostrar más]                          │
│                                         │
│  Videos Relacionados                    │
│  ┌──────┐ ┌──────┐ ┌──────┐           │
│  │[Img] │ │[Img] │ │[Img] │           │
│  │Tut.. │ │Fest..│ │Back..│           │
│  └──────┘ └──────┘ └──────┘           │
└─────────────────────────────────────────┘
  [🎵 Eventos] [📰 Noticias] [📺 Streaming]
```

### 6.3 Mensaje de Error

```
┌─────────────────────────────────────────┐
│  ← Volver              Video            │
├─────────────────────────────────────────┤
│                                         │
│              🔒                         │
│                                         │
│      Acceso Restringido                 │
│                                         │
│  Este video es privado y requiere       │
│  autenticación. Conecta tu wallet       │
│  para acceder.                          │
│                                         │
│  [    Conectar Wallet    ]             │
│  [    Volver a Videos    ]             │
│                                         │
└─────────────────────────────────────────┘
```

## 7. Optimizaciones de Rendimiento

### 7.1 Buffering y Carga
- **Lazy loading de thumbnails**: Solo cargar imágenes visibles
- **Precarga inteligente**: Precargar siguiente video cuando el usuario está cerca del final
- **Indicador de buffering**: Mostrar spinner cuando el video está cargando
- **Calidad adaptativa**: YouTube maneja automáticamente según conexión

### 7.2 Optimizaciones de Video
- **Iframe optimizado**: Usar parámetros de YouTube para mejor rendimiento
  - `modestbranding=1`: Menos branding
  - `rel=0`: No mostrar videos relacionados al final
  - `playsinline=1`: Reproducir inline en móviles
- **Caché de metadatos**: Guardar información de videos en localStorage
- **Debounce en búsqueda**: Evitar múltiples requests mientras se escribe

### 7.3 Rendimiento General
- **Code splitting**: Cargar componentes de video solo cuando se necesitan
- **Memoización**: Usar React.memo para componentes de lista
- **Virtual scrolling**: Para listas muy largas (futuro)
- **Service Worker**: Para caché offline (futuro)

## 8. Accesibilidad

### 8.1 Subtítulos y Transcripciones
- **YouTube API**: Los videos pueden tener subtítulos automáticos
- **Control de subtítulos**: Botón para activar/desactivar (integración futura)
- **Idiomas**: Soporte para múltiples idiomas de subtítulos
- **Transcripciones**: Mostrar transcripción completa debajo del video (futuro)

### 8.2 Controles por Voz
- **Web Speech API**: Para comandos de voz (futuro)
  - "Reproducir", "Pausar", "Siguiente video", "Aumentar volumen"
- **Navegación por voz**: Navegar entre videos usando comandos
- **Búsqueda por voz**: Buscar videos hablando

### 8.3 Navegación por Teclado
- **Atajos de teclado**:
  - `Espacio`: Play/Pause
  - `Flechas izquierda/derecha`: Retroceder/avanzar 10 segundos
  - `Flechas arriba/abajo`: Aumentar/disminuir volumen
  - `F`: Fullscreen
  - `M`: Mute
  - `Esc`: Salir de fullscreen o cerrar modales

### 8.4 Lectores de Pantalla
- **Etiquetas ARIA**: Todos los controles tienen labels descriptivos
- **Estados**: `aria-pressed` para botones toggle
- **Regiones**: `role="region"` para secciones importantes
- **Descripciones**: Textos alternativos para todos los elementos visuales

### 8.5 Contraste y Visibilidad
- **Contraste WCAG AA**: Todos los textos cumplen con estándares
- **Tamaños de touch**: Mínimo 44x44px para botones
- **Indicadores de focus**: Claramente visibles
- **Modo alto contraste**: Compatible con preferencias del sistema

### 8.6 Responsive y Adaptativo
- **Diseño mobile-first**: Optimizado para móviles
- **Touch gestures**: Swipe para navegar (futuro)
- **Orientación**: Soporta portrait y landscape
- **Tamaños adaptativos**: Textos y controles se ajustan al tamaño de pantalla

---

**Nota**: Esta implementación está lista para uso. Las optimizaciones avanzadas (subtítulos, voz, service workers) están marcadas como "futuro" y pueden implementarse según necesidades.

