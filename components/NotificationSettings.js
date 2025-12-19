import { useState, useEffect } from 'react';
import styles from '../styles/NotificationSettings.module.css';

export default function NotificationSettings({ onClose }) {
  const [settings, setSettings] = useState({
    pushEnabled: false,
    newEvents: true,
    eventReminders: true,
    energyReminders: true,
    updates: true,
    nftUpdates: false
  });

  useEffect(() => {
    // Cargar preferencias guardadas
    const saved = localStorage.getItem('notificationSettings');
    if (saved) {
      try {
        setSettings(JSON.parse(saved));
      } catch (e) {
        console.error('Error cargando preferencias:', e);
      }
    }
  }, []);

  const handleToggle = (key) => {
    const newSettings = { ...settings, [key]: !settings[key] };
    setSettings(newSettings);
    localStorage.setItem('notificationSettings', JSON.stringify(newSettings));
  };

  const requestPermission = async () => {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        setSettings(prev => ({ ...prev, pushEnabled: true }));
        // Mostrar notificación de prueba
        new Notification('Lunar Punk', {
          body: '¡Las notificaciones están activadas!',
          icon: '/favicon.ico'
        });
      }
    } else {
      alert('Tu navegador no soporta notificaciones');
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2>🔔 Configuración de Notificaciones</h2>
          <button onClick={onClose} className={styles.closeButton}>×</button>
        </div>

        <div className={styles.content}>
          <div className={styles.section}>
            <h3>Notificaciones Push</h3>
            <div className={styles.settingRow}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>Activar notificaciones</span>
                <span className={styles.settingDescription}>
                  Recibe notificaciones en tu dispositivo
                </span>
              </div>
              {!settings.pushEnabled && (
                <button onClick={requestPermission} className={styles.enableButton}>
                  Activar
                </button>
              )}
              {settings.pushEnabled && (
                <div className={styles.enabledBadge}>✓ Activado</div>
              )}
            </div>
          </div>

          <div className={styles.section}>
            <h3>Preferencias de Notificaciones</h3>
            
            <div className={styles.settingRow}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>Nuevos eventos</span>
                <span className={styles.settingDescription}>
                  Notificarme cuando se creen nuevos eventos
                </span>
              </div>
              <label className={styles.toggle}>
                <input
                  type="checkbox"
                  checked={settings.newEvents}
                  onChange={() => handleToggle('newEvents')}
                  disabled={!settings.pushEnabled}
                />
                <span className={styles.slider}></span>
              </label>
            </div>

            <div className={styles.settingRow}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>Recordatorios de eventos</span>
                <span className={styles.settingDescription}>
                  Recordarme antes de eventos a los que tengo entrada
                </span>
              </div>
              <label className={styles.toggle}>
                <input
                  type="checkbox"
                  checked={settings.eventReminders}
                  onChange={() => handleToggle('eventReminders')}
                  disabled={!settings.pushEnabled}
                />
                <span className={styles.slider}></span>
              </label>
            </div>

            <div className={styles.settingRow}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>Recordatorio de energía</span>
                <span className={styles.settingDescription}>
                  Recordarme cuando pueda reclamar energía lunar diaria
                </span>
              </div>
              <label className={styles.toggle}>
                <input
                  type="checkbox"
                  checked={settings.energyReminders}
                  onChange={() => handleToggle('energyReminders')}
                  disabled={!settings.pushEnabled}
                />
                <span className={styles.slider}></span>
              </label>
            </div>

            <div className={styles.settingRow}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>Actualizaciones de la plataforma</span>
                <span className={styles.settingDescription}>
                  Notificarme sobre nuevas características y actualizaciones
                </span>
              </div>
              <label className={styles.toggle}>
                <input
                  type="checkbox"
                  checked={settings.updates}
                  onChange={() => handleToggle('updates')}
                  disabled={!settings.pushEnabled}
                />
                <span className={styles.slider}></span>
              </label>
            </div>

            <div className={styles.settingRow}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>Actualizaciones de NFTs</span>
                <span className={styles.settingDescription}>
                  Notificarme sobre nuevos NFTs y colecciones
                </span>
              </div>
              <label className={styles.toggle}>
                <input
                  type="checkbox"
                  checked={settings.nftUpdates}
                  onChange={() => handleToggle('nftUpdates')}
                  disabled={!settings.pushEnabled}
                />
                <span className={styles.slider}></span>
              </label>
            </div>
          </div>

          <div className={styles.examples}>
            <h3>Ejemplos de Notificaciones</h3>
            <div className={styles.exampleCard}>
              <strong>Nuevo Evento Disponible</strong>
              <p>"🎵 Lunar Rave 2024 ya está disponible. Compra tu entrada con energía lunar."</p>
              <small>Trigger: Cuando se crea un nuevo evento</small>
            </div>
            <div className={styles.exampleCard}>
              <strong>Recordatorio de Evento</strong>
              <p>"⏰ Lunar Rave 2024 es mañana. ¡No olvides confirmar tu asistencia!"</p>
              <small>Trigger: 24 horas antes del evento</small>
            </div>
            <div className={styles.exampleCard}>
              <strong>Energía Lunar Disponible</strong>
              <p>"🌙 Ya puedes reclamar tu energía lunar diaria. ¡100 LUNAR te esperan!"</p>
              <small>Trigger: Cada 24 horas desde la última reclamación</small>
            </div>
          </div>
        </div>

        <div className={styles.footer}>
          <button onClick={onClose} className={styles.saveButton}>
            Guardar
          </button>
        </div>
      </div>
    </div>
  );
}

