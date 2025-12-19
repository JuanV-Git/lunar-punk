import styles from '../styles/NewsFilters.module.css';

const categories = [
  { id: 'all', label: '📰 Todas', name: 'Todas' },
  { id: 'eventos', label: '🎵 Eventos', name: 'Eventos' },
  { id: 'actualizaciones', label: '🔄 Actualizaciones', name: 'Actualizaciones' },
  { id: 'nft', label: '🖼️ NFTs', name: 'NFTs' },
  { id: 'tutoriales', label: '📚 Tutoriales', name: 'Tutoriales' }
];

export default function NewsFilters({ selectedCategory, onCategoryChange }) {
  return (
    <div className={styles.filtersContainer}>
      <div className={styles.filtersScroll}>
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`${styles.filterButton} ${
              selectedCategory === category.id ? styles.active : ''
            }`}
            aria-label={`Filtrar por ${category.name}`}
            aria-pressed={selectedCategory === category.id}
          >
            {category.label}
          </button>
        ))}
      </div>
    </div>
  );
}

