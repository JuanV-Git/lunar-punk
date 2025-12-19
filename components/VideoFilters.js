import styles from '../styles/VideoFilters.module.css';

const categories = [
  { id: 'all', label: '📺 Todas', name: 'Todas' },
  { id: 'aftermovies', label: '🎬 Aftermovies', name: 'Aftermovies' },
  { id: 'live', label: '🔴 En Vivo', name: 'En Vivo' },
  { id: 'tutorials', label: '📚 Tutoriales', name: 'Tutoriales' },
  { id: 'behind-scenes', label: '🎥 Behind Scenes', name: 'Behind Scenes' },
  { id: 'highlights', label: '⭐ Destacados', name: 'Destacados' }
];

const statuses = [
  { id: 'all', label: 'Todos', name: 'Todos' },
  { id: 'live', label: '🔴 En Vivo', name: 'En Vivo' },
  { id: 'recorded', label: '📹 Grabados', name: 'Grabados' }
];

export default function VideoFilters({
  selectedCategory,
  selectedStatus,
  onCategoryChange,
  onStatusChange
}) {
  return (
    <div className={styles.filtersContainer}>
      <div className={styles.filterGroup}>
        <label className={styles.filterLabel}>Categoría</label>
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

      <div className={styles.filterGroup}>
        <label className={styles.filterLabel}>Estado</label>
        <div className={styles.filtersScroll}>
          {statuses.map((status) => (
            <button
              key={status.id}
              onClick={() => onStatusChange(status.id)}
              className={`${styles.filterButton} ${
                selectedStatus === status.id ? styles.active : ''
              }`}
              aria-label={`Filtrar por ${status.name}`}
              aria-pressed={selectedStatus === status.id}
            >
              {status.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

