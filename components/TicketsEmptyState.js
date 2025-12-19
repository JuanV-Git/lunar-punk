import Link from 'next/link';
import styles from '../styles/TicketsEmptyState.module.css';

export default function EmptyState({ tab }) {
  const getContent = () => {
    switch (tab) {
      case 'upcoming':
        return {
          icon: '📅',
          title: 'No tienes eventos próximos',
          description: 'Compra tickets para eventos futuros y aparecerán aquí',
          action: 'Ver Eventos',
          link: '/tickets'
        };
      case 'past':
        return {
          icon: '🌙',
          title: 'No tienes eventos pasados',
          description: 'Los eventos a los que asististe aparecerán aquí',
          action: 'Ver Eventos',
          link: '/tickets'
        };
      default:
        return {
          icon: '🎫',
          title: 'Aún no tienes tickets',
          description: 'Compra tu primera entrada y comienza a vivir experiencias inolvidables',
          action: 'Explorar Eventos',
          link: '/tickets'
        };
    }
  };

  const content = getContent();

  return (
    <div className={styles.container}>
      <div className={styles.icon}>{content.icon}</div>
      <h2 className={styles.title}>{content.title}</h2>
      <p className={styles.description}>{content.description}</p>
      <Link href={content.link} className={styles.actionButton}>
        {content.action}
      </Link>
    </div>
  );
}

