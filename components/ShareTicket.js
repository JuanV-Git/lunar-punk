import { useState } from 'react';
import styles from '../styles/ShareTicket.module.css';

export default function ShareTicket({ ticket, onClose }) {
  const [copied, setCopied] = useState(false);

  const shareUrl = `${window.location.origin}/mis-tickets/${ticket.id}`;
  const shareText = `¡Mira mi ticket para ${ticket.eventName}! 🎫`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Error copiando:', error);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Ticket: ${ticket.eventName}`,
          text: shareText,
          url: shareUrl
        });
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Error compartiendo:', error);
        }
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2>Compartir Ticket</h2>
          <button onClick={onClose} className={styles.closeButton}>×</button>
        </div>

        <div className={styles.content}>
          <div className={styles.ticketPreview}>
            <img src={ticket.image} alt={ticket.eventName} />
            <div className={styles.ticketInfo}>
              <h3>{ticket.eventName}</h3>
              <p>{new Date(ticket.eventDate).toLocaleDateString('es-ES')}</p>
            </div>
          </div>

          <div className={styles.shareOptions}>
            <button onClick={handleShare} className={styles.shareButton}>
              📤 Compartir
            </button>
            <button onClick={handleCopy} className={styles.copyButton}>
              {copied ? '✓ Copiado' : '📋 Copiar enlace'}
            </button>
          </div>

          <div className={styles.urlContainer}>
            <input
              type="text"
              value={shareUrl}
              readOnly
              className={styles.urlInput}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

