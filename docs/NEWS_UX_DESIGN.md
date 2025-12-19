# 📰 Diseño UX/UI - Sección de Noticias con Alertas

## 1. Flujo de Usuario Completo

### Flujo Principal: Acceso a Noticias

1. **Usuario abre la aplicación**
   - Ve la pantalla principal (Eventos)
   - Observa la barra de navegación inferior con dos pestañas: "Eventos" y "Noticias"

2. **Usuario selecciona pestaña "Noticias"**
   - La aplicación navega a `/noticias`
   - Se muestra el feed principal de noticias
   - Si es la primera vez, se cargan las noticias

3. **Usuario explora el feed**
   - Ve lista de noticias ordenadas por fecha (más recientes primero)
   - Puede hacer scroll infinito o pull-to-refresh
   - Puede usar filtros por categoría
   - Puede buscar noticias específicas

4. **Usuario selecciona una noticia**
   - Toca una tarjeta de noticia
   - Navega a la página de detalle (`/noticias/[id]`)
   - Lee el contenido completo
   - Puede compartir o guardar la noticia

5. **Usuario configura notificaciones**
   - Toca el ícono de campana en el header
   - Se abre modal de configuración
   - Activa/desactiva tipos de notificaciones
   - Guarda preferencias

## 2. Pantallas Necesarias

### 2.1 Noticias - Feed Principal (`/noticias`)
- **Propósito**: Mostrar lista de todas las noticias disponibles
- **Componentes principales**: Header, búsqueda, filtros, lista de noticias, navegación

### 2.2 Noticias - Detalle de Noticia (`/noticias/[id]`)
- **Propósito**: Mostrar contenido completo de una noticia
- **Componentes principales**: Header con botón volver, artículo completo, acciones

### 2.3 Noticias - Configuración de Notificaciones (Modal)
- **Propósito**: Permitir al usuario configurar preferencias de notificaciones
- **Componentes principales**: Toggles, ejemplos de notificaciones, botón guardar

## 3. Descripción Detallada de Pantallas

### 3.1 Noticias - Feed Principal

#### Elementos Principales:
- **Header fijo superior**:
  - Título "📰 Noticias"
  - Subtítulo "Mantente al día con Lunar Punk"
  - Botón de configuración de notificaciones (🔔)

- **Barra de búsqueda**:
  - Input de búsqueda con ícono de lupa
  - Botón de limpiar (aparece cuando hay texto)
  - Placeholder: "Buscar noticias..."

- **Filtros por categoría**:
  - Scroll horizontal
  - Botones: Todas, Eventos, Actualizaciones, NFTs, Tutoriales
  - Botón activo destacado con gradiente

- **Lista de noticias**:
  - Tarjetas de noticia con imagen, título, resumen, fecha
  - Badge de "Destacada" si aplica
  - Badge de categoría
  - Indicador de tiempo relativo ("Hace 2 horas")

#### Comportamientos:
- **Pull-to-refresh**: 
  - Al tirar hacia abajo desde el top, se muestra indicador
  - Al soltar, se recargan las noticias
  - Animación suave de transición

- **Búsqueda**:
  - Búsqueda en tiempo real mientras el usuario escribe
  - Filtra por título, resumen y contenido
  - Muestra estado vacío si no hay resultados

- **Filtros**:
  - Al seleccionar categoría, se filtran las noticias inmediatamente
  - La categoría seleccionada se mantiene destacada
  - Scroll horizontal para ver todas las opciones

- **Scroll infinito** (futuro):
  - Carga más noticias al llegar al final
  - Indicador de carga

#### Estados:
- **Cargando**: Spinner centrado con texto "Cargando noticias..."
- **Vacío**: Ícono y mensaje "No se encontraron noticias"
- **Error**: Ícono de advertencia, mensaje de error, botón "Reintentar"
- **Refrescando**: Indicador flotante en la parte superior

### 3.2 Noticias - Detalle de Noticia

#### Elementos Principales:
- **Header sticky**:
  - Botón "← Volver" a la izquierda
  - Título "Noticia" centrado

- **Contenido del artículo**:
  - Badge "Destacada" (si aplica)
  - Badge de categoría
  - Título grande y destacado
  - Meta información (autor, fecha)
  - Imagen principal (si existe)
  - Resumen destacado en caja especial
  - Contenido completo con párrafos
  - Botones de acción (Compartir, Guardar)

#### Comportamientos:
- **Navegación**: Botón volver regresa a la lista
- **Scroll**: Contenido scrolleable, header se mantiene fijo
- **Compartir**: Abre opciones de compartir nativas
- **Guardar**: Guarda noticia en favoritos (localStorage)

#### Estados:
- **Cargando**: Spinner con "Cargando noticia..."
- **Error**: Mensaje de error con botón volver
- **No encontrada**: Mensaje específico con enlace de regreso

### 3.3 Configuración de Notificaciones

#### Elementos Principales:
- **Header del modal**:
  - Título "🔔 Configuración de Notificaciones"
  - Botón cerrar (×)

- **Sección de activación**:
  - Botón "Activar" para solicitar permisos
  - Badge "✓ Activado" cuando está activo

