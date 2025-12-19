# 🎟️ Diseño UX/UI - Sección de Mis Tickets y Audio Post-Evento

## 1. Flujo Completo de la Sección "Mis Tickets"

### Flujo Principal: Acceso y Navegación

1. **Usuario accede a "Mis Tickets"**
   - Desde la pestaña de navegación inferior "🎟️ Mis Tickets"
   - O desde el perfil (implementación futura)
   - Requiere wallet conectada

2. **Usuario ve lista de tickets**
   - Si no tiene wallet: mensaje para conectar
   - Si tiene wallet pero no tickets: estado vacío con CTA
   - Si tiene tickets: lista organizada por tabs

3. **Usuario navega entre tabs**
   - **Todos**: Muestra todos los tickets separados por secciones
   - **Próximos**: Solo eventos futuros
   - **Pasados**: Solo eventos que ya ocurrieron

4. **Usuario selecciona un ticket**
   - Toca una tarjeta de ticket
   - Navega a detalle del ticket
   - Ve información completa del evento y ticket

5. **Usuario interactúa con ticket**
   - **Si es evento próximo**: Ve QR code para entrada
   - **Si es evento pasado**: Ve opción de "Escuchar Audio de Ambiencia"
   - Puede compartir o imprimir el ticket

6. **Usuario reproduce audio (eventos pasados)**
   - Toca "Escuchar Audio de Ambiencia"
   - Se abre reproductor modal
   - Puede reproducir, pausar, ajustar volumen
   - Puede descargar para escuchar offline

## 2. Pantallas Necesarias

### 2.1 Mis Tickets - Lista General (`/mis-tickets`)
- **Propósito**: Mostrar todos los tickets del usuario organizados
- **Componentes principales**: Header, tabs, secciones de próximos/pasados, grid de tickets

### 2.2 Mis Tickets - Detalle de Ticket (`/mis-tickets/[id]`)
- **Propósito**: Mostrar información completa del ticket y opciones
- **Componentes principales**: Imagen del evento, información, QR code, audio (si aplica), acciones

### 2.3 Mis Tickets - Reproductor de Audio de Ambiencia (Modal)
- **Propósito**: Reproducir audio de eventos pasados
- **Componentes principales**: Reproductor con controles, ilustración nostálgica, opción de descarga

## 3. Descripción Detallada de Pantallas

### 3.1 Mis Tickets - Lista General

#### Elementos UI:
- **Header**:
  - Título "🎫 Mis Tickets"
  - Subtítulo "Tus entradas y experiencias"

- **Tabs**:
  - **Todos** (X): Muestra todos los tickets
  - **Próximos** (X): Solo eventos futuros
  - **Pasados** (X): Solo eventos pasados
  - Contador de tickets en cada tab

- **Secciones** (solo en tab "Todos"):
  - **"📅 Próximos Eventos (X)"**: Header de sección
  - **"🌙 Eventos Pasados (X)"**: Header de sección
  - Separación visual clara entre secciones

- **Grid de tickets**:
  - Tarjetas con:
    - Imagen del evento (con filtro si es pasado)
    - Badge "🌙 Pasado" o "⏰ Próximamente" (si es en 7 días)
    - Título del evento
    - Estado (✅ Activo / ✓ Usado)
    - Meta información (fecha, ubicación, tipo de ticket)
    - Indicador "🎵 Audio disponible" (si es pasado y tiene audio)
    - Countdown "En X días" o "¡Hoy!" (si es próximo)

#### Interacciones:
- **Click en tab**: Filtra tickets inmediatamente
- **Click en tarjeta**: Navega a detalle
- **Hover**: Elevación y borde destacado

#### Estados:
- **Sin wallet**: Mensaje para conectar
- **Sin tickets**: Estado vacío con CTA a comprar
- **Cargando**: Spinner con mensaje
- **Con tickets**: Grid organizado

