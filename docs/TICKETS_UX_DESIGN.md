# 🎫 Diseño UX/UI - Sección de Compra de Tickets

## 1. Flujo Completo de Usuario

### Flujo Principal: Compra de Tickets

1. **Usuario entra a la pestaña "Tickets"**
   - Ve el header con título "🎫 Tickets" y subtítulo
   - Observa banner promocional destacado (si hay ofertas)
   - Ve barra de búsqueda para buscar eventos

2. **Usuario explora el catálogo de eventos**
   - Ve grid de eventos con imágenes, títulos, fechas y precios
   - Observa badges de promoción en eventos destacados
   - Ve indicadores de disponibilidad (Alta, Media, Baja)
   - Observa barra de progreso mostrando % de tickets vendidos
   - Puede usar filtros por categoría (Rave, Techno, House, Trance)
   - Puede filtrar por fecha (Esta semana, Este mes, Próximo mes)
   - Puede ordenar por fecha, precio o popularidad
   - Puede buscar por nombre, descripción o ubicación

3. **Usuario selecciona un evento**
   - Toca una tarjeta de evento
   - Navega a la página de detalle del evento
   - Ve imagen grande del evento, información completa
   - Ve todas las opciones de tickets disponibles

4. **Usuario selecciona opciones de tickets**
   - Ve diferentes tipos de tickets (General, VIP, Early Bird, Pack Grupal)
   - Cada ticket muestra:
     - Nombre y descripción
     - Precio (con descuento si aplica)
     - Beneficios incluidos
     - Disponibilidad
     - Selector de cantidad
   - Puede expandir/colapsar lista de beneficios
   - Ve advertencias de stock bajo
   - Ve si tiene balance suficiente de energía lunar

5. **Usuario agrega tickets al carrito**
   - Selecciona cantidades para cada tipo de ticket
   - Ve resumen en sidebar con:
     - Items seleccionados
     - Subtotal
     - Total a pagar
     - Contador de stock disponible
   - Ve su balance de energía lunar
   - Hace clic en "Agregar al Carrito"

6. **Usuario revisa el carrito**
   - Se abre modal de carrito
   - Ve resumen de tickets seleccionados
   - Ve total a pagar
   - Puede continuar comprando o proceder al pago

7. **Usuario procede al pago**
   - Navega a página de checkout (implementación futura)
   - Confirma la compra
   - Recibe NFTs de entrada

## 2. Pantallas Necesarias

### 2.1 Tickets - Home / Lista de Eventos (`/tickets`)
- **Propósito**: Mostrar catálogo de eventos disponibles para compra
- **Componentes principales**: Header, banner promocional, búsqueda, filtros, grid de eventos

### 2.2 Tickets - Detalle de Evento y Opciones de Tickets (`/tickets/[id]`)
- **Propósito**: Mostrar detalles del evento y permitir selección de tickets
- **Componentes principales**: Header del evento, grid de opciones de tickets, sidebar con resumen y carrito

### 2.3 Tickets - Carrito y Pago (Modal)
- **Propósito**: Revisar selección y proceder al pago
- **Componentes principales**: Lista de tickets, resumen de precios, botones de acción

## 3. Descripción Detallada de Pantallas

### 3.1 Tickets - Home / Lista de Eventos

#### Elementos UI:
- **Header**:
  - Título "🎫 Tickets"
  - Subtítulo "Compra tus entradas con energía lunar"

- **Banner Promocional**:
  - Ofertas destacadas (ej: "Compra 2 tickets y obtén 10% descuento")
  - Botón para cerrar
  - Color llamativo (rojo/naranja) para urgencia

- **Barra de búsqueda**:
  - Input con ícono de lupa
  - Placeholder: "Buscar eventos, ubicaciones..."
  - Búsqueda en tiempo real