- **Preferencias individuales**:
  - Toggle switches para cada tipo:
    - Nuevos eventos
    - Recordatorios de eventos
    - Recordatorio de energía
    - Actualizaciones de la plataforma
    - Actualizaciones de NFTs

- **Ejemplos de notificaciones**:
  - Tarjetas mostrando ejemplos de cada tipo
  - Incluye trigger (cuándo se activa)

- **Botón guardar**:
  - Guarda todas las preferencias
  - Cierra el modal

#### Comportamientos:
- **Solicitud de permisos**: Al activar, solicita permisos del navegador
- **Toggles**: Se activan/desactivan individualmente
- **Persistencia**: Guarda en localStorage
- **Validación**: Los toggles se deshabilitan si no hay permisos

## 4. Funcionalidad de Alertas

### 4.1 Configuración de Preferencias

Las preferencias se guardan en `localStorage` con la siguiente estructura:
```json
{
  "pushEnabled": true,
  "newEvents": true,
  "eventReminders": true,
  "energyReminders": true,
  "updates": true,
  "nftUpdates": false
}
```

### 4.2 Ejemplos de Notificaciones Push

#### Tipo: Nuevo Evento
- **Trigger**: Cuando se crea un nuevo evento en la plataforma
- **Contenido**: 
  - Título: "🎵 Nuevo Evento Disponible"
  - Cuerpo: "[Nombre del evento] ya está disponible. Compra tu entrada con energía lunar."
- **Acción**: Al tocar, navega al evento

#### Tipo: Recordatorio de Evento
- **Trigger**: 24 horas antes de un evento al que el usuario tiene entrada
- **Contenido**:
  - Título: "⏰ Recordatorio de Evento"
  - Cuerpo: "[Nombre del evento] es mañana. ¡No olvides confirmar tu asistencia!"
- **Acción**: Al tocar, navega al evento

#### Tipo: Energía Lunar Disponible
- **Trigger**: Cada 24 horas desde la última reclamación
- **Contenido**:
  - Título: "🌙 Energía Lunar Disponible"
  - Cuerpo: "Ya puedes reclamar tu energía lunar diaria. ¡100 LUNAR te esperan!"
- **Acción**: Al tocar, navega a la página principal

#### Tipo: Entrada Comprada
- **Trigger**: Inmediatamente después de comprar una entrada
- **Contenido**:
  - Título: "✅ Entrada Comprada"
  - Cuerpo: "Has comprado una entrada para [evento]. Tu NFT está listo."
- **Acción**: Al tocar, muestra el NFT

#### Tipo: Recompensa Recibida
- **Trigger**: Después de confirmar asistencia a un evento
- **Contenido**:
  - Título: "🎉 Recompensa Recibida"
  - Cuerpo: "Has recibido 500 LUNAR por confirmar tu asistencia."
- **Acción**: Al tocar, muestra el balance actualizado

## 5. Diseño Visual

### 5.1 Colores
- **Fondo principal**: Gradiente púrpura (`#667eea` → `#764ba2`)
- **Tarjetas**: `rgba(255, 255, 255, 0.15)` con blur
- **Texto principal**: Blanco (`#ffffff`)
- **Texto secundario**: `rgba(255, 255, 255, 0.8)`
- **Acentos**: Dorado (`#ffd700`) para elementos destacados
- **Botones activos**: Gradiente púrpura
- **Badges destacados**: Gradiente rosa (`#f093fb` → `#f5576c`)

### 5.2 Tipografía
- **Títulos principales**: 2.5rem, bold, sombra de texto
- **Títulos de tarjetas**: 1.5rem, bold
- **Texto de contenido**: 1rem, line-height 1.6-1.8
- **Texto secundario**: 0.9rem, opacity 0.8
- **Fuente**: System fonts (San Francisco, Segoe UI, Roboto)

### 5.3 Iconos
- **Noticias**: 📰
- **Configuración**: 🔔
- **Búsqueda**: 🔍
- **Categorías**: 🎵 Eventos, 🔄 Actualizaciones, 🖼️ NFTs, 📚 Tutoriales
- **Destacada**: ⭐
- **Compartir**: 📤
- **Guardar**: ❤️

### 5.4 Efectos Visuales
- **Glassmorphism**: Fondo blur en tarjetas y modales
- **Sombras suaves**: `box-shadow` para profundidad
- **Transiciones**: 0.3s ease para interacciones
- **Hover effects**: Transform translateY y cambio de opacidad
- **Gradientes**: Para botones activos y elementos destacados

## 6. Wireframes en Texto

### 6.1 Feed Principal de Noticias

