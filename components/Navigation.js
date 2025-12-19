import { useRouter } from 'next/router';
import Link from 'next/link';
import styles from '../styles/Navigation.module.css';

export default function Navigation() {
  const router = useRouter();

  const isActive = (path) => {
    if (path === '/') {
      return router.pathname === '/' && 
             !router.pathname.startsWith('/noticias') && 
             !router.pathname.startsWith('/streaming') && 
             !router.pathname.startsWith('/tickets') && 
             !router.pathname.startsWith('/mis-tickets') &&
             !router.pathname.startsWith('/perfil');
    }
    return router.pathname.startsWith(path);
  };

  const navItems = [
    { path: '/', icon: '🎵', label: 'Eventos', name: 'eventos' },
    { path: '/noticias', icon: '📰', label: 'Noticias', name: 'noticias' },
    { path: '/streaming', icon: '📺', label: 'Streaming', name: 'streaming' },
    { path: '/tickets', icon: '🎫', label: 'Tickets', name: 'tickets' },
    { path: '/perfil', icon: '👤', label: 'Perfil', name: 'perfil' }
  ];

  return (
    <nav className={styles.navigation} role="navigation" aria-label="Navegación principal">
      {navItems.map((item) => (
        <Link
          key={item.path}
          href={item.path}
          className={`${styles.navItem} ${isActive(item.path) ? styles.active : ''}`}
          aria-label={item.label}
          aria-current={isActive(item.path) ? 'page' : undefined}
        >
          <span className={styles.icon} aria-hidden="true">{item.icon}</span>
          <span className={styles.label}>{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}
