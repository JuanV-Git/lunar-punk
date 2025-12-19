import { useState, useEffect } from 'react';
import { useWeb3 } from '../../context/Web3Context';
import EventTicketCard from '../../components/EventTicketCard';
import TicketFilters from '../../components/TicketFilters';
import TicketSearch from '../../components/TicketSearch';
import PromoBanner from '../../components/PromoBanner';
import styles from '../../styles/Tickets.module.css';
import Navigation from '../../components/Navigation';

export default function Tickets() {
  const { account, contract } = useWeb3();
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDate, setSelectedDate] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('date');

  // Cargar eventos al montar
  useEffect(() => {
    loadEvents();
  }, [contract, account]);

  // Filtrar eventos cuando cambian los filtros
  useEffect(() => {
    filterEvents();
  }, [events, selectedCategory, selectedDate, searchQuery, sortBy]);

  const loadEvents = async () => {
    setLoading(true);
    try {
      // Cargar eventos desde el contrato si está disponible
      let contractEvents = [];
      if (contract) {
        try {
          contractEvents = await contract.getActiveEvents();
        } catch (error) {
          console.error('Error cargando eventos del contrato:', error);
        }
      }

      // Combinar con eventos mock para demostración
      const mockEvents = [
        {
          id: 1,
          name: 'Lunar Rave 2024',
          description: 'El evento más esperado del año con los mejores DJs internacionales',
          date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 días
          location: 'Buenos Aires, Argentina',
          image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800',
          category: 'rave',
          price: 100,
          currency: 'LUNAR',
          ticketsAvailable: 450,
          ticketsSold: 50,
          isPromoted: true,
          promoText: '🔥 Últimas 50 entradas con 20% descuento'
        },
        {
          id: 2,
          name: 'Techno Night - Underground',
          description: 'Noche de techno puro en un ambiente íntimo y exclusivo',
          date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 días
          location: 'Córdoba, Argentina',
          image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800',
          category: 'techno',
          price: 75,
          currency: 'LUNAR',
          ticketsAvailable: 200,
          ticketsSold: 120,
          isPromoted: false
        },
        {
          id: 3,
          name: 'House Music Festival',
          description: 'Festival de house music con múltiples escenarios y artistas',
          date: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000), // 21 días
          location: 'Rosario, Argentina',
          image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800',
          category: 'house',
          price: 150,
          currency: 'LUNAR',
          ticketsAvailable: 800,
          ticketsSold: 200,
          isPromoted: true,
          promoText: '🎉 Early Bird: 30% OFF hasta mañana'
        },
        {
          id: 4,
          name: 'Trance Experience',
          description: 'Viaje musical a través del trance más puro',
          date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 días
          location: 'Mendoza, Argentina',
          image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800',
          category: 'trance',
          price: 90,
          currency: 'LUNAR',
          ticketsAvailable: 300,
          ticketsSold: 150,
          isPromoted: false
        }
      ];

      // Combinar eventos del contrato con mock (en producción solo del contrato)
      const allEvents = [...contractEvents, ...mockEvents];
      setEvents(allEvents);
    } catch (error) {
      console.error('Error cargando eventos:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterEvents = () => {
    let filtered = [...events];

    // Filtrar por categoría
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(event => event.category === selectedCategory);
    }

    // Filtrar por fecha
    if (selectedDate !== 'all') {
      const now = new Date();
      filtered = filtered.filter(event => {
        const eventDate = new Date(event.date);
        const daysDiff = Math.floor((eventDate - now) / (1000 * 60 * 60 * 24));
        
        switch (selectedDate) {
          case 'this-week':
            return daysDiff >= 0 && daysDiff <= 7;
          case 'this-month':
            return daysDiff >= 0 && daysDiff <= 30;
          case 'next-month':
            return daysDiff > 30 && daysDiff <= 60;
          default:
            return true;
        }
      });
    }

    // Filtrar por búsqueda
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(event =>
        event.name.toLowerCase().includes(query) ||
        event.description.toLowerCase().includes(query) ||
        event.location.toLowerCase().includes(query)
      );
    }

    // Ordenar
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(a.date) - new Date(b.date);
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'popularity':
          return b.ticketsSold - a.ticketsSold;
        default:
          return 0;
      }
    });

    setFilteredEvents(filtered);
  };

  const getAvailabilityStatus = (event) => {
    const percentage = (event.ticketsSold / (event.ticketsAvailable + event.ticketsSold)) * 100;
    if (percentage >= 90) return 'low';
    if (percentage >= 70) return 'medium';
    return 'high';
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <h1 className={styles.title}>🎫 Tickets</h1>
          <p className={styles.subtitle}>Compra tus entradas con energía lunar</p>
        </div>
      </header>

      <main className={styles.main}>
        {/* Banner promocional */}
        <PromoBanner />

        {/* Barra de búsqueda */}
        <TicketSearch
          value={searchQuery}
          onChange={setSearchQuery}
          onClear={() => setSearchQuery('')}
        />

        {/* Filtros y ordenamiento */}
        <div className={styles.filtersSection}>
          <TicketFilters
            selectedCategory={selectedCategory}
            selectedDate={selectedDate}
            sortBy={sortBy}
            onCategoryChange={setSelectedCategory}
            onDateChange={setSelectedDate}
            onSortChange={setSortBy}
          />
        </div>

        {/* Estados de carga */}
        {loading && (
          <div className={styles.stateContainer}>
            <div className={styles.loadingSpinner}></div>
            <p>Cargando eventos...</p>
          </div>
        )}

        {/* Estado vacío */}
        {!loading && filteredEvents.length === 0 && (
          <div className={styles.stateContainer}>
            <div className={styles.emptyIcon}>🎫</div>
            <p>No se encontraron eventos</p>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className={styles.clearSearchBtn}
              >
                Limpiar búsqueda
              </button>
            )}
          </div>
        )}

        {/* Lista de eventos */}
        {!loading && filteredEvents.length > 0 && (
          <div className={styles.eventsGrid}>
            {filteredEvents.map((event) => (
              <EventTicketCard
                key={event.id}
                event={event}
                availabilityStatus={getAvailabilityStatus(event)}
              />
            ))}
          </div>
        )}
      </main>

      <Navigation />
    </div>
  );
}