### 3.2 Mis Tickets - Detalle de Ticket

#### Elementos UI:
- **Imagen del evento**:
  - Imagen grande (400px altura)
  - Overlay con badge "🌙 Evento Pasado" (si aplica)
  - Filtro nostálgico si es pasado

- **Información del evento**:
  - Título grande
  - Fecha y hora formateada
  - Ubicación y dirección

- **Información del ticket**:
  - Tipo de ticket
  - Código del ticket
  - Token ID (NFT)
  - Estado (Activo/Usado)
  - Fecha de compra
  - Precio pagado

- **QR Code** (solo si está activo):
  - Código QR generado dinámicamente
  - Código alfanumérico debajo
  - Descripción: "Muestra este código al ingresar"

- **Audio de Ambiencia** (solo eventos pasados con audio):
  - Sección destacada con fondo cálido
  - Icono 🎵 grande
  - Título "Audio de Ambiencia"
  - Descripción nostálgica
  - Botón grande "🎧 Escuchar Audio de Ambiencia"

- **Acciones**:
  - Botón "📤 Compartir Ticket"
  - Botón "🖨️ Imprimir" (solo si está activo)

#### Lógica de Verificación:
```javascript
// Verificar si evento pasó
const isPastEvent = new Date(ticket.eventDate) <= new Date();

// Verificar si tiene audio disponible
const hasAudio = ticket.hasAudio && isPastEvent;

// Verificar si ticket está activo
const isActive = ticket.status === 'active' && !isPastEvent;
```

#### Condiciones Especiales:
- **Evento próximo + Ticket activo**: Muestra QR code
- **Evento pasado + Tiene audio**: Muestra botón de audio
- **Evento pasado + Sin audio**: Solo información (sin botón)
- **Ticket usado**: Estado "✓ Usado", sin QR

### 3.3 Reproductor de Audio de Ambiencia

#### Elementos UI:
- **Header del modal**:
  - Icono 🎵 grande
  - Título del audio
  - Nombre del evento
  - Botón cerrar

- **Ilustración nostálgica**:
  - Icono grande 🌙 con animación flotante
  - Texto: "Revive los momentos especiales de este evento"
  - Fondo cálido y suave

- **Reproductor**:
  - **Barra de progreso**: Slider para saltar a cualquier punto
  - **Tiempo**: "0:00 / 3:45" (actual / total)
  - **Controles**:
    - Botón play/pause grande y destacado
    - Control de volumen (botón mute + slider)
    - Botón de descarga con estado

#### Comportamiento:
- **Reproducción**: Play/pause controla audio HTML5
- **Progreso**: Se actualiza en tiempo real
- **Volumen**: Slider de 0 a 100%
- **Descarga**: Descarga archivo MP3 para uso offline
- **Cerrar**: Click fuera o botón X

#### Estados de Descarga:
- **Normal**: "⬇️ Descargar"
- **Descargando**: "⏳ Descargando..."
- **Descargado**: "✓ Descargado" (temporal, 3 segundos)

## 4. Lógica de Verificación

### 4.1 Verificación de Fecha
```javascript
// Comparar fecha del evento con fecha actual
const eventDate = new Date(ticket.eventDate);
const now = new Date();
const isPastEvent = eventDate <= now;

// Calcular días hasta evento
const daysUntil = Math.floor((eventDate - now) / (1000 * 60 * 60 * 24));
```

### 4.2 Verificación de Posesión
```javascript
// Verificar que el usuario tiene el NFT
const hasTicket = await eventNFT.balanceOf(account, tokenId) > 0;

// Verificar que el token ID existe
const tokenExists = await eventNFT.ownerOf(tokenId) === account;
```

### 4.3 Verificación de Audio Disponible
```javascript
// Condiciones para mostrar audio:
// 1. Evento ya pasó
// 2. Usuario tiene ticket
// 3. Evento tiene audio configurado
const canPlayAudio = isPastEvent && hasTicket && ticket.hasAudio;
```

