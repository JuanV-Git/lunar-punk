import Link from 'next/link';
import styles from '../styles/EventTicketCard.module.css';

export default function EventTicketCard({ event, availabilityStatus }) {
  const formatDate = (date) => {
    return new Intl.DateTimeFormat('es-ES', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(date));
  };

  const formatPrice = (price) => {
    return `${price} LUNAR`;
  };

  const getAvailabilityColor = () => {
    switch (availabilityStatus) {
      case 'low':
        return '#ff4444';
      case 'medium':
        return '#ffaa00';
      default:
        return '#4ade80';
    }
  };

  const getAvailabilityText = () => {
    switch (availabilityStatus) {
      case 'low':
        return 'Pocas disponibles';
      case 'medium':
        return 'Disponibilidad limitada';
      default:
        return 'Disponible';
    }
  };

  const ticketsRemaining = event.ticketsAvailable - event.ticketsSold;
  const percentageSold = ((event.ticketsSold / (event.ticketsAvailable + event.ticketsSold)) * 100).toFixed(0);

  return (
    <Link href={`/tickets/${event.id}`} className={styles.card}>
      {event.isPromoted && (
        <div className={styles.promoBadge}>
          {event.promoText || '🔥 Promoción Especial'}
        </div>
      )}

      <div className={styles.imageContainer}>
        <img src={event.image} alt={event.name} className={styles.image} loading="lazy" />
        <div className={styles.overlay}>
          <div className={styles.availabilityBadge} style={{ backgroundColor: getAvailabilityColor() }}>
            {getAvailabilityText()}
          </div>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.header}>
          <h3 className={styles.title}>{event.name}</h3>
          <div className={styles.priceTag}>
            <span className={styles.priceLabel}>Desde</span>
            <span className={styles.price}>{formatPrice(event.price)}</span>
          </div>
        </div>

        <p className={styles.description}>{event.description}</p>

        <div className={styles.meta}>
          <div className={styles.metaItem}>
            <span className={styles.metaIcon}>📅</span>
            <span className={styles.metaText}>{formatDate(event.date)}</span>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaIcon}>📍</span>
            <span className={styles.metaText}>{event.location}</span>
          </div>
        </div>

        <div className={styles.footer}>
          <div className={styles.stockInfo}>
            <div className={styles.stockBar}>
              <div
                className={styles.stockBarFill}
                style={{
                  width: `${percentageSold}%`,
                  backgroundColor: getAvailabilityColor()
                }}
              />
            </div>
            <span className={styles.stockText}>
              {ticketsRemaining} disponibles ({percentageSold}% vendido)
            </span>
          </div>
          <button className={styles.buyButton}>
            Ver Tickets →
          </button>
        </div>
      </div>
    </Link>
  );
}