- **Filtros**:
  - **Por categoría**: Todas, Rave, Techno, House, Trance
  - **Por fecha**: Todas, Esta semana, Este mes, Próximo mes
  - **Ordenar por**: Fecha, Precio (asc/desc), Popularidad
  - Scroll horizontal para categorías y fechas
  - Select dropdown para ordenamiento

- **Grid de eventos**:
  - Tarjetas con:
    - Imagen del evento (220px altura)
    - Badge de promoción (si aplica)
    - Badge de disponibilidad (color según stock)
    - Título del evento
    - Precio desde (destacado en verde)
    - Descripción (2 líneas truncadas)
    - Meta información (fecha, ubicación)
    - Barra de progreso de ventas
    - Texto de stock disponible
    - Botón "Ver Tickets →"

#### Interacciones:
- **Filtrado**: Se aplica en tiempo real al cambiar filtros
- **Búsqueda**: Filtra mientras se escribe
- **Ordenamiento**: Cambia el orden inmediatamente
- **Hover en tarjetas**: 
  - Elevación de tarjeta
  - Borde verde brillante
  - Imagen con zoom sutil
- **Click en tarjeta**: Navega a detalle del evento

#### Estados:
- **Cargando**: Spinner con "Cargando eventos..."
- **Vacío**: Ícono y mensaje "No se encontraron eventos"
- **Sin resultados de búsqueda**: Mensaje con botón "Limpiar búsqueda"

### 3.2 Tickets - Detalle de Evento y Opciones de Tickets

#### Elementos UI:
- **Header del evento**:
  - Imagen grande (400px altura)
  - Banner promocional (si aplica)
  - Título del evento
  - Descripción completa
  - Detalles: Fecha/hora, Ubicación, Dirección

- **Grid de opciones de tickets** (columna izquierda):
  - Tarjetas de cada tipo de ticket:
    - Badge "⭐ Más Popular" (si aplica)
    - Badge "⏰ Oferta Limitada" (si aplica)
    - Nombre del ticket
    - Precio (con precio original tachado si hay descuento)
    - Porcentaje de descuento
    - Descripción
    - Lista de beneficios (expandible)
    - Información de disponibilidad
    - Advertencia de stock bajo (si aplica)
    - Mensaje de balance insuficiente (si aplica)
    - Selector de cantidad (- / cantidad / +)
    - Subtotal (si hay cantidad seleccionada)

- **Sidebar** (columna derecha, sticky):
  - **Resumen del carrito**:
    - Título "Resumen"
    - Lista de tickets seleccionados con cantidades
    - Subtotal por item
    - Total a pagar (destacado en verde)
    - Contador de stock disponible
    - Botón "Agregar al Carrito"
  - **Balance de energía lunar**:
    - Título "Tu Balance"
    - Cantidad disponible (en dorado)
    - Advertencia si balance insuficiente

#### Interacciones:
- **Selección de cantidad**:
  - Botones + y - para incrementar/decrementar
  - Validación: no puede exceder disponibilidad
  - Actualización en tiempo real del resumen
- **Expansión de beneficios**: Click en "Ver más" muestra todos los beneficios
- **Actualización de stock**: Se recalcula automáticamente al seleccionar
- **Validación de balance**: Muestra advertencia si no hay suficiente energía lunar

#### Estados de Tickets:
- **Disponible**: Normal, con selector activo
- **Stock bajo** (≤10): Advertencia amarilla
- **Agotado**: Opacidad reducida, selector deshabilitado, mensaje "❌ Agotado"
- **Balance insuficiente**: Mensaje de advertencia rojo

### 3.3 Tickets - Carrito y Pago

#### Elementos UI:
- **Modal de carrito**:
  - Header con título "Carrito de Compras" y botón cerrar
  - Información del evento (nombre y fecha)
  - Lista de tickets seleccionados:
    - Nombre del ticket
    - Cantidad
    - Precio total por tipo
  - Resumen:
    - Subtotal
    - Total de items
    - Total a pagar (destacado)
  - Footer con botones:
    - "Seguir comprando" (secundario)
    - "Proceder al Pago" (primario, verde)

