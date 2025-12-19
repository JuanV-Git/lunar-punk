import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from '../styles/RelatedVideos.module.css';

export default function RelatedVideos({ currentVideoId }) {
  const [relatedVideos, setRelatedVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRelatedVideos();
  }, [currentVideoId]);

  const loadRelatedVideos = async () => {
    setLoading(true);
    try {
      // Simular carga (en producción vendría de una API)
      await new Promise(resolve => setTimeout(resolve, 500));

      // Mock data - excluir el video actual
      const allVideos = [
        {
          id: 'dQw4w9WgXcQ',
          title: 'Lunar Rave 2024 - Aftermovie',
          thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
          duration: '15:30',
          views: 12500
        },
        {
          id: '9bZkp7q19f0',
          title: 'Tutorial: Cómo Usar Energía Lunar',
          thumbnail: 'https://img.youtube.com/vi/9bZkp7q19f0/maxresdefault.jpg',
          duration: '8:45',
          views: 3200
        },
        {
          id: 'L_jWHffIx5E',
          title: 'Mejores Momentos - Festival Lunar',
          thumbnail: 'https://img.youtube.com/vi/L_jWHffIx5E/maxresdefault.jpg',
          duration: '25:15',
          views: 18900
        }
      ];

      const filtered = allVideos.filter(v => v.id !== currentVideoId);
      setRelatedVideos(filtered.slice(0, 3));
    } catch (error) {
      console.error('Error cargando videos relacionados:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatViews = (views) => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K`;
    return views.toString();
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <h2 className={styles.title}>Videos Relacionados</h2>
        <div className={styles.loading}>Cargando...</div>
      </div>
    );
  }

  if (relatedVideos.length === 0) {
    return null;
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Videos Relacionados</h2>
      <div className={styles.videosList}>
        {relatedVideos.map((video) => (
          <Link key={video.id} href={`/streaming/${video.id}`} className={styles.videoItem}>
            <div className={styles.thumbnail}>
              <img src={video.thumbnail} alt={video.title} loading="lazy" />
              <div className={styles.duration}>{video.duration}</div>
            </div>
            <div className={styles.info}>
              <h3 className={styles.videoTitle}>{video.title}</h3>
              <p className={styles.videoViews}>{formatViews(video.views)} vistas</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

