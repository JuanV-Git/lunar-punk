import { useState } from 'react';
import styles from '../styles/TicketSearch.module.css';

export default function TicketSearch({ value, onChange, onClear }) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className={`${styles.searchContainer} ${isFocused ? styles.focused : ''}`}>
      <div className={styles.searchIcon}>🔍</div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder="Buscar eventos, ubicaciones..."
        className={styles.searchInput}
        aria-label="Buscar eventos"
      />
      {value && (
        <button
          onClick={onClear}
          className={styles.clearButton}
          aria-label="Limpiar búsqueda"
        >
          ✕
        </button>
      )}
    </div>
  );
}