## 5. Diseño Emocional y Nostálgico

### 5.1 Colores para Post-Evento
- **Fondo cálido**: Gradiente dorado/naranja (`#ffc107` → `#ff9800`)
- **Overlay suave**: Filtro sepia/amarillo en imágenes pasadas
- **Acentos cálidos**: Amarillo dorado para elementos destacados
- **Contraste suave**: Menos contraste para sensación nostálgica

### 5.2 Ilustraciones
- **Icono principal**: 🌙 (luna) con animación flotante
- **Estilo**: Suave, cálido, nostálgico
- **Animaciones**: Float suave, fade in/out
- **Tipografía**: Cursiva opcional para textos nostálgicos

### 5.3 Elementos Visuales
- **Filtros en imágenes**: Grayscale parcial (30%) para eventos pasados
- **Badges cálidos**: Amarillo dorado para eventos pasados
- **Gradientes suaves**: Transiciones suaves entre colores
- **Sombras suaves**: Menos definidas para sensación nostálgica

### 5.4 Mensajes Emocionales
- "Revive los momentos especiales"
- "🌙 Evento Pasado"
- "Escucha la energía de esa noche"
- Tono cálido y personal

## 6. Wireframes en Texto

### 6.1 Mis Tickets - Lista General

```
┌─────────────────────────────────────────┐
│  🎫 Mis Tickets                         │
│  Tus entradas y experiencias            │
├─────────────────────────────────────────┤
│  [Todos (4)] [Próximos (2)] [Pasados(2)]│
├─────────────────────────────────────────┤
│  📅 Próximos Eventos (2)                │
│  ┌──────────┐  ┌──────────┐           │
│  │ [Image]  │  │ [Image]  │           │
│  │          │  │ ⏰ Próx. │           │
│  │ Lunar    │  │ House    │           │
│  │ Rave     │  │ Festival │           │
│  │          │  │          │           │
│  │ ✅ Activo│  │ ✅ Activo│           │
│  │ 📅 Fecha │  │ 📅 Fecha │           │
│  │ 📍 Lugar │  │ 📍 Lugar │           │
│  │ 🎫 VIP   │  │ 🎫 Early │           │
│  │          │  │          │           │
│  │ En 7 días│  │ En 21 días│          │
│  └──────────┘  └──────────┘           │
│                                         │
│  🌙 Eventos Pasados (2)                │
│  ┌──────────┐  ┌──────────┐           │
│  │ [Image]  │  │ [Image]  │           │
│  │ 🌙 Pasado│  │ 🌙 Pasado│           │
│  │ Techno   │  │ Trance   │           │
│  │ Night    │  │ Experien.│           │
│  │          │  │          │           │
│  │ ✓ Usado  │  │ ✓ Usado  │           │
│  │ 📅 Fecha │  │ 📅 Fecha │           │
│  │ 📍 Lugar │  │ 📍 Lugar │           │
│  │ 🎫 General│ │ 🎫 General│           │
│  │          │  │          │           │
│  │ 🎵 Audio │  │ 🎵 Audio │           │
│  └──────────┘  └──────────┘           │
└─────────────────────────────────────────┘
  [🎵] [📰] [📺] [🎫] [🎟️]
```

### 6.2 Detalle de Ticket - Evento Pasado

