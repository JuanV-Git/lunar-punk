# 🏗️ Diseño UX/UI - Funcionalidades Generales de la App

## 1. Estructura de Navegación Global

### 1.1 Tab Bar Inferior

**Diseño:**
- Posición: Fija en la parte inferior de la pantalla
- Altura: ~80px (incluyendo padding)
- Fondo: Glassmorphism con blur (rgba(0, 0, 0, 0.4))
- Borde superior: Línea sutil para separación visual

**Elementos:**
1. **🎵 Eventos** (`/`)
   - Icono: 🎵
   - Label: "Eventos"
   - Activo cuando: pathname === '/'

2. **📰 Noticias** (`/noticias`)
   - Icono: 📰
   - Label: "Noticias"
   - Activo cuando: pathname.startsWith('/noticias')

3. **📺 Streaming** (`/streaming`)
   - Icono: 📺
   - Label: "Streaming"
   - Activo cuando: pathname.startsWith('/streaming')

4. **🎫 Tickets** (`/tickets`)
   - Icono: 🎫
   - Label: "Tickets"
   - Activo cuando: pathname.startsWith('/tickets')

5. **👤 Perfil** (`/perfil`)
   - Icono: 👤
   - Label: "Perfil"
   - Activo cuando: pathname.startsWith('/perfil')

**Comportamiento:**
- Distribución equitativa del espacio
- Estado activo: Gradiente púrpura con sombra
- Hover: Elevación y cambio de color
- Accesibilidad: Etiquetas ARIA y navegación por teclado

## 2. Flujo de Autenticación

### 2.1 Pantallas Necesarias

#### 2.1.1 Login (`/auth/login`)
**Métodos de autenticación:**
- **Wallet (MetaMask)**: Método principal para blockchain
- **Email/Contraseña**: Método tradicional
- **Google OAuth**: Login social
- **Apple Sign In**: Login social (iOS)

**Elementos:**
- Tabs para cambiar entre métodos
- Formulario de email/contraseña
- Botones de login social
- Link a registro
- Link de ayuda para crear wallet

**Obligatoriedad:**
- **Opcional para**: Ver eventos, leer noticias, ver videos públicos
- **Requerido para**: Comprar tickets, crear eventos, acceder a perfil, ver videos privados

#### 2.1.2 Registro (`/auth/register`)
**Métodos:**
- **Email/Contraseña**: Formulario completo
- **Social (Google/Apple)**: Registro rápido

**Elementos:**
- Formulario con validación
- Confirmación de contraseña
- Términos y condiciones
- Redirección a onboarding después del registro

### 2.2 Flujo Completo

```
Usuario no autenticado
    ↓
Intenta acceder a función protegida
    ↓
Redirige a /auth/login
    ↓
Selecciona método de autenticación
    ├─ Wallet → Conecta MetaMask
    ├─ Email → Ingresa credenciales
    ├─ Google → OAuth flow
    └─ Apple → Sign In flow
    ↓
Autenticación exitosa
    ↓
¿Es nuevo usuario?
    ├─ Sí → Redirige a /onboarding
    └─ No → Redirige a página original
```

### 2.3 Protección de Rutas

**Rutas Públicas:**
- `/` (Eventos - vista general)
- `/noticias` (ver noticias)
- `/streaming` (videos públicos)
- `/auth/login`
- `/auth/register`
- `/onboarding`

**Rutas Protegidas:**
- `/tickets` (comprar requiere auth)
- `/mis-tickets` (requiere wallet)
- `/perfil` (requiere auth)
- `/streaming/[id]` (videos privados requieren auth)
- Crear eventos (requiere wallet)

## 3. Sistema de Notificaciones Push Global

### 3.1 Triggers por Sección

#### 3.1.1 Noticias
- **Nueva noticia publicada**: "📰 Nueva Noticia: [Título]"
- **Trigger**: Cuando se publica una noticia
- **URL**: `/noticias`

#### 3.1.2 Streaming
- **Nuevo video disponible**: "📺 Nuevo Video: [Título]"
- **Trigger**: Cuando se sube un nuevo video
- **URL**: `/streaming`

#### 3.1.3 Tickets y Eventos
- **Nuevo evento creado**: "🎵 Nuevo Evento: [Nombre]"
- **Recordatorio de evento**: "⏰ Recordatorio: [Evento] es en X horas"
- **Entrada comprada**: "✅ Entrada Comprada: [Evento]"
- **Stock bajo**: "⚠️ Pocas Entradas: Solo X disponibles para [Evento]"
- **Triggers**: 
  - Nuevo evento: Inmediato
  - Recordatorio: 24 horas antes del evento
  - Compra: Inmediato después de compra
  - Stock bajo: Cuando quedan <10 tickets

#### 3.1.4 Energía Lunar
- **Energía disponible**: "🌙 Energía Lunar Disponible: Reclama 100 LUNAR"
- **Balance bajo**: "⚠️ Energía Lunar Baja: Tu balance es X LUNAR"
- **Triggers**:
  - Disponible: Cada 24 horas desde última reclamación
  - Balance bajo: Cuando balance < 50 LUNAR

