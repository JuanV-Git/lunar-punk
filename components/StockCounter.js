import styles from '../styles/StockCounter.module.css';

export default function StockCounter({ totalItems, availableTickets }) {
  const isLowStock = availableTickets <= 10 && availableTickets > 0;
  const isVeryLowStock = availableTickets <= 5 && availableTickets > 0;

  if (totalItems === 0) return null;

  return (
    <div className={styles.container}>
      {isVeryLowStock ? (
        <div className={styles.urgentWarning}>
          ⚠️ ¡Solo quedan {availableTickets} tickets disponibles después de tu selección!
        </div>
      ) : isLowStock ? (
        <div className={styles.warning}>
          ⚠️ Quedan {availableTickets} tickets disponibles
        </div>
      ) : (
        <div className={styles.info}>
          ✓ {availableTickets} tickets disponibles
        </div>
      )}
    </div>
  );
}

