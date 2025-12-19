import { useState, useEffect } from 'react';
import { useWeb3 } from '../context/Web3Context';
import { ethers } from 'ethers';
import styles from '../styles/EventCard.module.css';

export default function EventCard({ event, onPurchase }) {
  const { account, contract, lunarTokenContract } = useWeb3();
  const [purchasing, setPurchasing] = useState(false);
  const [hasTicket, setHasTicket] = useState(false);
  const [canClaimReward, setCanClaimReward] = useState(false);

  useEffect(() => {
    if (contract && account && event) {
      checkTicketStatus();
    }
  }, [contract, account, event]);

  const checkTicketStatus = async () => {
    try {
      // Verificar si el usuario tiene ticket (simplificado - en producción usar EventNFT)
      const eventDate = new Date(Number(event.date) * 1000);
      const now = new Date();
      setCanClaimReward(now >= eventDate);
    } catch (error) {
      console.error('Error verificando ticket:', error);
    }
  };

  const purchaseTicket = async () => {
    if (!contract || !account) {
      alert('Por favor conecta tu wallet primero');
      return;
    }

    setPurchasing(true);
    try {
      const tx = await contract.purchaseTicket(event.id);
      await tx.wait();
      alert('¡Entrada comprada exitosamente!');
      setHasTicket(true);
      if (onPurchase) onPurchase();
    } catch (error) {
      console.error('Error comprando entrada:', error);
      if (error.message.includes('No tienes suficiente energia')) {
        alert('No tienes suficiente energía lunar. Reclama tu energía diaria o asiste a eventos.');
      } else {
        alert('Error al comprar la entrada. Verifica que tengas suficiente energía lunar.');
      }
    } finally {
      setPurchasing(false);
    }
  };

  const confirmAttendance = async () => {
    if (!contract || !account) return;

    setPurchasing(true);
    try {
      const tx = await contract.confirmAttendance(event.id);
      await tx.wait();
      alert('¡Asistencia confirmada! Has recibido 500 LUNAR de recompensa.');
      if (onPurchase) onPurchase();
    } catch (error) {
      console.error('Error confirmando asistencia:', error);
      alert('Error al confirmar asistencia.');
    } finally {
      setPurchasing(false);
    }
  };

  const eventDate = new Date(Number(event.date) * 1000);
  const isPast = eventDate < new Date();
  const priceFormatted = ethers.formatEther(event.price || '0');

  return (
    <div className={styles.eventCard}>
      <div className={styles.eventImage}>
        {event.imageURI ? (
          <img src={event.imageURI} alt={event.name} />
        ) : (
          <div className={styles.placeholderImage}>🎵</div>
        )}
      </div>
      <div className={styles.eventContent}>
        <h3 className={styles.eventName}>{event.name}</h3>
        <p className={styles.eventDescription}>{event.description}</p>
        <div className={styles.eventDetails}>
          <div className={styles.detail}>
            <span className={styles.label}>📅 Fecha:</span>
            <span>{eventDate.toLocaleDateString()}</span>
          </div>
          <div className={styles.detail}>
            <span className={styles.label}>📍 Ubicación:</span>
            <span>{event.location || 'TBA'}</span>
          </div>
          <div className={styles.detail}>
            <span className={styles.label}>💰 Precio:</span>
            <span>{priceFormatted} LUNAR</span>
          </div>
          <div className={styles.detail}>
            <span className={styles.label}>🎫 Tickets:</span>
            <span>{event.ticketsSold.toString()} / {event.maxTickets.toString()}</span>
          </div>
        </div>
        {account && (
          <div className={styles.eventActions}>
            {!isPast && !hasTicket && (
              <button
                onClick={purchaseTicket}
                disabled={purchasing || event.ticketsSold >= event.maxTickets}
                className={styles.purchaseBtn}
              >
                {purchasing ? 'Comprando...' : 'Comprar Entrada'}
              </button>
            )}
            {isPast && hasTicket && canClaimReward && (
              <button
                onClick={confirmAttendance}
                disabled={purchasing}
                className={styles.claimBtn}
              >
                {purchasing ? 'Confirmando...' : 'Confirmar Asistencia'}
              </button>
            )}
            {hasTicket && !isPast && (
              <div className={styles.ticketStatus}>✅ Tienes entrada</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

