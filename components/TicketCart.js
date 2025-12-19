import { useState } from 'react';
import styles from '../styles/TicketCart.module.css';

export default function TicketCart({
  event,
  selectedTickets,
  ticketOptions,
  totalPrice,
  onClose,
  onCheckout
}) {
  const [isProcessing, setIsProcessing] = useState(false);

  const getTotalItems = () => {
    return Object.values(selectedTickets).reduce((sum, qty) => sum + qty, 0);
  };

  const handleCheckout = async () => {
    setIsProcessing(true);
    // Simular procesamiento
    await new Promise(resolve => setTimeout(resolve, 500));
    setIsProcessing(false);
    onCheckout();
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2>Carrito de Compras</h2>
          <button onClick={onClose} className={styles.closeButton}>×</button>
        </div>

        <div className={styles.content}>
          <div className={styles.eventInfo}>
            <h3>{event.name}</h3>
            <p>{new Date(event.date).toLocaleDateString('es-ES')}</p>
          </div>

          <div className={styles.ticketsList}>
            {Object.entries(selectedTickets).map(([ticketId, quantity]) => {
              const ticket = ticketOptions.find(t => t.id === ticketId);
              if (!ticket) return null;
              return (
                <div key={ticketId} className={styles.ticketItem}>
                  <div className={styles.ticketInfo}>
                    <span className={styles.ticketName}>{ticket.name}</span>
                    <span className={styles.ticketQuantity}>x{quantity}</span>
                  </div>
                  <span className={styles.ticketPrice}>
                    {(ticket.price * quantity).toFixed(2)} LUNAR
                  </span>
                </div>
              );
            })}
          </div>

          <div className={styles.summary}>
            <div className={styles.summaryRow}>
              <span>Subtotal:</span>
              <span>{totalPrice.toFixed(2)} LUNAR</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Total de items:</span>
              <span>{getTotalItems()}</span>
            </div>
            <div className={styles.summaryTotal}>
              <span>Total a pagar:</span>
              <span className={styles.totalAmount}>{totalPrice.toFixed(2)} LUNAR</span>
            </div>
          </div>
        </div>

        <div className={styles.footer}>
          <button onClick={onClose} className={styles.cancelButton}>
            Seguir comprando
          </button>
          <button
            onClick={handleCheckout}
            className={styles.checkoutButton}
            disabled={isProcessing}
          >
            {isProcessing ? 'Procesando...' : 'Proceder al Pago'}
          </button>
        </div>
      </div>
    </div>
  );
}

