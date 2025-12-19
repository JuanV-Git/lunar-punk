import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import { useWeb3 } from '../../context/Web3Context';
import VideoPlayer from '../../components/VideoPlayer';
import VideoInfo from '../../components/VideoInfo';
import RelatedVideos from '../../components/RelatedVideos';
import ErrorMessage from '../../components/VideoErrorMessage';
import styles from '../../styles/StreamingDetail.module.css';
import Navigation from '../../components/Navigation';

export default function StreamingDetail() {
  const router = useRouter();
  const { id } = router.query;
  const { account } = useWeb3();
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [errorType, setErrorType] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const containerRef = useRef(null);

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

  // Cargar video al montar
  useEffect(() => {
    if (id) {
      loadVideo();
    }
  }, [id, account]);

  // Manejar cambios de fullscreen
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const loadVideo = async () => {
    if (!isOnline) {
      setError('Sin conexión a internet');
      setErrorType('offline');
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    setErrorType(null);

    try {
      // Simular carga (en producción vendría de una API)
      await new Promise(resolve => setTimeout(resolve, 800));

      // Mock data - en producción esto vendría de una API o contrato
      const mockVideos = {
        'dQw4w9WgXcQ': {
          id: 'dQw4w9WgXcQ',
          title: 'Lunar Rave 2024 - Aftermovie',
          description: 'Resumen épico del evento más grande del año. Música electrónica, energía lunar y momentos inolvidables. Este video captura la esencia de Lunar Rave 2024, con los mejores momentos, sets increíbles y la energía única de la comunidad.',
          thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
          duration: '15:30',
          category: 'aftermovies',
          status: 'recorded',
          views: 12500,
          likes: 450,
          date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
          isPrivate: false,
          requiresAuth: false,
          youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
        },
        'jNQXAC9IVRw': {
          id: 'jNQXAC9IVRw',
          title: 'DJ Set en Vivo - Techno Night',
          description: 'Transmisión en vivo desde el evento. Mezclas exclusivas y energía lunar en acción.',
          thumbnail: 'https://img.youtube.com/vi/jNQXAC9IVRw/maxresdefault.jpg',
          duration: 'LIVE',
          category: 'live',
          status: 'live',
          views: 8500,
          likes: 320,
          date: new Date(),
          isPrivate: true,
          requiresAuth: true,
          privateToken: 'abc123xyz',
          youtubeUrl: 'https://www.youtube.com/embed/jNQXAC9IVRw'
        }
      };

      const videoData = mockVideos[id];

      if (!videoData) {
        setError('Video no encontrado');
        setErrorType('not_found');
        setLoading(false);
        return;
      }

      // Verificar acceso para videos privados
      if (videoData.requiresAuth) {
        if (!account) {
          setError('Este video requiere autenticación. Por favor conecta tu wallet.');
          setErrorType('auth_required');
          setLoading(false);
          return;
        }

        // En producción, aquí se verificaría el token o permisos
        // Por ahora, simulamos que el usuario tiene acceso si tiene wallet conectada
      }

      setVideo(videoData);
    } catch (err) {
      setError('Error al cargar el video');
      setErrorType('load_error');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = () => {
    loadVideo();
  };

  const handleBack = () => {
    router.push('/streaming');
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loadingContainer}>
          <div className={styles.loadingSpinner}></div>
          <p>Cargando video...</p>
        </div>
        <Navigation />
      </div>
    );
  }

  if (error && !video) {
    return (
      <div className={styles.container}>
        <header className={styles.header}>
          <button onClick={handleBack} className={styles.backButton}>
            ← Volver
          </button>
          <h1 className={styles.headerTitle}>Video</h1>
        </header>
        <div className={styles.errorContainer}>
          <ErrorMessage
            errorType={errorType}
            message={error}
            onRetry={handleRetry}
            onBack={handleBack}
            requiresAuth={errorType === 'auth_required'}
            onConnectWallet={() => router.push('/')}
          />
        </div>
        <Navigation />
      </div>
    );
  }

  return (
    <div className={styles.container} ref={containerRef}>
      <header className={styles.header}>
        <button onClick={handleBack} className={styles.backButton}>
          ← Volver
        </button>
        <h1 className={styles.headerTitle}>Reproductor</h1>
      </header>

      <main className={styles.main}>
        <div className={styles.playerSection}>
          <VideoPlayer
            video={video}
            isFullscreen={isFullscreen}
            onFullscreenChange={setIsFullscreen}
          />
        </div>

        <div className={styles.infoSection}>
          <VideoInfo video={video} />
        </div>

        <div className={styles.relatedSection}>
          <RelatedVideos currentVideoId={video?.id} />
        </div>
      </main>

      <Navigation />
    </div>
  );
}

