import { useState, useEffect } from 'react';
import { useWeb3 } from '../context/Web3Context';
import { ethers } from 'ethers';
import styles from '../styles/EnergyDisplay.module.css';

export default function EnergyDisplay({ onRefresh }) {
  const { account, lunarTokenContract } = useWeb3();
  const [balance, setBalance] = useState('0');
  const [lastClaim, setLastClaim] = useState(null);
  const [canClaim, setCanClaim] = useState(false);
  const [claiming, setClaiming] = useState(false);

  useEffect(() => {
    if (lunarTokenContract && account) {
      loadEnergyData();
    }
  }, [lunarTokenContract, account, onRefresh]);

  const loadEnergyData = async () => {
    try {
      if (lunarTokenContract) {
        const balanceWei = await lunarTokenContract.balanceOf(account);
        const balanceFormatted = ethers.formatEther(balanceWei);
        setBalance(parseFloat(balanceFormatted).toFixed(2));

        const lastClaimTimestamp = await lunarTokenContract.lastDailyClaim(account);
        const lastClaimDate = new Date(Number(lastClaimTimestamp) * 1000);
        setLastClaim(lastClaimDate);

        const oneDayAgo = Date.now() - 24 * 60 * 60 * 1000;
        setCanClaim(lastClaimDate.getTime() < oneDayAgo);
      }
    } catch (error) {
      console.error('Error cargando energía:', error);
    }
  };

  const claimDailyEnergy = async () => {
    if (!lunarTokenContract || !canClaim) return;

    setClaiming(true);
    try {
      const tx = await lunarTokenContract.claimDailyEnergy();
      await tx.wait();
      alert('¡Energía lunar reclamada exitosamente!');
      loadEnergyData();
      if (onRefresh) onRefresh();
    } catch (error) {
      console.error('Error reclamando energía:', error);
      alert('Error al reclamar energía. Verifica que hayan pasado 24 horas desde tu última reclamación.');
    } finally {
      setClaiming(false);
    }
  };

  return (
    <div className={styles.energyContainer}>
      <div className={styles.energyCard}>
        <div className={styles.energyIcon}>🌙</div>
        <div className={styles.energyInfo}>
          <h3>Energía Lunar</h3>
          <p className={styles.balance}>{balance} LUNAR</p>
          {lastClaim && (
            <p className={styles.lastClaim}>
              Última reclamación: {lastClaim.toLocaleDateString()}
            </p>
          )}
        </div>
        <button
          onClick={claimDailyEnergy}
          disabled={!canClaim || claiming}
          className={styles.claimBtn}
        >
          {claiming ? 'Reclamando...' : canClaim ? 'Reclamar Diaria' : 'Ya reclamaste hoy'}
        </button>
      </div>
    </div>
  );
}

