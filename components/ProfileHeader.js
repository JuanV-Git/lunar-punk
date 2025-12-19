import { useWeb3 } from '../context/Web3Context';
import styles from '../styles/ProfileHeader.module.css';

export default function ProfileHeader({ account }) {
  const formatAddress = (address) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <div className={styles.container}>
      <div className={styles.avatar}>
        <span className={styles.avatarIcon}>👤</span>
      </div>
      <div className={styles.info}>
        <h2 className={styles.name}>Usuario Lunar</h2>
        <p className={styles.address}>{formatAddress(account)}</p>
        <div className={styles.badges}>
          <span className={styles.badge}>🌙 Miembro</span>
          <span className={styles.badge}>⭐ Coleccionista</span>
        </div>
      </div>
    </div>
  );
}

