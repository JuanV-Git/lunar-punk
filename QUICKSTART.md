# 🚀 Guía de Inicio Rápido - Lunar Punk

## Pasos para comenzar

### 1. Instalar dependencias
```bash
npm install
```

### 2. Iniciar nodo local de Hardhat
Abre una terminal y ejecuta:
```bash
npm run node
```

Esto iniciará un nodo blockchain local en `http://127.0.0.1:8545`

### 3. Desplegar contratos
En otra terminal, ejecuta:
```bash
npm run deploy:local
```

**IMPORTANTE:** Copia las direcciones de los contratos que se muestran en la consola.

### 4. Configurar variables de entorno
Crea un archivo `.env.local` en la raíz del proyecto con:
```
NEXT_PUBLIC_MUSIC_EVENT_ADDRESS=<dirección_de_MusicEvent>
NEXT_PUBLIC_LUNAR_ENERGY_TOKEN_ADDRESS=<dirección_de_LunarEnergyToken>
```

### 5. Iniciar aplicación
```bash
npm run dev
```

Abre tu navegador en `http://localhost:3000`

### 6. Conectar MetaMask
1. Instala MetaMask si no lo tienes
2. Configura una red local:
   - Network Name: `Hardhat Local`
   - RPC URL: `http://127.0.0.1:8545`
   - Chain ID: `1337`
   - Currency Symbol: `ETH`
3. Importa una cuenta de prueba desde Hardhat (las claves privadas se muestran cuando inicias `npm run node`)
4. Conecta tu wallet en la aplicación

## 🎮 Prueba la aplicación

1. **Reclama energía lunar diaria** - Obtén 100 LUNAR gratis cada día
2. **Crea un evento** - Haz clic en "+ Crear Evento" y completa el formulario
3. **Compra una entrada** - Usa tu energía lunar para comprar entradas a eventos
4. **Confirma asistencia** - Después de la fecha del evento, confirma tu asistencia para ganar 500 LUNAR adicionales

## 💡 Tips

- Cada cuenta en Hardhat viene con 10,000 ETH de prueba
- Puedes crear múltiples eventos para probar
- Los NFTs de entrada son coleccionables y únicos
- La energía lunar se puede usar para comprar entradas o guardar para eventos futuros

## 🐛 Solución de problemas

**Error: "No tienes suficiente energia lunar"**
- Reclama tu energía diaria primero
- O espera a que pase un evento para confirmar asistencia y ganar más energía

**Error: "El contrato no está desplegado"**
- Verifica que las direcciones en `.env.local` sean correctas
- Asegúrate de haber ejecutado `npm run deploy:local`

**MetaMask no se conecta**
- Verifica que el nodo de Hardhat esté corriendo
- Asegúrate de estar en la red correcta (Chain ID: 1337)

