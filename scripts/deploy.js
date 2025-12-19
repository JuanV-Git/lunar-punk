const hre = require("hardhat");

async function main() {
  console.log("🚀 Desplegando contratos de Lunar Punk...\n");

  // Obtener cuentas
  const [deployer] = await hre.ethers.getSigners();
  console.log("📝 Desplegando con la cuenta:", deployer.address);
  console.log("💰 Balance:", hre.ethers.formatEther(await hre.ethers.provider.getBalance(deployer.address)), "ETH\n");

  // 1. Desplegar LunarEnergyToken
  console.log("1️⃣ Desplegando LunarEnergyToken...");
  const LunarEnergyToken = await hre.ethers.getContractFactory("LunarEnergyToken");
  const lunarEnergyToken = await LunarEnergyToken.deploy();
  await lunarEnergyToken.waitForDeployment();
  const lunarEnergyTokenAddress = await lunarEnergyToken.getAddress();
  console.log("✅ LunarEnergyToken desplegado en:", lunarEnergyTokenAddress);

  // 2. Desplegar EventNFT
  console.log("\n2️⃣ Desplegando EventNFT...");
  const EventNFT = await hre.ethers.getContractFactory("EventNFT");
  const eventNFT = await EventNFT.deploy();
  await eventNFT.waitForDeployment();
  const eventNFTAddress = await eventNFT.getAddress();
  console.log("✅ EventNFT desplegado en:", eventNFTAddress);

  // 3. Desplegar MusicEvent
  console.log("\n3️⃣ Desplegando MusicEvent...");
  const MusicEvent = await hre.ethers.getContractFactory("MusicEvent");
  const musicEvent = await MusicEvent.deploy(lunarEnergyTokenAddress, eventNFTAddress);
  await musicEvent.waitForDeployment();
  const musicEventAddress = await musicEvent.getAddress();
  console.log("✅ MusicEvent desplegado en:", musicEventAddress);

  // 4. Configurar permisos
  console.log("\n4️⃣ Configurando permisos...");
  
  // Permitir que MusicEvent pueda mintear/quemar tokens
  const setEventContractTx = await lunarEnergyToken.setEventContract(musicEventAddress);
  await setEventContractTx.wait();
  console.log("✅ MusicEvent autorizado para mintear/quemar tokens");
  
  // Permitir que MusicEvent pueda mintear NFTs
  const setEventContractNFTTx = await eventNFT.setEventContract(musicEventAddress);
  await setEventContractNFTTx.wait();
  console.log("✅ MusicEvent autorizado para mintear NFTs");

  console.log("\n🎉 ¡Despliegue completado!\n");
  console.log("📋 Direcciones de contratos:");
  console.log("   LunarEnergyToken:", lunarEnergyTokenAddress);
  console.log("   EventNFT:", eventNFTAddress);
  console.log("   MusicEvent:", musicEventAddress);
  console.log("\n💾 Guarda estas direcciones para usar en el frontend!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

