import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useWeb3 } from '../../context/Web3Context';
import QRCode from 'qrcode.react';
import AudioAmbiencePlayer from '../../components/AudioAmbiencePlayer';
import ShareTicket from '../../components/ShareTicket';
import styles from '../../styles/MyTicketDetail.module.css';
import Navigation from '../../components/Navigation';

export default function TicketDetail() {
  const router = useRouter();
  const { id } = router.query;
  const { account } = useWeb3();
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAudioPlayer, setShowAudioPlayer] = useState(false);
  const [showShare, setShowShare] = useState(false);

  useEffect(() => {
    if (id) {
      loadTicket();
    }
  }, [id]);

  const loadTicket = async () => {
    setLoading(true);
    try {
      // Simular carga (en producción vendría del contrato NFT)
      await new Promise(resolve => setTimeout(resolve, 800));

      // Mock data
      const mockTickets = {
        1: {
          id: 1,
          tokenId: '12345',
          eventId: 1,
          eventName: 'Lunar Rave 2024',
          eventDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          eventLocation: 'Buenos Aires, Argentina',
          eventAddress: 'Av. Corrientes 1234, CABA',
          ticketType: 'VIP',
          price: 250,
          currency: 'LUNAR',
          purchaseDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
          status: 'active',
          qrCode: 'LP-2024-12345-VIP',
          image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800',
          hasAudio: false
        },
        2: {
          id: 2,
          tokenId: '12346',
          eventId: 2,
          eventName: 'Techno Night - Underground',
          eventDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
          eventLocation: 'Córdoba, Argentina',
          eventAddress: 'Av. Colón 567',
          ticketType: 'General',
          price: 75,
          currency: 'LUNAR',
          purchaseDate: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
          status: 'used',
          qrCode: 'LP-2024-12346-GEN',
          image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800',
          hasAudio: true,
          audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
          audioTitle: 'Techno Night - Ambient Audio',
          audioDescription: 'Revive la energía de esa noche inolvidable'
        }
      };

      const ticketData = mockTickets[id];
      if (!ticketData) {
        setTicket(null);
      } else {
        setTicket(ticketData);
      }
    } catch (error) {
      console.error('Error cargando ticket:', error);
    } finally {
      setLoading(false);
    }
  };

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

  const isPastEvent = ticket && new Date(ticket.eventDate) <= new Date();

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loadingContainer}>
          <div className={styles.loadingSpinner}></div>
          <p>Cargando ticket...</p>
        </div>
        <Navigation />
      </div>
    );
  }

  if (!ticket) {
    return (
      <div className={styles.container}>
        <div className={styles.errorContainer}>
          <div className={styles.errorIcon}>❌</div>
          <p>Ticket no encontrado</p>
          <button onClick={() => router.push('/mis-tickets')} className={styles.backButton}>
            Volver a Mis Tickets
          </button>
        </div>
        <Navigation />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <button onClick={() => router.push('/mis-tickets')} className={styles.backButton}>
          ← Volver
        </button>
        <h1 className={styles.headerTitle}>Detalle del Ticket</h1>
      </header>

      <main className={styles.main}>
        {/* Imagen del evento */}
        <div className={styles.eventImage}>
          <img src={ticket.image} alt={ticket.eventName} />
          {isPastEvent && (
            <div className={styles.pastEventOverlay}>
              <span className={styles.pastEventBadge}>🌙 Evento Pasado</span>
            </div>
          )}
        </div>

        {/* Información del evento */}
        <div className={styles.eventInfo}>
          <h1 className={styles.eventName}>{ticket.eventName}</h1>
          <div className={styles.eventDetails}>
            <div className={styles.detailItem}>
              <span className={styles.detailIcon}>📅</span>
              <div>
                <div className={styles.detailLabel}>Fecha del Evento</div>
                <div className={styles.detailValue}>{formatDate(ticket.eventDate)}</div>
              </div>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailIcon}>📍</span>
              <div>
                <div className={styles.detailLabel}>Ubicación</div>
                <div className={styles.detailValue}>{ticket.eventLocation}</div>
                {ticket.eventAddress && (
                  <div className={styles.detailSubValue}>{ticket.eventAddress}</div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Información del ticket */}
        <div className={styles.ticketInfo}>
          <h2>Información del Ticket</h2>
          <div className={styles.ticketDetails}>
            <div className={styles.ticketDetailRow}>
              <span className={styles.ticketLabel}>Tipo:</span>
              <span className={styles.ticketValue}>{ticket.ticketType}</span>
            </div>
            <div className={styles.ticketDetailRow}>
              <span className={styles.ticketLabel}>Código:</span>
              <span className={styles.ticketValue}>{ticket.qrCode}</span>
            </div>
            <div className={styles.ticketDetailRow}>
              <span className={styles.ticketLabel}>Token ID:</span>
              <span className={styles.ticketValue}>#{ticket.tokenId}</span>
            </div>
            <div className={styles.ticketDetailRow}>
              <span className={styles.ticketLabel}>Estado:</span>
              <span className={`${styles.ticketValue} ${styles[ticket.status]}`}>
                {ticket.status === 'active' ? '✅ Activo' : '✓ Usado'}
              </span>
            </div>
            <div className={styles.ticketDetailRow}>
              <span className={styles.ticketLabel}>Comprado:</span>
              <span className={styles.ticketValue}>{formatDate(ticket.purchaseDate)}</span>
            </div>
            <div className={styles.ticketDetailRow}>
              <span className={styles.ticketLabel}>Precio:</span>
              <span className={styles.ticketValue}>{ticket.price} {ticket.currency}</span>
            </div>
          </div>
        </div>

        {/* QR Code */}
        {ticket.status === 'active' && (
          <div className={styles.qrSection}>
            <h2>Tu Código QR</h2>
            <p className={styles.qrDescription}>
              Muestra este código al ingresar al evento
            </p>
            <div className={styles.qrContainer}>
              <QRCode
                value={ticket.qrCode}
                size={200}
                level="H"
                includeMargin={true}
                fgColor="#000000"
                bgColor="#ffffff"
              />
            </div>
            <p className={styles.qrCode}>{ticket.qrCode}</p>
          </div>
        )}

        {/* Audio de Ambiencia para eventos pasados */}
        {isPastEvent && ticket.hasAudio && (
          <div className={styles.audioSection}>
            <div className={styles.audioHeader}>
              <div className={styles.audioIcon}>🎵</div>
              <div>
                <h2>Audio de Ambiencia</h2>
                <p className={styles.audioDescription}>
                  Revive los momentos especiales de este evento
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowAudioPlayer(true)}
              className={styles.audioButton}
            >
              🎧 Escuchar Audio de Ambiencia
            </button>
          </div>
        )}

        {/* Acciones */}
        <div className={styles.actions}>
          <button
            onClick={() => setShowShare(true)}
            className={styles.shareButton}
          >
            📤 Compartir Ticket
          </button>
          {ticket.status === 'active' && (
            <button
              onClick={() => window.print()}
              className={styles.printButton}
            >
              🖨️ Imprimir
            </button>
          )}
        </div>
      </main>

      {/* Audio Player Modal */}
      {showAudioPlayer && ticket.hasAudio && (
        <AudioAmbiencePlayer
          ticket={ticket}
          onClose={() => setShowAudioPlayer(false)}
        />
      )}

      {/* Share Modal */}
      {showShare && (
        <ShareTicket
          ticket={ticket}
          onClose={() => setShowShare(false)}
        />
      )}

      <Navigation />
    </div>
  );
}

