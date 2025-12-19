import Link from 'next/link';
import styles from '../styles/VideoCard.module.css';

export default function VideoCard({ video }) {
  const formatViews = (views) => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K`;
    return views.toString();
  };

  const formatDate = (date) => {
    const now = new Date();
    const diff = now - date;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) return 'Hoy';
    if (days === 1) return 'Ayer';
    if (days < 7) return `Hace ${days} días`;
    if (days < 30) return `Hace ${Math.floor(days / 7)} semanas`;
    return `Hace ${Math.floor(days / 30)} meses`;
  };

  const categoryLabels = {
    aftermovies: '🎬 Aftermovies',
    live: '🔴 En Vivo',
    tutorials: '📚 Tutoriales',
    'behind-scenes': '🎥 Behind Scenes',
    highlights: '⭐ Destacados'
  };

  return (
    <Link href={`/streaming/${video.id}`} className={styles.card}>
      <div className={styles.thumbnailContainer}>
        <img
          src={video.thumbnail}
          alt={video.title}
          className={styles.thumbnail}
          loading="lazy"
        />
        {video.status === 'live' && (
          <div className={styles.liveBadge}>
            <span className={styles.liveDot}></span>
            EN VIVO
          </div>
        )}
        <div className={styles.durationBadge}>
          {video.duration}
        </div>
        {video.isPrivate && (
          <div className={styles.privateBadge}>
            🔒 Privado
          </div>
        )}
        <div className={styles.playOverlay}>
          <div className={styles.playButton}>▶</div>
        </div>
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{video.title}</h3>
        <p className={styles.description}>{video.description}</p>
        <div className={styles.meta}>
          <span className={styles.category}>
            {categoryLabels[video.category] || video.category}
          </span>
          <span className={styles.views}>
            {formatViews(video.views)} vistas
          </span>
          <span className={styles.date}>
            {formatDate(video.date)}
          </span>
        </div>
      </div>
    </Link>
  );
}

