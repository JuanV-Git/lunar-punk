# 🌙 Lunar Punk

Aplicación blockchain para eventos de música electrónica alimentada por energía lunar.

## 🎵 Descripción

Lunar Punk es una plataforma descentralizada donde los usuarios pueden:
- **Ganar energía lunar** reclamando diariamente o asistiendo a eventos
- **Crear eventos** de música electrónica
- **Comprar entradas** usando energía lunar como método de pago
- **Obtener NFTs** como entradas coleccionables
- **Confirmar asistencia** y recibir recompensas de energía lunar

## 🚀 Características

### Blockchain y Tokens
- **Token ERC20 (LUNAR)**: Token de energía lunar que se puede reclamar diariamente
- **NFTs de Entradas**: Cada entrada es un NFT único y coleccionable
- **Sistema de Recompensas**: Los asistentes a eventos reciben energía lunar adicional

### Secciones Principales
- **Eventos**: Crear, explorar y comprar entradas a eventos de música electrónica
- **Noticias**: Feed de noticias con filtros, búsqueda y pull-to-refresh
- **Streaming**: Videos privados de YouTube con reproductor personalizado
- **Tickets**: Compra de tickets con múltiples opciones y carrito
- **Mis Tickets**: Gestión de tickets comprados con audio de ambiencia post-evento

### Funcionalidades Generales
- **Navegación Global**: Tab bar inferior con 5 secciones principales
- **Autenticación**: Wallet (MetaMask), Email, Google y Apple Sign In
- **Sistema de Notificaciones**: Push notifications configurables para todas las secciones
- **Perfil de Usuario**: Configuración, estadísticas y gestión de cuenta
- **Onboarding**: Guía inicial para nuevos usuarios
- **Diseño Coherente**: Design system completo con paleta, tipografía e iconografía unificadas

## 📋 Requisitos Previos

- Node.js (v18 o superior)
- npm o yarn
- MetaMask u otra wallet compatible con Ethereum
- Hardhat para desarrollo local

## 🛠️ Instalación

1. **Instalar dependencias:**
```bash
npm install
```

2. **Compilar contratos:**
```bash
npm run compile
```

3. **Iniciar nodo local de Hardhat:**
```bash
npm run node
```

En otra terminal:

4. **Desplegar contratos:**
```bash
npm run deploy:local
```

5. **Configurar variables de entorno:**
Crea un archivo `.env.local` en la raíz del proyecto:
```
NEXT_PUBLIC_MUSIC_EVENT_ADDRESS=<dirección_del_contrato_MusicEvent>
NEXT_PUBLIC_LUNAR_ENERGY_TOKEN_ADDRESS=<dirección_del_contrato_LunarEnergyToken>
```

6. **Iniciar frontend:**
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

## 📁 Estructura del Proyecto

```
lunar-punk/
├── contracts/          # Smart contracts Solidity
│   ├── LunarEnergyToken.sol
│   ├── MusicEvent.sol
│   └── EventNFT.sol
├── scripts/           # Scripts de deployment
│   └── deploy.js
├── pages/             # Páginas Next.js
│   ├── _app.js
│   ├── index.js
│   ├── noticias/      # Sección de noticias
│   │   ├── index.js
│   │   └── [id].js
│   ├── streaming/     # Sección de streaming
│   │   ├── index.js
│   │   └── [id].js
│   ├── tickets/       # Sección de compra de tickets
│   │   ├── index.js
│   │   └── [id].js
│   ├── mis-tickets/   # Mis tickets comprados
│   │   ├── index.js
│   │   └── [id].js
│   ├── perfil/        # Perfil de usuario
│   │   └── index.js
│   ├── auth/          # Autenticación
│   │   ├── login.js
│   │   └── register.js
│   └── onboarding/    # Onboarding inicial
│       └── index.js
├── components/        # Componentes React
│   ├── EnergyDisplay.js
│   ├── EventCard.js
│   ├── CreateEventModal.js
│   ├── Navigation.js
│   ├── NewsCard.js
│   ├── NewsFilters.js
│   ├── NewsSearch.js
│   └── NotificationSettings.js
├── context/           # Context API para Web3
│   └── Web3Context.js
├── services/          # Servicios
│   └── notificationService.js  # Sistema de notificaciones push global
├── styles/            # Estilos CSS
├── abis/              # ABIs de contratos
└── docs/              # Documentación
    └── NEWS_UX_DESIGN.md
```

## 🎮 Uso

1. **Conectar Wallet:**
   - Haz clic en "Conectar Wallet" en la parte superior
   - Acepta la conexión en MetaMask

2. **Reclamar Energía Lunar:**
   - Una vez conectado, puedes reclamar 100 LUNAR diariamente
   - Haz clic en "Reclamar Diaria" en la tarjeta de energía

3. **Crear un Evento:**
   - Haz clic en "+ Crear Evento"
   - Completa el formulario con los detalles del evento
   - Establece el precio en energía lunar

4. **Comprar Entradas:**
   - Navega por los eventos disponibles
   - Haz clic en "Comprar Entrada" si tienes suficiente energía lunar
   - Recibirás un NFT como entrada

5. **Confirmar Asistencia:**
   - Después de la fecha del evento, puedes confirmar tu asistencia
   - Recibirás 500 LUNAR como recompensa

6. **Leer Noticias:**
   - Navega a la pestaña "Noticias" en la barra inferior
   - Explora noticias sobre eventos, actualizaciones y tutoriales
   - Usa filtros y búsqueda para encontrar contenido específico
   - Tira hacia abajo para actualizar el feed

7. **Configurar Notificaciones:**
   - Toca el ícono de campana en la sección de noticias
   - Activa las notificaciones push en tu navegador
   - Configura qué tipos de notificaciones quieres recibir
   - Recibe alertas sobre nuevos eventos, recordatorios y recompensas

6. **Leer Noticias:**
   - Navega a la pestaña "Noticias" en la barra inferior
   - Explora noticias sobre eventos, actualizaciones y tutoriales
   - Usa filtros y búsqueda para encontrar contenido específico
   - Tira hacia abajo para actualizar el feed

7. **Configurar Notificaciones:**
   - Toca el ícono de campana en la sección de noticias
   - Activa las notificaciones push en tu navegador
   - Configura qué tipos de notificaciones quieres recibir
   - Recibe alertas sobre nuevos eventos, recordatorios y recompensas

## 🔧 Desarrollo

### Compilar Contratos
```bash
npm run compile
```

### Ejecutar Tests
```bash
npm run test
```

### Desplegar en Red Local
```bash
npm run deploy:local
```

## 📝 Smart Contracts

### LunarEnergyToken
- Token ERC20 que representa energía lunar
- Reclamación diaria de 100 tokens
- Sistema de quema para compra de entradas

### MusicEvent
- Gestión de eventos de música electrónica
- Compra de entradas con energía lunar
- Sistema de recompensas por asistencia

### EventNFT
- NFTs ERC721 para entradas de eventos
- Cada NFT contiene información del evento
- Verificación de asistencia

## 🌐 Despliegue en Producción

Para desplegar en una red de producción (como Sepolia, Mumbai, etc.):

1. Configura las variables de red en `hardhat.config.js`
2. Agrega tu clave privada en un archivo `.env` (nunca lo subas a git)
3. Ejecuta el deployment:
```bash
npx hardhat run scripts/deploy.js --network <red>
```

## 📄 Licencia

MIT

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor, abre un issue o pull request.

---

**Desarrollado con ❤️ para la comunidad de música electrónica**

