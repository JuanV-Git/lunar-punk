import { useState, useEffect } from 'react';
import { useWeb3 } from '../context/Web3Context';
import EventCard from '../components/EventCard';
import EnergyDisplay from '../components/EnergyDisplay';
import CreateEventModal from '../components/CreateEventModal';
import Navigation from '../components/Navigation';
import styles from '../styles/Home.module.css';

export default function Home() {
  const { account, connectWallet, disconnectWallet, contract, loading } = useWeb3();
  const [events, setEvents] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    if (contract && account) {
      loadEvents();
    }
  }, [contract, account, refreshKey]);

  const loadEvents = async () => {
    try {
      if (contract) {
        const activeEvents = await contract.getActiveEvents();
        setEvents(activeEvents);
      }
    } catch (error) {
      console.error('Error cargando eventos:', error);
    }
  };

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <h1 className={styles.title}>🌙 Lunar Punk</h1>
          <p className={styles.subtitle}>Energía Lunar para Eventos de Música Electrónica</p>
        </div>
        <div className={styles.walletSection}>
          {account ? (
            <div className={styles.walletInfo}>
              <span className={styles.account}>{account.slice(0, 6)}...{account.slice(-4)}</span>
              <button onClick={disconnectWallet} className={styles.disconnectBtn}>
                Desconectar
              </button>
            </div>
          ) : (
            <button onClick={connectWallet} className={styles.connectBtn} disabled={loading}>
              {loading ? 'Conectando...' : 'Conectar Wallet'}
            </button>
          )}
        </div>
      </header>

      <main className={styles.main}>
        {account && <EnergyDisplay onRefresh={handleRefresh} />}

        <div className={styles.eventsSection}>
          <div className={styles.sectionHeader}>
            <h2>Eventos Disponibles</h2>
            {account && (
              <button 
                onClick={() => setShowCreateModal(true)} 
                className={styles.createEventBtn}
              >
                + Crear Evento
              </button>
            )}
          </div>

          {loading ? (
            <div className={styles.loading}>Cargando eventos...</div>
          ) : events.length === 0 ? (
            <div className={styles.emptyState}>
              <p>No hay eventos disponibles en este momento</p>
              {account && (
                <button 
                  onClick={() => setShowCreateModal(true)} 
                  className={styles.createEventBtn}
                >
                  Crear el primer evento
                </button>
              )}
            </div>
          ) : (
            <div className={styles.eventsGrid}>
              {events.map((event) => (
                <EventCard 
                  key={event.id.toString()} 
                  event={event} 
                  onPurchase={handleRefresh}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {showCreateModal && (
        <CreateEventModal 
          onClose={() => setShowCreateModal(false)} 
          onSuccess={() => {
            setShowCreateModal(false);
            handleRefresh();
          }}
        />
      )}

      <Navigation />
    </div>
  );
}

