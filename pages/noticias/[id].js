import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navigation from '../../components/Navigation';
import styles from '../../styles/NewsDetail.module.css';

export default function NewsDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      loadNewsDetail();
    }
  }, [id]);

  const loadNewsDetail = async () => {
    setLoading(true);
    try {
      // Simular carga (en producción vendría de un contrato o API)
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Mock data - en producción esto vendría de una API o contrato
      const mockNews = {
        1: {
          id: 1,
          title: 'Nuevo Evento: Lunar Rave 2024',
          summary: 'El evento más esperado del año ya está disponible. Compra tus entradas con energía lunar.',
          content: `Lunar Rave 2024 promete ser una experiencia única con los mejores DJs del mundo. El evento se llevará a cabo el próximo mes y las entradas ya están disponibles en la plataforma.

Usa tu energía lunar para adquirir tu entrada y forma parte de esta experiencia inolvidable. El evento contará con:
- 12 horas de música electrónica ininterrumpida
- Los mejores DJs internacionales
- Sistema de sonido de última generación
- Efectos visuales impresionantes

No te pierdas esta oportunidad única. Las entradas son limitadas y se están agotando rápidamente.`,
          category: 'eventos',
          image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800',
          date: new Date(Date.now() - 2 * 60 * 60 * 1000),
          author: 'Lunar Punk Team',
          featured: true
        },
        2: {
          id: 2,
          title: 'Sistema de Recompensas Actualizado',
          summary: 'Ahora puedes ganar más energía lunar confirmando tu asistencia a eventos.',
          content: `Hemos actualizado nuestro sistema de recompensas para hacerlo más justo y generoso.

**Nuevas características:**
- Recompensa de 500 LUNAR por confirmar asistencia a eventos
- Reclamación diaria de 100 LUNAR (sin cambios)
- Bonos especiales en eventos destacados

**Cómo funciona:**
1. Compra tu entrada a un evento
2. Asiste al evento
3. Después de la fecha del evento, confirma tu asistencia
4. Recibe 500 LUNAR automáticamente en tu wallet

¡Aprovecha estas oportunidades y construye tu energía lunar!`,
          category: 'actualizaciones',
          image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800',
          date: new Date(Date.now() - 5 * 60 * 60 * 1000),
          author: 'Lunar Punk Team',
          featured: false
        }
      };

      const newsItem = mockNews[id] || null;
      if (!newsItem) {
        setError('Noticia no encontrada');
      } else {
        setNews(newsItem);
      }
    } catch (err) {
      setError('Error al cargar la noticia');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    return new Intl.DateTimeFormat('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loadingContainer}>
          <div className={styles.loadingSpinner}></div>
          <p>Cargando noticia...</p>
        </div>
      </div>
    );
  }

  if (error || !news) {
    return (
      <div className={styles.container}>
        <div className={styles.errorContainer}>
          <div className={styles.errorIcon}>⚠️</div>
          <p>{error || 'Noticia no encontrada'}</p>
          <Link href="/noticias" className={styles.backLink}>
            ← Volver a Noticias
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <Link href="/noticias" className={styles.backButton}>
          ← Volver
        </Link>
        <h1 className={styles.headerTitle}>Noticia</h1>
      </header>

      <article className={styles.article}>
        {news.featured && (
          <div className={styles.featuredBadge}>⭐ Destacada</div>
        )}
        
        <div className={styles.categoryBadge}>{news.category}</div>
        
        <h1 className={styles.title}>{news.title}</h1>
        
        <div className={styles.meta}>
          <span className={styles.author}>Por {news.author}</span>
          <span className={styles.date}>{formatDate(news.date)}</span>
        </div>

        {news.image && (
          <div className={styles.imageContainer}>
            <img src={news.image} alt={news.title} className={styles.image} />
          </div>
        )}

        <div className={styles.summary}>
          <strong>{news.summary}</strong>
        </div>

        <div className={styles.content}>
          {news.content.split('\n\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className={styles.actions}>
          <button className={styles.shareButton}>
            📤 Compartir
          </button>
          <button className={styles.favoriteButton}>
            ❤️ Guardar
          </button>
        </div>
      </article>

      <Navigation />
    </div>
  );
}

