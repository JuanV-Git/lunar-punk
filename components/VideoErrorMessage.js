import styles from '../styles/VideoErrorMessage.module.css';

export default function VideoErrorMessage({
  errorType,
  message,
  onRetry,
  onBack,
  requiresAuth = false,
  onConnectWallet
}) {
  const getErrorIcon = () => {
    switch (errorType) {
      case 'offline':
        return '📡';
      case 'auth_required':
        return '🔒';
      case 'not_found':
        return '❌';
      case 'load_error':
        return '⚠️';
      default:
        return '⚠️';
    }
  };

  const getErrorTitle = () => {
    switch (errorType) {
      case 'offline':
        return 'Sin Conexión';
      case 'auth_required':
        return 'Acceso Restringido';
      case 'not_found':
        return 'Video No Encontrado';
      case 'load_error':
        return 'Error al Cargar';
      default:
        return 'Error';
    }
  };

  const getErrorDescription = () => {
    switch (errorType) {
      case 'offline':
        return 'No hay conexión a internet. Verifica tu conexión e intenta de nuevo.';
      case 'auth_required':
        return 'Este video es privado y requiere autenticación. Conecta tu wallet para acceder.';
      case 'not_found':
        return 'El video que buscas no está disponible o ha sido eliminado.';
      case 'load_error':
        return 'Hubo un problema al cargar el video. Por favor intenta de nuevo.';
      default:
        return message || 'Ocurrió un error inesperado.';
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.icon}>{getErrorIcon()}</div>
      <h2 className={styles.title}>{getErrorTitle()}</h2>
      <p className={styles.description}>{getErrorDescription()}</p>

      <div className={styles.actions}>
        {requiresAuth && onConnectWallet && (
          <button onClick={onConnectWallet} className={styles.primaryButton}>
            Conectar Wallet
          </button>
        )}
        {errorType !== 'auth_required' && onRetry && (
          <button onClick={onRetry} className={styles.primaryButton}>
            Reintentar
          </button>
        )}
        {onBack && (
          <button onClick={onBack} className={styles.secondaryButton}>
            Volver a Videos
          </button>
        )}
      </div>
    </div>
  );
}

