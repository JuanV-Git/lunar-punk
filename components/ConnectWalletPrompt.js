import { useRouter } from 'next/router';
import styles from '../styles/ConnectWalletPrompt.module.css';

export default function ConnectWalletPrompt({ onConnect }) {
  const router = useRouter();

  return (
    <div className={styles.container}>
      <div className={styles.icon}>🔐</div>
      <h2 className={styles.title}>Conecta tu Wallet</h2>
      <p className={styles.description}>
        Para acceder a tu perfil y gestionar tus tickets, necesitas conectar tu wallet.
      </p>
      <div className={styles.actions}>
        <button onClick={onConnect} className={styles.primaryButton}>
          Conectar Wallet
        </button>
        <button onClick={() => router.push('/auth/login')} className={styles.secondaryButton}>
          Iniciar Sesión
        </button>
      </div>
      <p className={styles.helpText}>
        ¿No tienes una wallet? <a href="#">Aprende cómo crear una</a>
      </p>
    </div>
  );
}

