import styles from '../styles/TicketFilters.module.css';

const categories = [
  { id: 'all', label: '🎵 Todas', name: 'Todas' },
  { id: 'rave', label: '🔥 Rave', name: 'Rave' },
  { id: 'techno', label: '⚡ Techno', name: 'Techno' },
  { id: 'house', label: '🎧 House', name: 'House' },
  { id: 'trance', label: '✨ Trance', name: 'Trance' }
];

const dateFilters = [
  { id: 'all', label: 'Todas las fechas', name: 'Todas' },
  { id: 'this-week', label: 'Esta semana', name: 'Esta semana' },
  { id: 'this-month', label: 'Este mes', name: 'Este mes' },
  { id: 'next-month', label: 'Próximo mes', name: 'Próximo mes' }
];

const sortOptions = [
  { id: 'date', label: '📅 Por fecha', name: 'Fecha' },
  { id: 'price-asc', label: '💰 Precio: menor a mayor', name: 'Precio ascendente' },
  { id: 'price-desc', label: '💰 Precio: mayor a menor', name: 'Precio descendente' },
  { id: 'popularity', label: '🔥 Más populares', name: 'Popularidad' }
];

export default function TicketFilters({
  selectedCategory,
  selectedDate,
  sortBy,
  onCategoryChange,
  onDateChange,
  onSortChange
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
        <label className={styles.filterLabel}>Fecha</label>
        <div className={styles.filtersScroll}>
          {dateFilters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => onDateChange(filter.id)}
              className={`${styles.filterButton} ${
                selectedDate === filter.id ? styles.active : ''
              }`}
              aria-label={`Filtrar por ${filter.name}`}
              aria-pressed={selectedDate === filter.id}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.filterGroup}>
        <label className={styles.filterLabel}>Ordenar por</label>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className={styles.sortSelect}
          aria-label="Ordenar eventos"
        >
          {sortOptions.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

