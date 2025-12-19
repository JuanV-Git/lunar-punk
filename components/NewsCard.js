import Link from 'next/link';
import styles from '../styles/NewsCard.module.css';

export default function NewsCard({ news }) {
  const formatDate = (date) => {
    const now = new Date();
    const diff = now - date;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (hours < 1) return 'Hace menos de una hora';
    if (hours < 24) return `Hace ${hours} hora${hours > 1 ? 's' : ''}`;
    if (days === 1) return 'Ayer';
    return `Hace ${days} días`;
  };

  const categoryLabels = {
    eventos: '🎵 Eventos',
    actualizaciones: '🔄 Actualizaciones',
    nft: '🖼️ NFTs',
    tutoriales: '📚 Tutoriales'
  };

  return (
    <Link href={`/noticias/${news.id}`} className={styles.card}>
      {news.featured && (
        <div className={styles.featuredBadge}>⭐ Destacada</div>
      )}
      
      <div className={styles.imageContainer}>
        {news.image ? (
          <img src={news.image} alt={news.title} className={styles.image} />
        ) : (
          <div className={styles.placeholderImage}>📰</div>
        )}
        <div className={styles.categoryBadge}>
          {categoryLabels[news.category] || news.category}
        </div>
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{news.title}</h3>
        <p className={styles.summary}>{news.summary}</p>
        <div className={styles.footer}>
          <span className={styles.date}>{formatDate(news.date)}</span>
          <span className={styles.readMore}>Leer más →</span>
        </div>
      </div>
    </Link>
  );
}

