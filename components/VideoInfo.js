import { useState } from 'react';
import styles from '../styles/VideoInfo.module.css';

export default function VideoInfo({ video }) {
  const [showFullDescription, setShowFullDescription] = useState(false);

  if (!video) return null;

  const formatViews = (views) => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K`;
    return views.toString();
  };

  const formatDate = (date) => {
    return new Intl.DateTimeFormat('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(date);
  };

  const descriptionPreview = video.description.substring(0, 150);
  const hasMoreDescription = video.description.length > 150;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>{video.title}</h1>
        {video.status === 'live' && (
          <div className={styles.liveIndicator}>
            <span className={styles.liveDot}></span>
            EN VIVO
          </div>
        )}
      </div>

      <div className={styles.meta}>
        <div className={styles.metaItem}>
          <span className={styles.metaLabel}>Vistas:</span>
          <span className={styles.metaValue}>{formatViews(video.views)}</span>
        </div>
        {video.likes && (
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Me gusta:</span>
            <span className={styles.metaValue}>{formatViews(video.likes)}</span>
          </div>
        )}
        <div className={styles.metaItem}>
          <span className={styles.metaLabel}>Fecha:</span>
          <span className={styles.metaValue}>{formatDate(video.date)}</span>
        </div>
      </div>

      <div className={styles.description}>
        <p>
          {showFullDescription || !hasMoreDescription
            ? video.description
            : `${descriptionPreview}...`}
        </p>
        {hasMoreDescription && (
          <button
            onClick={() => setShowFullDescription(!showFullDescription)}
            className={styles.toggleDescription}
          >
            {showFullDescription ? 'Mostrar menos' : 'Mostrar más'}
          </button>
        )}
      </div>

      {video.isPrivate && (
        <div className={styles.privateNotice}>
          <span className={styles.privateIcon}>🔒</span>
          <span>Este es un video privado. Requiere autenticación para verlo.</span>
        </div>
      )}
    </div>
  );
}

