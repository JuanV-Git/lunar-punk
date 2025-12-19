import { createContext, useContext, useState, useEffect } from 'react';
import { ethers } from 'ethers';
import MusicEventABI from '../abis/MusicEvent.json';
import LunarEnergyTokenABI from '../abis/LunarEnergyToken.json';
import notificationService from '../services/notificationService';

const Web3Context = createContext();

// Direcciones de contratos (actualizar después del deployment)
const CONTRACT_ADDRESSES = {
  musicEvent: process.env.NEXT_PUBLIC_MUSIC_EVENT_ADDRESS || '',
  lunarEnergyToken: process.env.NEXT_PUBLIC_LUNAR_ENERGY_TOKEN_ADDRESS || '',
};

export function Web3Provider({ children }) {
  const [account, setAccount] = useState(null);
  const [provider, setProvider] = useState(null);
  const [contract, setContract] = useState(null);
  const [lunarTokenContract, setLunarTokenContract] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    checkWalletConnection();
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);
    }
  }, []);

  const checkWalletConnection = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_accounts' });
        if (accounts.length > 0) {
          await connectWallet();
        }
      } catch (error) {
        console.error('Error verificando conexión:', error);
      }
    }
  };

  const connectWallet = async () => {
    if (!window.ethereum) {
      alert('Por favor instala MetaMask para usar esta aplicación');
      return;
    }

    setLoading(true);
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      await provider.send('eth_requestAccounts', []);
      const signer = await provider.getSigner();
      const address = await signer.getAddress();

      setProvider(provider);
      setAccount(address);

      // Inicializar contratos
      if (CONTRACT_ADDRESSES.musicEvent) {
        const musicEventContract = new ethers.Contract(
          CONTRACT_ADDRESSES.musicEvent,
          MusicEventABI,
          signer
        );
        setContract(musicEventContract);
      }

      if (CONTRACT_ADDRESSES.lunarEnergyToken) {
        const tokenContract = new ethers.Contract(
          CONTRACT_ADDRESSES.lunarEnergyToken,
          LunarEnergyTokenABI,
          signer
        );
        setLunarTokenContract(tokenContract);
      }
    } catch (error) {
      console.error('Error conectando wallet:', error);
      alert('Error al conectar la wallet. Por favor intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const disconnectWallet = () => {
    setAccount(null);
    setProvider(null);
    setContract(null);
    setLunarTokenContract(null);
  };

  const handleAccountsChanged = (accounts) => {
    if (accounts.length === 0) {
      disconnectWallet();
    } else {
      connectWallet();
    }
  };

  const handleChainChanged = () => {
    window.location.reload();
  };

  return (
    <Web3Context.Provider
      value={{
        account,
        provider,
        contract,
        lunarTokenContract,
        loading,
        connectWallet,
        disconnectWallet,
        notificationService,
      }}
    >
      {children}
    </Web3Context.Provider>
  );
}

export function useWeb3() {
  const context = useContext(Web3Context);
  if (!context) {
    throw new Error('useWeb3 debe ser usado dentro de Web3Provider');
  }
  return context;
}

