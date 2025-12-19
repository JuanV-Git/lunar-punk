import { useState, useEffect, useRef } from 'react';
import { useWeb3 } from '../../context/Web3Context';
import NewsCard from '../../components/NewsCard';
import NewsFilters from '../../components/NewsFilters';
import NewsSearch from '../../components/NewsSearch';
import NotificationSettings from '../../components/NotificationSettings';
import Navigation from '../../components/Navigation';
import styles from '../../styles/News.module.css';

export default function Noticias() {
  const { account } = useWeb3();
  const [news, setNews] = useState([]);
  const [filteredNews, setFilteredNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [pullStart, setPullStart] = useState(0);
  const [pullDistance, setPullDistance] = useState(0);
  const containerRef = useRef(null);

  // Cargar noticias al montar
  useEffect(() => {
    loadNews();
  }, []);

  // Filtrar noticias cuando cambian los filtros
  useEffect(() => {
    filterNews();
  }, [news, selectedCategory, searchQuery]);

  const loadNews = async () => {
    setLoading(true);
    setError(null);
    try {
      // Simular carga de noticias (en producción vendría de un contrato o API)
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockNews = [
        {
          id: 1,
          title: 'Nuevo Evento: Lunar Rave 2024',
          summary: 'El evento más esperado del año ya está disponible. Compra tus entradas con energía lunar.',
          content: 'Lunar Rave 2024 promete ser una experiencia única con los mejores DJs del mundo. El evento se llevará a cabo el próximo mes y las entradas ya están disponibles en la plataforma. Usa tu energía lunar para adquirir tu entrada y forma parte de esta experiencia inolvidable.',
          category: 'eventos',
          image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800',
          date: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 horas atrás
          author: 'Lunar Punk Team',
          featured: true
        },
        {
          id: 2,
          title: 'Sistema de Recompensas Actualizado',
          summary: 'Ahora puedes ganar más energía lunar confirmando tu asistencia a eventos.',
          content: 'Hemos actualizado nuestro sistema de recompensas. Ahora, cuando confirmes tu asistencia a un evento, recibirás 500 LUNAR adicionales. Además, puedes reclamar 100 LUNAR diariamente. ¡Aprovecha estas oportunidades!',
          category: 'actualizaciones',
          image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800',
          date: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 horas atrás
          author: 'Lunar Punk Team',
          featured: false
        },
        {
          id: 3,
          title: 'NFTs de Entradas: Colecciona tus Experiencias',
          summary: 'Cada entrada que compres es un NFT único y coleccionable.',
          content: 'En Lunar Punk, cada entrada que adquieres se convierte en un NFT único en la blockchain. Estos NFTs no solo te dan acceso al evento, sino que también son piezas coleccionables que representan tus experiencias musicales. Guarda tus NFTs y construye tu colección de momentos inolvidables.',
          category: 'nft',
          image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800',
          date: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 día atrás
          author: 'Lunar Punk Team',
          featured: true
        },
        {
          id: 4,
          title: 'Guía: Cómo Reclamar tu Energía Lunar Diaria',
          summary: 'Aprende a reclamar tu energía lunar diaria y maximiza tus beneficios.',
          content: 'Reclamar tu energía lunar diaria es muy sencillo. Solo necesitas conectar tu wallet y hacer clic en el botón "Reclamar Diaria" en la sección de energía. Puedes hacerlo una vez cada 24 horas. Esta energía te permitirá comprar entradas a eventos y participar en la economía lunar.',
          category: 'tutoriales',
          image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
          date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 días atrás
          author: 'Lunar Punk Team',
          featured: false
        },
        {
          id: 5,
          title: 'Próximos Eventos: Marzo 2024',
          summary: 'Descubre los eventos de música electrónica que vienen este mes.',
          content: 'Marzo viene cargado de eventos increíbles. Desde techno hasta house, tenemos eventos para todos los gustos. No te pierdas nuestras actualizaciones y asegúrate de tener suficiente energía lunar para no quedarte sin entrada.',
          category: 'eventos',
          image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800',
          date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 días atrás
          author: 'Lunar Punk Team',
          featured: false
        }
      ];

      setNews(mockNews);
    } catch (err) {
      setError('Error al cargar las noticias. Por favor intenta de nuevo.');
      console.error('Error cargando noticias:', err);
    } finally {
      setLoading(false);
    }
  };

  const filterNews = () => {
    let filtered = [...news];

    // Filtrar por categoría
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(item => item.category === selectedCategory);
    }

    // Filtrar por búsqueda
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(item =>
        item.title.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        item.content.toLowerCase().includes(query)
      );
    }

    // Ordenar por fecha (más recientes primero)
    filtered.sort((a, b) => b.date - a.date);

    setFilteredNews(filtered);
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadNews();
    setIsRefreshing(false);
  };

  // Manejar pull-to-refresh
  const handleTouchStart = (e) => {
    if (containerRef.current?.scrollTop === 0) {
      setPullStart(e.touches[0].clientY);
    }
  };

  const handleTouchMove = (e) => {
    if (pullStart > 0 && containerRef.current?.scrollTop === 0) {
      const distance = e.touches[0].clientY - pullStart;
      if (distance > 0) {
        setPullDistance(Math.min(distance, 100));
      }
    }
  };

  const handleTouchEnd = () => {
    if (pullDistance > 50) {
      handleRefresh();
    }
    setPullStart(0);
    setPullDistance(0);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <h1 className={styles.title}>📰 Noticias</h1>
          <p className={styles.subtitle}>Mantente al día con Lunar Punk</p>
        </div>
        <button
          onClick={() => setShowSettings(true)}
          className={styles.settingsBtn}
          aria-label="Configurar notificaciones"
        >
          🔔
        </button>
      </header>

      <main
        ref={containerRef}
        className={styles.main}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Pull to refresh indicator */}
        {pullDistance > 0 && (
          <div
            className={styles.pullIndicator}
            style={{ transform: `translateY(${pullDistance}px)` }}
          >
            {pullDistance > 50 ? '⬇️ Suelta para actualizar' : '⬇️ Tira para actualizar'}
          </div>
        )}

        {/* Barra de búsqueda */}
        <NewsSearch
          value={searchQuery}
          onChange={setSearchQuery}
          onClear={() => setSearchQuery('')}
        />

        {/* Filtros por categoría */}
        <NewsFilters
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        {/* Estados de carga */}
        {loading && !isRefreshing && (
          <div className={styles.stateContainer}>
            <div className={styles.loadingSpinner}></div>
            <p>Cargando noticias...</p>
          </div>
        )}

        {/* Estado de error */}
        {error && !loading && (
          <div className={styles.stateContainer}>
            <div className={styles.errorIcon}>⚠️</div>
            <p>{error}</p>
            <button onClick={loadNews} className={styles.retryBtn}>
              Reintentar
            </button>
          </div>
        )}

        {/* Estado vacío */}
        {!loading && !error && filteredNews.length === 0 && (
          <div className={styles.stateContainer}>
            <div className={styles.emptyIcon}>📭</div>
            <p>No se encontraron noticias</p>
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

        {/* Lista de noticias */}
        {!loading && !error && filteredNews.length > 0 && (
          <div className={styles.newsList}>
            {filteredNews.map((item) => (
              <NewsCard key={item.id} news={item} />
            ))}
          </div>
        )}

        {/* Indicador de actualización */}
        {isRefreshing && (
          <div className={styles.refreshingIndicator}>
            <div className={styles.loadingSpinner}></div>
            <p>Actualizando...</p>
          </div>
        )}
      </main>

      {/* Modal de configuración de notificaciones */}
      {showSettings && (
        <NotificationSettings
          onClose={() => setShowSettings(false)}
        />
      )}

      <Navigation />
    </div>
  );
}

