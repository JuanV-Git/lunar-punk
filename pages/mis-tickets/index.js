import { useState, useEffect } from 'react';
import { useWeb3 } from '../../context/Web3Context';
import TicketCard from '../../components/TicketCard';
import EmptyState from '../../components/TicketsEmptyState';
import styles from '../../styles/MyTickets.module.css';
import Navigation from '../../components/Navigation';

export default function MisTickets() {
  const { account, contract, eventNFT } = useWeb3();
  const [tickets, setTickets] = useState([]);
  const [upcomingTickets, setUpcomingTickets] = useState([]);
  const [pastTickets, setPastTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    if (account) {
      loadTickets();
    }
  }, [account, contract, eventNFT]);

  const loadTickets = async () => {
    setLoading(true);
    try {
      // Simular carga de tickets (en producción vendría del contrato NFT)
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Mock data - en producción esto vendría de EventNFT contract
      const mockTickets = [
        {
          id: 1,
          tokenId: '12345',
          eventId: 1,
          eventName: 'Lunar Rave 2024',
          eventDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 días
          eventLocation: 'Buenos Aires, Argentina',
          ticketType: 'VIP',
          price: 250,
          currency: 'LUNAR',
          purchaseDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
          status: 'active',
          qrCode: 'QR_CODE_12345',
          image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800',
          hasAudio: false
        },
        {
          id: 2,
          tokenId: '12346',
          eventId: 2,
          eventName: 'Techno Night - Underground',
          eventDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000), // 14 días atrás
          eventLocation: 'Córdoba, Argentina',
          ticketType: 'General',
          price: 75,
          currency: 'LUNAR',
          purchaseDate: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
          status: 'used',
          qrCode: 'QR_CODE_12346',
          image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800',
          hasAudio: true,
          audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
          audioTitle: 'Techno Night - Ambient Audio'
        },
        {
          id: 3,
          tokenId: '12347',
          eventId: 3,
          eventName: 'House Music Festival',
          eventDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000), // 21 días
          eventLocation: 'Rosario, Argentina',
          ticketType: 'Early Bird',
          price: 80,
          currency: 'LUNAR',
          purchaseDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
          status: 'active',
          qrCode: 'QR_CODE_12347',
          image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800',
          hasAudio: false
        },
        {
          id: 4,
          tokenId: '12348',
          eventId: 4,
          eventName: 'Trance Experience',
          eventDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 días atrás
          eventLocation: 'Mendoza, Argentina',
          ticketType: 'General',
          price: 90,
          currency: 'LUNAR',
          purchaseDate: new Date(Date.now() - 35 * 24 * 60 * 60 * 1000),
          status: 'used',
          qrCode: 'QR_CODE_12348',
          image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800',
          hasAudio: true,
          audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
          audioTitle: 'Trance Experience - Ambient Audio'
        }
      ];

      setTickets(mockTickets);

      // Separar por fecha
      const now = new Date();
      const upcoming = mockTickets.filter(ticket => new Date(ticket.eventDate) > now);
      const past = mockTickets.filter(ticket => new Date(ticket.eventDate) <= now);

      setUpcomingTickets(upcoming);
      setPastTickets(past);
    } catch (error) {
      console.error('Error cargando tickets:', error);
    } finally {
      setLoading(false);
    }
  };

  const getDisplayTickets = () => {
    switch (activeTab) {
      case 'upcoming':
        return upcomingTickets;
      case 'past':
        return pastTickets;
      default:
        return tickets;
    }
  };

  if (!account) {
    return (
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>🎫 Mis Tickets</h1>
          <p className={styles.subtitle}>Tus entradas y experiencias</p>
        </header>
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>🔐</div>
          <h2>Conecta tu Wallet</h2>
          <p>Conecta tu wallet para ver tus tickets comprados</p>
        </div>
        <Navigation />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <h1 className={styles.title}>🎫 Mis Tickets</h1>
          <p className={styles.subtitle}>Tus entradas y experiencias</p>
        </div>
      </header>

      <main className={styles.main}>
        {/* Tabs */}
        <div className={styles.tabs}>
          <button
            onClick={() => setActiveTab('all')}
            className={`${styles.tab} ${activeTab === 'all' ? styles.active : ''}`}
          >
            Todos ({tickets.length})
          </button>
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`${styles.tab} ${activeTab === 'upcoming' ? styles.active : ''}`}
          >
            Próximos ({upcomingTickets.length})
          </button>
          <button
            onClick={() => setActiveTab('past')}
            className={`${styles.tab} ${activeTab === 'past' ? styles.active : ''}`}
          >
            Pasados ({pastTickets.length})
          </button>
        </div>

        {/* Estados de carga */}
        {loading && (
          <div className={styles.stateContainer}>
            <div className={styles.loadingSpinner}></div>
            <p>Cargando tus tickets...</p>
          </div>
        )}

        {/* Estado vacío */}
        {!loading && getDisplayTickets().length === 0 && (
          <EmptyState tab={activeTab} />
        )}

        {/* Lista de tickets */}
        {!loading && getDisplayTickets().length > 0 && (
          <div className={styles.ticketsList}>
            {activeTab === 'all' && (
              <>
                {upcomingTickets.length > 0 && (
                  <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>
                      📅 Próximos Eventos ({upcomingTickets.length})
                    </h2>
                    <div className={styles.ticketsGrid}>
                      {upcomingTickets.map((ticket) => (
                        <TicketCard key={ticket.id} ticket={ticket} />
                      ))}
                    </div>
                  </div>
                )}

                {pastTickets.length > 0 && (
                  <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>
                      🌙 Eventos Pasados ({pastTickets.length})
                    </h2>
                    <div className={styles.ticketsGrid}>
                      {pastTickets.map((ticket) => (
                        <TicketCard key={ticket.id} ticket={ticket} />
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            {(activeTab === 'upcoming' || activeTab === 'past') && (
              <div className={styles.ticketsGrid}>
                {getDisplayTickets().map((ticket) => (
                  <TicketCard key={ticket.id} ticket={ticket} />
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      <Navigation />
    </div>
  );
}

