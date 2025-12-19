import styles from '../styles/EventHeader.module.css';

export default function EventHeader({ event }) {
  const formatDate = (date) => {
    return new Intl.DateTimeFormat('es-ES', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(date));
  };

  return (
    <div className={styles.container}>
      {event.isPromoted && (
        <div className={styles.promoBanner}>
          {event.promoText || '🔥 Promoción Especial'}
        </div>
      )}

      <div className={styles.imageContainer}>
        <img src={event.image} alt={event.name} className={styles.image} />
      </div>

      <div className={styles.content}>
        <h1 className={styles.title}>{event.name}</h1>
        <p className={styles.description}>{event.description}</p>

        <div className={styles.details}>
          <div className={styles.detailItem}>
            <span className={styles.detailIcon}>📅</span>
            <div>
              <div className={styles.detailLabel}>Fecha y Hora</div>
              <div className={styles.detailValue}>{formatDate(event.date)}</div>
            </div>
          </div>
          <div className={styles.detailItem}>
            <span className={styles.detailIcon}>📍</span>
            <div>
              <div className={styles.detailLabel}>Ubicación</div>
              <div className={styles.detailValue}>{event.location}</div>
              {event.address && (
                <div className={styles.detailSubValue}>{event.address}</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