```
┌─────────────────────────────────────────┐
│  ← Volver    Detalle del Ticket         │
├─────────────────────────────────────────┤
│  ┌───────────────────────────────────┐ │
│  │        [Imagen del Evento]         │ │
│  │  🌙 Evento Pasado                  │ │
│  └───────────────────────────────────┘ │
│                                         │
│  Techno Night - Underground            │
│                                         │
│  📅 Fecha: Sábado 15 de febrero...     │
│  📍 Ubicación: Córdoba, Argentina      │
│                                         │
│  Información del Ticket                 │
│  Tipo: General                          │
│  Código: LP-2024-12346-GEN             │
│  Token ID: #12346                       │
│  Estado: ✓ Usado                        │
│  Comprado: 20 de enero...               │
│  Precio: 75 LUNAR                       │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │         🎵                         │ │
│  │    Audio de Ambiencia              │ │
│  │    Revive los momentos especiales  │ │
│  │                                     │ │
│  │  [🎧 Escuchar Audio de Ambiencia] │ │
│  └───────────────────────────────────┘ │
│                                         │
│  [📤 Compartir Ticket]                  │
└─────────────────────────────────────────┘
```

### 6.3 Reproductor de Audio

```
┌─────────────────────────────────────────┐
│  🎵 Techno Night - Ambient Audio    ×   │
│     Techno Night - Underground          │
├─────────────────────────────────────────┤
│                                         │
│           ┌─────────────┐              │
│           │             │              │
│           │      🌙      │              │
│           │             │              │
│           └─────────────┘              │
│                                         │
│    Revive los momentos especiales       │
│    de este evento                       │
│                                         │
│  [━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━]    │
│  0:45 / 3:30                            │
│                                         │
│  [▶]  [🔊] [━━━━]  [⬇️ Descargar]      │
│                                         │
└─────────────────────────────────────────┘
```

## 7. Mejoras de Engagement

### 7.1 Recordatorios
- **Notificaciones push**: Recordar eventos próximos (24h antes)
- **Countdown visual**: "En X días" en tarjetas
- **Badge de urgencia**: "⏰ Próximamente" si es en 7 días
- **Recordatorio de audio**: "¿Quieres revivir este evento?" para eventos pasados

### 7.2 Compartir Experiencia
- **Compartir ticket**: Botón para compartir en redes sociales
- **Compartir audio**: Opción de compartir audio de ambiencia
- **Preview atractivo**: Imagen y texto al compartir
- **Enlace único**: URL que lleva directamente al ticket

### 7.3 Elementos Nostálgicos
- **Memorias visuales**: Filtros cálidos en imágenes pasadas
- **Audio como souvenir**: Descarga para guardar recuerdos
- **Timeline**: Ver historial de eventos (futuro)
- **Estadísticas**: "Has asistido a X eventos" (futuro)

### 7.4 Gamificación
- **Badges**: Por asistir a eventos
- **Colección**: Ver todos los NFTs de tickets
- **Logros**: "Primer evento", "Fanático", etc. (futuro)

## 8. Accesibilidad

### 8.1 Controles de Audio Claros
- **Etiquetas ARIA**: Todos los controles tienen labels descriptivos
- **Estados visibles**: Play/pause claramente diferenciados
- **Feedback táctil**: Vibración al tocar controles (móvil)
- **Tamaños adecuados**: Mínimo 44x44px para botones
- **Contraste**: Todos los controles cumplen WCAG AA

### 8.2 Navegación por Teclado
- **Tab order**: Lógico y predecible
- **Atajos**:
  - `Espacio`: Play/pause en reproductor
  - `Flechas`: Ajustar volumen
  - `Esc`: Cerrar modales
- **Focus visible**: Indicadores claros

### 8.3 Lectores de Pantalla
- **Descripciones**: Textos alternativos para imágenes
- **Estados**: "Reproduciendo", "Pausado", "Descargando"
- **Roles**: `button`, `slider`, `region`
- **Labels**: Todos los elementos interactivos

### 8.4 Responsive
- **Mobile-first**: Optimizado para móviles
- **Touch targets**: Adecuados para interacción táctil
- **Layout adaptable**: Grid se convierte en lista en móvil
- **Modales**: Ocupan pantalla completa en móvil

---

**Nota**: Esta implementación está completa y lista para uso. La integración con el contrato NFT permite verificar la posesión real de tickets en la blockchain.

