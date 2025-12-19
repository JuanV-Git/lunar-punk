import { useState } from 'react';
import styles from '../styles/VideoSearch.module.css';

export default function VideoSearch({ value, onChange, onClear }) {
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
        placeholder="Buscar videos..."
        className={styles.searchInput}
        aria-label="Buscar videos"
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