```
┌─────────────────────────────────────────┐
│  📰 Noticias              🔔            │
│  Mantente al día con Lunar Punk         │
├─────────────────────────────────────────┤
│  [🔍 Buscar noticias...          ✕]     │
├─────────────────────────────────────────┤
│  [Todas] [Eventos] [Actualizaciones]    │
│  [NFTs] [Tutoriales]                    │
├─────────────────────────────────────────┤
│  ┌───────────────────────────────────┐ │
│  │ ⭐ Destacada                       │ │
│  │ [Imagen]        🎵 Eventos         │ │
│  │                                   │ │
│  │ Nuevo Evento: Lunar Rave 2024     │ │
│  │ El evento más esperado del año... │ │
│  │                                   │ │
│  │ Hace 2 horas    Leer más →        │ │
│  └───────────────────────────────────┘ │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │ [Imagen]    🔄 Actualizaciones     │ │
│  │                                   │ │
│  │ Sistema de Recompensas Actualizado│ │
│  │ Ahora puedes ganar más energía...  │ │
│  │                                   │ │
│  │ Hace 5 horas    Leer más →        │ │
│  └───────────────────────────────────┘ │
│                                         │
└─────────────────────────────────────────┘
         [🎵 Eventos] [📰 Noticias]
```

### 6.2 Detalle de Noticia

```
┌─────────────────────────────────────────┐
│  ← Volver              Noticia           │
├─────────────────────────────────────────┤
│  ⭐ Destacada  🎵 Eventos               │
│                                         │
│  Nuevo Evento: Lunar Rave 2024         │
│                                         │
│  Por Lunar Punk Team                    │
│  Hace 2 horas                           │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │                                     │ │
│  │        [Imagen del Evento]         │ │
│  │                                     │ │
│  └───────────────────────────────────┘ │
│                                         │
│  El evento más esperado del año ya      │
│  está disponible. Compra tus entradas   │
│  con energía lunar.                     │
│                                         │
│  Lunar Rave 2024 promete ser una       │
│  experiencia única con los mejores      │
│  DJs del mundo...                       │
│                                         │
│  [📤 Compartir] [❤️ Guardar]           │
└─────────────────────────────────────────┘
         [🎵 Eventos] [📰 Noticias]
```

### 6.3 Configuración de Notificaciones

```
┌─────────────────────────────────────────┐
│  🔔 Configuración de Notificaciones  ×  │
├─────────────────────────────────────────┤
│                                         │
│  Notificaciones Push                    │
│  ┌───────────────────────────────────┐ │
│  │ Activar notificaciones            │ │
│  │ Recibe notificaciones en tu       │ │
│  │ dispositivo              [Activar]│ │
│  └───────────────────────────────────┘ │
│                                         │
│  Preferencias de Notificaciones         │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │ Nuevos eventos              [●──]  │ │
│  │ Notificarme cuando se creen...     │ │
│  └───────────────────────────────────┘ │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │ Recordatorios de eventos    [●──]  │ │
│  │ Recordarme antes de eventos...    │ │
│  └───────────────────────────────────┘ │
│                                         │
│  Ejemplos de Notificaciones             │
│  ┌───────────────────────────────────┐ │
│  │ Nuevo Evento Disponible           │ │
│  │ "🎵 Lunar Rave 2024 ya está..."  │ │
│  │ Trigger: Cuando se crea evento    │ │
│  └───────────────────────────────────┘ │
│                                         │
│  [        Guardar        ]             │
└─────────────────────────────────────────┘
```

## 7. Mejoras de Accesibilidad

### 7.1 Navegación por Teclado
- Todos los elementos interactivos son accesibles con Tab
- Orden lógico de focus
- Indicadores visuales claros de focus
- Atajos de teclado: Esc para cerrar modales

### 7.2 Lectores de Pantalla
- Etiquetas ARIA apropiadas en todos los elementos
- `aria-label` en botones de iconos
- `aria-pressed` en filtros activos
- `role="article"` en noticias
- Textos alternativos descriptivos

### 7.3 Contraste
- Todos los textos cumplen con WCAG AA (contraste mínimo 4.5:1)
- Botones con contraste suficiente
- Estados hover y focus claramente visibles

### 7.4 Responsive
- Diseño adaptable a diferentes tamaños de pantalla
- Touch targets mínimo 44x44px
- Scroll horizontal en filtros para móviles
- Navegación inferior fija para fácil acceso

### 7.5 Rendimiento
- Lazy loading de imágenes
- Debounce en búsqueda para evitar múltiples requests
- Caché de noticias en localStorage
- Optimización de animaciones (usar transform/opacity)

## 8. Mejoras de Usabilidad

### 8.1 Feedback Visual
- Estados de carga claros
- Confirmaciones de acciones (toasts)
- Animaciones suaves para transiciones
- Indicadores de progreso

### 8.2 Gestos
- Pull-to-refresh intuitivo
- Swipe para navegar (futuro)
- Tap para expandir/colapsar

### 8.3 Personalización
- Preferencias guardadas localmente
- Recordar filtros seleccionados
- Modo oscuro (futuro)

### 8.4 Búsqueda Inteligente
- Búsqueda en tiempo real
- Sugerencias (futuro)
- Historial de búsquedas (futuro)
- Filtros combinados (categoría + búsqueda)

### 8.5 Compartir
- Opciones nativas de compartir
- Enlaces directos a noticias
- Preview cards al compartir (Open Graph)

---

**Nota**: Este diseño está implementado en la aplicación Lunar Punk y está listo para uso. Las notificaciones push requieren HTTPS en producción.

