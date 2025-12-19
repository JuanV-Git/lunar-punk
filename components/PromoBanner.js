import { useState } from 'react';
import styles from '../styles/PromoBanner.module.css';

export default function PromoBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className={styles.banner}>
      <div className={styles.content}>
        <span className={styles.icon}>🎉</span>
        <div className={styles.text}>
          <strong>Oferta Especial:</strong> Compra 2 tickets y obtén 10% de descuento adicional
        </div>
      </div>
      <button
        onClick={() => setIsVisible(false)}
        className={styles.closeButton}
        aria-label="Cerrar banner"
      >
        ×
      </button>
    </div>
  );
}