#### Interacciones:
- **Cerrar modal**: Click fuera o botón X
- **Seguir comprando**: Cierra modal y vuelve a la lista
- **Proceder al pago**: Navega a checkout (implementación futura)

## 4. Detalles de Diseño

### 4.1 Tarjetas de Eventos
- **Diseño atractivo**:
  - Imagen grande y de calidad
  - Overlay con gradiente para legibilidad
  - Badges prominentes para promociones
  - Colores que transmiten urgencia (rojo para promociones)
  - Precio destacado en verde (confianza y valor)

### 4.2 Indicadores de Disponibilidad
- **Sistema de colores**:
  - 🟢 Verde: Alta disponibilidad (>70% disponible)
  - 🟡 Amarillo: Disponibilidad media (30-70% disponible)
  - 🔴 Rojo: Baja disponibilidad (<30% disponible)
- **Barra de progreso**: Muestra % vendido visualmente
- **Contadores de stock**: 
  - "X disponibles (Y% vendido)"
  - Actualización en tiempo real

### 4.3 Botones de Compra
- **Botón principal**: Verde brillante (#4ade80) con gradiente
- **Efectos hover**: Elevación y sombra aumentada
- **Estados disabled**: Opacidad reducida
- **Texto claro**: "Ver Tickets →", "Agregar al Carrito", "Proceder al Pago"

## 5. Diseño Visual Moderno y Confiable

### 5.1 Colores
- **Fondo principal**: Gradiente oscuro (`#0f2027` → `#203a43` → `#2c5364`)
- **Tarjetas**: `rgba(255, 255, 255, 0.08)` con blur (glassmorphism)
- **Texto principal**: Blanco (`#ffffff`)
- **Texto secundario**: `rgba(255, 255, 255, 0.7)`
- **Acentos de urgencia**:
  - Rojo para promociones: `#ff6b6b` → `#ee5a6f`
  - Amarillo para advertencias: `#ffaa00`
- **Acentos de confianza**:
  - Verde para precios y disponibilidad: `#4ade80` → `#22c55e`
  - Dorado para balance: `#ffd700`
- **Botones primarios**: Gradiente verde (confianza)
- **Botones secundarios**: Gris semitransparente

### 5.2 Tipografía
- **Títulos principales**: 2.5rem, bold, sombra de texto
- **Títulos de tarjetas**: 1.4rem, bold
- **Precios**: 1.3-1.5rem, bold, color verde
- **Texto de contenido**: 0.95-1rem, line-height 1.5-1.6
- **Meta información**: 0.85-0.9rem, opacity 0.7
- **Fuente**: System fonts (San Francisco, Segoe UI, Roboto)

### 5.3 Iconos y Badges
- **Tickets**: 🎫
- **Promoción**: 🔥
- **Más Popular**: ⭐
- **Oferta Limitada**: ⏰
- **Fecha**: 📅
- **Ubicación**: 📍
- **Disponible**: ✓
- **Advertencia**: ⚠️
- **Agotado**: ❌

### 5.4 Efectos Visuales
- **Hover en tarjetas**: 
  - Transform translateY(-5px)
  - Sombra aumentada
  - Borde verde brillante
  - Zoom sutil en imagen
- **Animaciones**:
  - Pulse en badges promocionales
  - Slide down en banner promocional
  - Fade in/out en modales
- **Transiciones**: 0.3s ease para todas las interacciones
- **Glassmorphism**: Fondo blur en tarjetas y modales

## 6. Wireframes en Texto

### 6.1 Tickets - Home / Lista de Eventos

```
┌─────────────────────────────────────────┐
│  🎫 Tickets                             │
│  Compra tus entradas con energía lunar  │
├─────────────────────────────────────────┤
│  🎉 Oferta Especial: Compra 2...    ×  │
├─────────────────────────────────────────┤
│  [🔍 Buscar eventos, ubicaciones... ✕]  │
├─────────────────────────────────────────┤
│  Categoría                              │
│  [Todas] [Rave] [Techno] [House]...     │
│                                         │
│  Fecha                                  │
│  [Todas] [Esta semana] [Este mes]...    │
│                                         │
│  Ordenar por: [📅 Por fecha ▼]         │
├─────────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐           │
│  │ 🔥 Promo  │  │          │           │
│  │ [Image]  │  │ [Image]  │           │
│  │ 🟢 Alta  │  │ 🟡 Media │           │
│  │          │  │          │           │
│  │ Lunar    │  │ Techno   │           │
│  │ Rave     │  │ Night    │           │
│  │          │  │          │           │
│  │ Desde    │  │ Desde    │           │
│  │ 100 LUNAR│  │ 75 LUNAR │           │
│  │          │  │          │           │
│  │ 📅 Fecha │  │ 📅 Fecha │           │
│  │ 📍 Lugar │  │ 📍 Lugar │           │
│  │          │  │          │           │
│  │ [━━━━━━] │  │ [━━━━━━] │           │
│  │ 450 disp │  │ 80 disp  │           │
│  │          │  │          │           │
│  │ [Ver Tickets →]                     │
│  └──────────┘  └──────────┘           │
└─────────────────────────────────────────┘
  [🎵] [📰] [📺] [🎫]
```

### 6.2 Tickets - Detalle de Evento y Opciones

```
┌─────────────────────────────────────────┐
│  ← Volver    Seleccionar Tickets        │
├─────────────────────────────────────────┤
│  🔥 Promoción Especial                  │
│  ┌───────────────────────────────────┐ │
│  │        [Imagen del Evento]         │ │
│  └───────────────────────────────────┘ │
│                                         │
│  Lunar Rave 2024                       │
│  El evento más esperado del año...     │
│                                         │
│  📅 Fecha: Sábado 15 de marzo...       │
│  📍 Ubicación: Buenos Aires...         │
├─────────────────────────────────────────┤
│  Opciones de Tickets    │  Resumen     │
│                         │              │
│  ┌─────────────────────┐│ ┌──────────┐│
│  │ ⭐ Más Popular      ││ │ Resumen  ││
│  │                     ││ │          ││
│  │ Entrada VIP         ││ │ General  ││
│  │ 250 LUNAR           ││ │ x2       ││
│  │                     ││ │ 200 LUNAR││
│  │ Todo lo de General  ││ │          ││
│  │ ⭐ Área VIP         ││ │ VIP x1   ││
│  │ ⭐ Barra premium    ││ │ 250 LUNAR││
│  │                     ││ │          ││
│  │ 30 disponibles      ││ │ Total:   ││
│  │                     ││ │ 450 LUNAR││
│  │ [- 1 +]             ││ │          ││
│  │ Subtotal: 250 LUNAR ││ │ ✓ 27 disp││
│  └─────────────────────┘│ │          ││
│                         │ │ [Agregar ││
│  ┌─────────────────────┐│ │  Carrito]││
│  │ Entrada General      ││ └──────────┘│
│  │ 100 LUNAR            ││              │
│  │ ...                  ││ Tu Balance   │
│  │ [- 2 +]              ││ 1,250 LUNAR  │
│  └─────────────────────┘│              │
└─────────────────────────────────────────┘
  [🎵] [📰] [📺] [🎫]
```

### 6.3 Carrito y Pago

```
┌─────────────────────────────────────────┐
│  Carrito de Compras              ×      │
├─────────────────────────────────────────┤
│  Lunar Rave 2024                        │
│  Sábado 15 de marzo, 2024              │
├─────────────────────────────────────────┤
│                                         │
│  Entrada General          x2            │
│                          200 LUNAR      │
│                                         │
│  Entrada VIP              x1            │
│                          250 LUNAR      │
│                                         │
├─────────────────────────────────────────┤
│  Subtotal:                450 LUNAR     │
│  Total de items:         3             │
│                                         │
│  Total a pagar:          450 LUNAR      │
│                                         │
├─────────────────────────────────────────┤
│  [Seguir comprando] [Proceder al Pago] │
└─────────────────────────────────────────┘
```

## 7. Mejoras de Conversión

### 7.1 Contadores de Stock
- **Barra de progreso visual**: Muestra % vendido
- **Texto dinámico**: "450 disponibles (10% vendido)"
- **Advertencias de urgencia**:
  - "⚠️ Solo X disponibles" cuando stock ≤ 10
  - "⚠️ ¡Solo quedan X tickets!" cuando stock ≤ 5
  - Animación de pulso en advertencias críticas

### 7.2 Promociones Destacadas
- **Banner promocional superior**: Ofertas generales
- **Badges en eventos**: Promociones específicas
- **Badges en tickets**: "Oferta Limitada", "Más Popular"
- **Descuentos visibles**: Precio original tachado, % de descuento destacado
- **Contadores de tiempo**: "Solo hasta mañana" (futuro)

### 7.3 Elementos de Urgencia
- **Colores cálidos**: Rojo/naranja para promociones
- **Animaciones**: Pulse en badges promocionales
- **Lenguaje de urgencia**: "Últimas X entradas", "Solo por tiempo limitado"
- **Validación en tiempo real**: Muestra si el stock cambia mientras selecciona

### 7.4 Elementos de Confianza
- **Colores verdes**: Para precios y disponibilidad
- **Información clara**: Precios transparentes, sin sorpresas
- **Balance visible**: Muestra energía lunar disponible
- **Validación de balance**: Advertencia clara si no hay suficiente
- **Resumen detallado**: Muestra exactamente qué está comprando

### 7.5 Optimizaciones de UX
- **Búsqueda inteligente**: Filtra mientras escribe
- **Filtros combinados**: Puede usar múltiples filtros a la vez
- **Resumen sticky**: Siempre visible mientras selecciona
- **Feedback inmediato**: Actualización en tiempo real de totales
- **Navegación clara**: Botones de volver siempre visibles

## 8. Accesibilidad

### 8.1 Navegación por Teclado
- **Tab order lógico**: Header → Búsqueda → Filtros → Eventos
- **Atajos de teclado**:
  - `Esc`: Cerrar modales
  - `Enter`: Seleccionar en filtros
  - `Flechas`: Navegar entre opciones de tickets
- **Indicadores de focus**: Claramente visibles

### 8.2 Lectores de Pantalla
- **Etiquetas ARIA**: Todos los elementos interactivos
- **Roles semánticos**: `button`, `article`, `region`
- **Estados**: `aria-pressed` en filtros, `aria-disabled` en botones
- **Descripciones**: Textos alternativos para imágenes y badges

### 8.3 Contraste y Visibilidad
- **WCAG AA**: Todos los textos cumplen estándares
- **Tamaños de touch**: Mínimo 44x44px para botones
- **Estados hover/focus**: Claramente diferenciados
- **Modo alto contraste**: Compatible con preferencias del sistema

### 8.4 Responsive
- **Mobile-first**: Optimizado para móviles
- **Grid adaptable**: 1 columna en móvil, múltiples en desktop
- **Sidebar colapsable**: Se convierte en sección inferior en móvil
- **Touch targets**: Adecuados para interacción táctil

### 8.5 Validación y Feedback
- **Mensajes claros**: Errores y advertencias descriptivos
- **Validación en tiempo real**: Feedback inmediato
- **Confirmaciones**: Para acciones importantes
- **Estados de carga**: Spinners y mensajes informativos

---

**Nota**: Esta implementación está completa y lista para uso. El proceso de checkout final se puede implementar como extensión futura, integrando con el sistema de blockchain existente.