#### 3.1.5 Recompensas
- **Recompensa recibida**: "🎉 Recompensa: Has recibido X LUNAR"
- **Trigger**: Después de confirmar asistencia a evento

#### 3.1.6 Actualizaciones de Plataforma
- **Actualización disponible**: "🔄 Nueva Actualización: [Título]"
- **Trigger**: Cuando hay actualizaciones importantes

### 3.2 Configuración de Notificaciones

**Preferencias guardadas en localStorage:**
```json
{
  "pushEnabled": true,
  "newEvents": true,
  "eventReminders": true,
  "energyReminders": true,
  "updates": true,
  "news": false,
  "streaming": false
}
```

**Verificación programada:**
- Cada hora se verifica si hay notificaciones pendientes
- Se respetan las preferencias del usuario
- Se evitan notificaciones duplicadas

## 4. Pantalla de Perfil

### 4.1 Estructura

**Header del Perfil:**
- Avatar (inicial o imagen)
- Nombre de usuario
- Dirección de wallet (formateada)
- Badges (Miembro, Coleccionista, etc.)

**Navegación Lateral:**
- Resumen
- Mis Tickets
- Notificaciones
- Configuración
- Acerca de

**Contenido Principal:**
- Sección activa según navegación
- Cards informativos
- Formularios de configuración

### 4.2 Secciones

#### 4.2.1 Resumen
- **Estadísticas**:
  - Tickets comprados
  - Energía lunar actual
  - Eventos asistidos
  - NFTs coleccionados
- Cards con iconos y valores destacados

#### 4.2.2 Mis Tickets
- Link directo a `/mis-tickets`
- Vista rápida de próximos eventos
- Acceso rápido a tickets pasados

#### 4.2.3 Notificaciones
- Botón para abrir configuración completa
- Vista previa de preferencias actuales
- Link a configuración detallada

#### 4.2.4 Configuración
- **Wallet Conectada**: Dirección formateada
- **Idioma**: Selector (Español, English)
- **Tema**: Selector (Oscuro, Claro, Automático)
- **Otras opciones**: (futuro)

#### 4.2.5 Acerca de
- Información de la app
- Versión
- Links a:
  - Términos de Servicio
  - Política de Privacidad
  - Soporte

## 5. Diseño Coherente

### 5.1 Paleta de Colores

**Colores Principales:**
- **Primary**: `#667eea` (Púrpura azulado)
- **Primary Dark**: `#764ba2` (Púrpura oscuro)
- **Gradient**: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`

**Colores Funcionales:**
- **Success**: `#4ade80` (Verde)
- **Warning**: `#ffc107` (Amarillo)
- **Error**: `#ff4444` (Rojo)
- **Info**: `#667eea` (Púrpura)

**Fondos:**
- **Primary Gradient**: Para headers y elementos destacados
- **Dark Gradient**: `linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)`
- **Cards**: `rgba(255, 255, 255, 0.08)` con blur

**Textos:**
- **Primary**: `#ffffff` (Blanco)
- **Secondary**: `rgba(255, 255, 255, 0.8)`
- **Tertiary**: `rgba(255, 255, 255, 0.6)`
- **Disabled**: `rgba(255, 255, 255, 0.4)`

### 5.2 Tipografía

**Familia:**
- System fonts: `-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto'`
- Fallback: `sans-serif`

**Tamaños:**
- **H1**: 2.5rem (40px)
- **H2**: 2rem (32px)
- **H3**: 1.5rem (24px)
- **Body**: 1rem (16px)
- **Small**: 0.9rem (14.4px)
- **Tiny**: 0.75rem (12px)

**Pesos:**
- **Bold**: 700 (títulos)
- **Semibold**: 600 (subtítulos, labels)
- **Regular**: 400 (cuerpo)

**Line Height:**
- **Títulos**: 1.2
- **Cuerpo**: 1.6
- **Compacto**: 1.4

### 5.3 Iconografía

**Sistema de Iconos:**
- Emojis como iconos principales (consistente en toda la app)
- Tamaño estándar: 1.5rem (24px)
- Tamaño grande: 2-3rem (32-48px)
- Tamaño pequeño: 1rem (16px)

**Iconos por Sección:**
- 🎵 Eventos
- 📰 Noticias
- 📺 Streaming
- 🎫 Tickets
- 🎟️ Mis Tickets
- 👤 Perfil
- 🔔 Notificaciones
- ⚙️ Configuración

**Uso Consistente:**
- Mismos iconos para mismas acciones
- Mismo estilo visual
- Mismo tamaño relativo

### 5.4 Espaciado y Layout

**Sistema de Espaciado:**
- xs: 0.25rem (4px)
- sm: 0.5rem (8px)
- md: 1rem (16px)
- lg: 1.5rem (24px)
- xl: 2rem (32px)
- 2xl: 3rem (48px)

**Border Radius:**
- sm: 10px
- md: 15px
- lg: 20px
- xl: 25px
- full: 50% (círculos)

