import { useState, useEffect } from 'react';
import { useWeb3 } from '../../context/Web3Context';
import ProfileHeader from '../../components/ProfileHeader';
import NotificationSettings from '../../components/NotificationSettings';
import ProfileSection from '../../components/ProfileSection';
import ConnectWalletPrompt from '../../components/ConnectWalletPrompt';
import styles from '../../styles/Profile.module.css';
import Navigation from '../../components/Navigation';

export default function Perfil() {
  const { account, connectWallet } = useWeb3();
  const [activeSection, setActiveSection] = useState('overview');
  const [showNotificationSettings, setShowNotificationSettings] = useState(false);

  if (!account) {
    return (
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>👤 Perfil</h1>
        </header>
        <ConnectWalletPrompt onConnect={connectWallet} />
        <Navigation />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>👤 Perfil</h1>
      </header>

      <main className={styles.main}>
        <ProfileHeader account={account} />

        <div className={styles.content}>
          <div className={styles.sidebar}>
            <nav className={styles.sidebarNav} role="navigation" aria-label="Navegación del perfil">
              <button
                onClick={() => setActiveSection('overview')}
                className={`${styles.sidebarItem} ${activeSection === 'overview' ? styles.active : ''}`}
                aria-current={activeSection === 'overview' ? 'page' : undefined}
              >
                <span className={styles.sidebarIcon}>📊</span>
                <span>Resumen</span>
              </button>
              <button
                onClick={() => setActiveSection('tickets')}
                className={`${styles.sidebarItem} ${activeSection === 'tickets' ? styles.active : ''}`}
                aria-current={activeSection === 'tickets' ? 'page' : undefined}
              >
                <span className={styles.sidebarIcon}>🎫</span>
                <span>Mis Tickets</span>
              </button>
              <button
                onClick={() => setActiveSection('notifications')}
                className={`${styles.sidebarItem} ${activeSection === 'notifications' ? styles.active : ''}`}
                aria-current={activeSection === 'notifications' ? 'page' : undefined}
              >
                <span className={styles.sidebarIcon}>🔔</span>
                <span>Notificaciones</span>
              </button>
              <button
                onClick={() => setActiveSection('settings')}
                className={`${styles.sidebarItem} ${activeSection === 'settings' ? styles.active : ''}`}
                aria-current={activeSection === 'settings' ? 'page' : undefined}
              >
                <span className={styles.sidebarIcon}>⚙️</span>
                <span>Configuración</span>
              </button>
              <button
                onClick={() => setActiveSection('about')}
                className={`${styles.sidebarItem} ${activeSection === 'about' ? styles.active : ''}`}
                aria-current={activeSection === 'about' ? 'page' : undefined}
              >
                <span className={styles.sidebarIcon}>ℹ️</span>
                <span>Acerca de</span>
              </button>
            </nav>
          </div>

          <div className={styles.mainContent}>
            {activeSection === 'overview' && (
              <ProfileSection title="Resumen">
                <div className={styles.statsGrid}>
                  <div className={styles.statCard}>
                    <div className={styles.statIcon}>🎫</div>
                    <div className={styles.statValue}>12</div>
                    <div className={styles.statLabel}>Tickets Comprados</div>
                  </div>
                  <div className={styles.statCard}>
                    <div className={styles.statIcon}>🌙</div>
                    <div className={styles.statValue}>2,450</div>
                    <div className={styles.statLabel}>Energía Lunar</div>
                  </div>
                  <div className={styles.statCard}>
                    <div className={styles.statIcon}>🎵</div>
                    <div className={styles.statValue}>8</div>
                    <div className={styles.statLabel}>Eventos Asistidos</div>
                  </div>
                  <div className={styles.statCard}>
                    <div className={styles.statIcon}>⭐</div>
                    <div className={styles.statValue}>5</div>
                    <div className={styles.statLabel}>NFTs Coleccionados</div>
                  </div>
                </div>
              </ProfileSection>
            )}

            {activeSection === 'tickets' && (
              <ProfileSection title="Mis Tickets">
                <p>Gestiona tus tickets y entradas desde aquí.</p>
                <a href="/mis-tickets" className={styles.actionLink}>
                  Ver todos mis tickets →
                </a>
              </ProfileSection>
            )}

            {activeSection === 'notifications' && (
              <ProfileSection title="Notificaciones">
                <p>Configura qué notificaciones quieres recibir.</p>
                <button
                  onClick={() => setShowNotificationSettings(true)}
                  className={styles.settingsButton}
                >
                  Configurar Notificaciones
                </button>
              </ProfileSection>
            )}

            {activeSection === 'settings' && (
              <ProfileSection title="Configuración">
                <div className={styles.settingsList}>
                  <div className={styles.settingItem}>
                    <span className={styles.settingLabel}>Wallet Conectada</span>
                    <span className={styles.settingValue}>
                      {account.slice(0, 6)}...{account.slice(-4)}
                    </span>
                  </div>
                  <div className={styles.settingItem}>
                    <span className={styles.settingLabel}>Idioma</span>
                    <select className={styles.settingSelect}>
                      <option>Español</option>
                      <option>English</option>
                    </select>
                  </div>
                  <div className={styles.settingItem}>
                    <span className={styles.settingLabel}>Tema</span>
                    <select className={styles.settingSelect}>
                      <option>Oscuro</option>
                      <option>Claro</option>
                      <option>Automático</option>
                    </select>
                  </div>
                </div>
              </ProfileSection>
            )}

            {activeSection === 'about' && (
              <ProfileSection title="Acerca de">
                <div className={styles.aboutContent}>
                  <h3>Lunar Punk</h3>
                  <p>Versión 1.0.0</p>
                  <p>Plataforma blockchain para eventos de música electrónica alimentada por energía lunar.</p>
                  <div className={styles.aboutLinks}>
                    <a href="#" className={styles.link}>Términos de Servicio</a>
                    <a href="#" className={styles.link}>Política de Privacidad</a>
                    <a href="#" className={styles.link}>Soporte</a>
                  </div>
                </div>
              </ProfileSection>
            )}
          </div>
        </div>
      </main>

      {showNotificationSettings && (
        <NotificationSettings
          onClose={() => setShowNotificationSettings(false)}
        />
      )}

      <Navigation />
    </div>
  );
}

