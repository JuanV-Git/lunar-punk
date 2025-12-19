import { useState, useEffect } from 'react';
import { useWeb3 } from '../../context/Web3Context';
import VideoCard from '../../components/VideoCard';
import VideoFilters from '../../components/VideoFilters';
import VideoSearch from '../../components/VideoSearch';
import ConnectionStatus from '../../components/ConnectionStatus';
import styles from '../../styles/Streaming.module.css';
import Navigation from '../../components/Navigation';

export default function Streaming() {
  const { account } = useWeb3();
  const [videos, setVideos] = useState([]);
  const [filteredVideos, setFilteredVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  // Monitorear conexión
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Cargar videos al montar
  useEffect(() => {
    loadVideos();
  }, []);

  // Filtrar videos cuando cambian los filtros
  useEffect(() => {
    filterVideos();
  }, [videos, selectedCategory, selectedStatus, searchQuery]);

  const loadVideos = async () => {
    if (!isOnline) {
      setError('Sin conexión a internet');
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      // Simular carga de videos (en producción vendría de una API o contrato)
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockVideos = [
        {
          id: 'dQw4w9WgXcQ',
          title: 'Lunar Rave 2024 - Aftermovie',
          description: 'Resumen épico del evento más grande del año. Música electrónica, energía lunar y momentos inolvidables.',
          thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
          duration: '15:30',
          category: 'aftermovies',
          status: 'recorded',
          views: 12500,
          date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
          isPrivate: false,
          requiresAuth: false
        },
        {
          id: 'jNQXAC9IVRw',
          title: 'DJ Set en Vivo - Techno Night',
          description: 'Transmisión en vivo desde el evento. Mezclas exclusivas y energía lunar en acción.',
          thumbnail: 'https://img.youtube.com/vi/jNQXAC9IVRw/maxresdefault.jpg',
          duration: 'LIVE',
          category: 'live',
          status: 'live',
          views: 8500,
          date: new Date(),
          isPrivate: true,
          requiresAuth: true,
          privateToken: 'abc123xyz'
        },
        {
          id: '9bZkp7q19f0',
          title: 'Tutorial: Cómo Usar Energía Lunar',
          description: 'Guía completa sobre cómo reclamar, usar y maximizar tu energía lunar en la plataforma.',
          thumbnail: 'https://img.youtube.com/vi/9bZkp7q19f0/maxresdefault.jpg',
          duration: '8:45',
          category: 'tutorials',
          status: 'recorded',
          views: 3200,
          date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
          isPrivate: false,
          requiresAuth: false
        },
        {
          id: 'kXYiU_JCYtU',
          title: 'Backstage - Preparación del Evento',
          description: 'Detrás de escenas de cómo se prepara un evento de música electrónica. Acceso exclusivo.',
          thumbnail: 'https://img.youtube.com/vi/kXYiU_JCYtU/maxresdefault.jpg',
          duration: '12:20',
          category: 'behind-scenes',
          status: 'recorded',
          views: 2100,
          date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
          isPrivate: true,
          requiresAuth: true,
          privateToken: 'xyz789abc'
        },
        {
          id: 'L_jWHffIx5E',
          title: 'Mejores Momentos - Festival Lunar',
          description: 'Los mejores momentos del Festival Lunar 2024. Compilación de los sets más épicos.',
          thumbnail: 'https://img.youtube.com/vi/L_jWHffIx5E/maxresdefault.jpg',
          duration: '25:15',
          category: 'highlights',
          status: 'recorded',
          views: 18900,
          date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
          isPrivate: false,
          requiresAuth: false
        }
      ];

      setVideos(mockVideos);
    } catch (err) {
      setError('Error al cargar los videos. Por favor intenta de nuevo.');
      console.error('Error cargando videos:', err);
    } finally {
      setLoading(false);
    }
  };

  const filterVideos = () => {
    let filtered = [...videos];

    // Filtrar por categoría
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(video => video.category === selectedCategory);
    }

    // Filtrar por estado
    if (selectedStatus !== 'all') {
      filtered = filtered.filter(video => video.status === selectedStatus);
    }

    // Filtrar por búsqueda
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(video =>
        video.title.toLowerCase().includes(query) ||
        video.description.toLowerCase().includes(query)
      );
    }

    // Ordenar: live primero, luego por fecha
    filtered.sort((a, b) => {
      if (a.status === 'live' && b.status !== 'live') return -1;
      if (a.status !== 'live' && b.status === 'live') return 1;
      return b.date - a.date;
    });

    setFilteredVideos(filtered);
  };

  const handleRefresh = async () => {
    await loadVideos();
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <h1 className={styles.title}>📺 Streaming</h1>
          <p className={styles.subtitle}>Videos exclusivos de eventos y contenido</p>
        </div>
        <ConnectionStatus isOnline={isOnline} />
      </header>

      <main className={styles.main}>
        {/* Barra de búsqueda */}
        <VideoSearch
          value={searchQuery}
          onChange={setSearchQuery}
          onClear={() => setSearchQuery('')}
        />

        {/* Filtros */}
        <div className={styles.filtersSection}>
          <VideoFilters
            selectedCategory={selectedCategory}
            selectedStatus={selectedStatus}
            onCategoryChange={setSelectedCategory}
            onStatusChange={setSelectedStatus}
          />
        </div>

        {/* Estados de carga */}
        {loading && (
          <div className={styles.stateContainer}>
            <div className={styles.loadingSpinner}></div>
            <p>Cargando videos...</p>
          </div>
        )}

        {/* Estado de error */}
        {error && !loading && (
          <div className={styles.stateContainer}>
            <div className={styles.errorIcon}>⚠️</div>
            <p>{error}</p>
            {!isOnline && (
              <p className={styles.errorDetail}>
                Verifica tu conexión a internet
              </p>
            )}
            <button onClick={handleRefresh} className={styles.retryBtn}>
              Reintentar
            </button>
          </div>
        )}

        {/* Estado vacío */}
        {!loading && !error && filteredVideos.length === 0 && (
          <div className={styles.stateContainer}>
            <div className={styles.emptyIcon}>📹</div>
            <p>No se encontraron videos</p>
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

        {/* Lista de videos */}
        {!loading && !error && filteredVideos.length > 0 && (
          <div className={styles.videosGrid}>
            {filteredVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        )}
      </main>

      <Navigation />
    </div>
  );
}

