import styles from '../styles/ConnectionStatus.module.css';

export default function ConnectionStatus({ isOnline }) {
  if (isOnline) return null;

  return (
    <div className={styles.statusBadge} title="Sin conexión a internet">
      <span className={styles.statusIcon}>⚠️</span>
      <span className={styles.statusText}>Sin conexión</span>
    </div>
  );
}

