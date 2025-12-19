import Link from 'next/link';
import styles from '../styles/TicketCard.module.css';

export default function TicketCard({ ticket }) {
  const formatDate = (date) => {
    return new Intl.DateTimeFormat('es-ES', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(date));
  };

  const isPastEvent = new Date(ticket.eventDate) <= new Date();
  const daysUntil = Math.floor((new Date(ticket.eventDate) - new Date()) / (1000 * 60 * 60 * 24));

  return (
    <Link href={`/mis-tickets/${ticket.id}`} className={styles.card}>
      <div className={`${styles.imageContainer} ${isPastEvent ? styles.pastEvent : ''}`}>
        <img src={ticket.image} alt={ticket.eventName} className={styles.image} loading="lazy" />
        {isPastEvent && (
          <div className={styles.pastEventOverlay}>
            <span className={styles.pastEventBadge}>🌙 Pasado</span>
          </div>
        )}
        {!isPastEvent && daysUntil <= 7 && (
          <div className={styles.soonBadge}>
            ⏰ Próximamente
          </div>
        )}
      </div>

      <div className={styles.content}>
        <div className={styles.header}>
          <h3 className={styles.title}>{ticket.eventName}</h3>
          <span className={`${styles.status} ${styles[ticket.status]}`}>
            {ticket.status === 'active' ? '✅' : '✓'}
          </span>
        </div>

        <div className={styles.meta}>
          <div className={styles.metaItem}>
            <span className={styles.metaIcon}>📅</span>
            <span className={styles.metaText}>{formatDate(ticket.eventDate)}</span>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaIcon}>📍</span>
            <span className={styles.metaText}>{ticket.eventLocation}</span>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaIcon}>🎫</span>
            <span className={styles.metaText}>{ticket.ticketType}</span>
          </div>
        </div>

        {isPastEvent && ticket.hasAudio && (
          <div className={styles.audioIndicator}>
            🎵 Audio disponible
          </div>
        )}

        {!isPastEvent && (
          <div className={styles.countdown}>
            {daysUntil > 0 ? (
              <span>En {daysUntil} día{daysUntil > 1 ? 's' : ''}</span>
            ) : (
              <span>¡Hoy!</span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}