**Sombras:**
- sm: `0 2px 8px rgba(0, 0, 0, 0.1)`
- md: `0 4px 15px rgba(0, 0, 0, 0.2)`
- lg: `0 8px 32px rgba(0, 0, 0, 0.3)`
- xl: `0 12px 40px rgba(0, 0, 0, 0.4)`
- glow: `0 4px 15px rgba(102, 126, 234, 0.4)`

## 6. Onboarding Inicial

### 6.1 Flujo de Onboarding

**Pantallas (4 pasos):**

1. **Bienvenida**
   - Icono: 🌙
   - Título: "Bienvenido a Lunar Punk"
   - Descripción: Presentación de la plataforma
   - Imagen: Evento de música electrónica

2. **Energía Lunar**
   - Icono: ⚡
   - Título: "Energía Lunar"
   - Descripción: Explicación del sistema de energía
   - Imagen: Concepto de energía

3. **NFTs como Entradas**
   - Icono: 🎫
   - Título: "NFTs como Entradas"
   - Descripción: Cada entrada es un NFT único
   - Imagen: NFTs/Blockchain

4. **¡Comienza Ahora!**
   - Icono: 🎵
   - Título: "¡Comienza Ahora!"
   - Descripción: Llamado a la acción
   - Imagen: Evento en vivo

### 6.2 Elementos UI

**Barra de Progreso:**
- En la parte superior
- Muestra progreso (1/4, 2/4, etc.)
- Animación suave

**Controles:**
- Botón "Saltar" (arriba derecha)
- Dots indicadores (abajo)
- Botón "Siguiente" / "Comenzar" (abajo)

**Diseño:**
- Imagen grande (300-400px altura)
- Icono animado (flotante)
- Título grande y claro
- Descripción concisa
- Fondo con gradiente oscuro

### 6.3 Comportamiento

- **Navegación**: Swipe o botones
- **Skip**: Disponible en cualquier momento
- **Finalización**: Redirige a home
- **Solo una vez**: Guardado en localStorage

## 7. Buenas Prácticas

### 7.1 Rendimiento

**Optimizaciones:**
- **Code Splitting**: Carga diferida de componentes
- **Lazy Loading**: Imágenes y componentes pesados
- **Memoización**: React.memo para componentes costosos
- **Debounce**: En búsquedas y filtros
- **Caché**: localStorage para datos frecuentes
- **Service Workers**: Para caché offline (futuro)

**Métricas Objetivo:**
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Bundle size: < 500KB (gzipped)

### 7.2 Seguridad

**Autenticación:**
- **Tokens JWT**: Para autenticación email/social
- **Wallet Signatures**: Para autenticación blockchain
- **HTTPS**: Obligatorio en producción
- **Validación**: Client y server-side

**Datos Sensibles:**
- **No almacenar**: Contraseñas en texto plano
- **Encriptación**: Datos sensibles en localStorage
- **Sanitización**: Inputs del usuario
- **CSP**: Content Security Policy headers

**Blockchain:**
- **Verificación**: Todas las transacciones verificadas
- **Confirmaciones**: Esperar confirmaciones antes de actualizar UI
- **Error Handling**: Manejo robusto de errores de red

### 7.3 Accesibilidad

**WCAG 2.1 AA Compliance:**
- **Contraste**: Mínimo 4.5:1 para texto normal
- **Tamaños**: Touch targets mínimo 44x44px
- **Navegación**: Completa por teclado
- **Screen Readers**: Etiquetas ARIA apropiadas

**Implementaciones:**
- **Semantic HTML**: Uso correcto de elementos
- **ARIA Labels**: Para iconos y elementos interactivos
- **Focus Management**: Indicadores claros
- **Alt Text**: Para todas las imágenes
- **Keyboard Shortcuts**: Para acciones comunes

**Testing:**
- **Lighthouse**: Score > 90 en accesibilidad
- **Screen Reader**: Pruebas con NVDA/JAWS
- **Keyboard Only**: Navegación completa sin mouse

### 7.4 Responsive Design

**Breakpoints:**
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

**Adaptaciones:**
- **Grid**: Se convierte en columna única en móvil
- **Navegación**: Tab bar siempre visible
- **Modales**: Pantalla completa en móvil
- **Textos**: Tamaños adaptativos
- **Touch Targets**: Aumentados en móvil

### 7.5 Manejo de Errores

**Estrategias:**
- **Error Boundaries**: Para errores de React
- **Try-Catch**: En funciones async
- **Mensajes Claros**: Errores comprensibles
- **Retry Logic**: Para operaciones fallidas
- **Fallbacks**: UI cuando hay errores

**Tipos de Errores:**
- **Red**: "Sin conexión a internet"
- **Blockchain**: "Error en la transacción"
- **Validación**: "Campos requeridos"
- **Permisos**: "Permisos insuficientes"

### 7.6 Testing

**Tipos de Tests:**
- **Unit Tests**: Componentes y funciones
- **Integration Tests**: Flujos completos
- **E2E Tests**: Casos de uso críticos
- **Accessibility Tests**: Automatizados

**Cobertura Objetivo:**
- > 80% de código cubierto
- Todos los flujos críticos testeados

---

**Nota**: Este diseño system está implementado y listo para uso. Todas las funcionalidades están integradas y funcionando en conjunto.

