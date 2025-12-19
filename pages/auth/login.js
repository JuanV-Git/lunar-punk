import { useState } from 'react';
import { useRouter } from 'next/router';
import { useWeb3 } from '../../context/Web3Context';
import styles from '../../styles/Auth.module.css';
import Navigation from '../../components/Navigation';

export default function Login() {
  const router = useRouter();
  const { connectWallet, account } = useWeb3();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [authMethod, setAuthMethod] = useState('wallet'); // 'wallet', 'email', 'google', 'apple'

  // Si ya está autenticado, redirigir
  if (account) {
    router.push('/');
    return null;
  }

  const handleWalletLogin = async () => {
    setLoading(true);
    setError('');
    try {
      await connectWallet();
      router.push('/');
    } catch (err) {
      setError('Error al conectar la wallet. Por favor intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      // Simular login (en producción sería con backend)
      await new Promise(resolve => setTimeout(resolve, 1000));
      // En producción: autenticar con backend
      router.push('/');
    } catch (err) {
      setError('Credenciales incorrectas. Por favor intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = async (provider) => {
    setLoading(true);
    setError('');
    try {
      // Simular login social (en producción sería con OAuth)
      await new Promise(resolve => setTimeout(resolve, 1000));
      router.push('/');
    } catch (err) {
      setError(`Error al iniciar sesión con ${provider}. Por favor intenta de nuevo.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <button onClick={() => router.push('/')} className={styles.backButton}>
          ← Volver
        </button>
        <h1 className={styles.title}>Iniciar Sesión</h1>
      </header>

      <main className={styles.main}>
        <div className={styles.authCard}>
          <div className={styles.authTabs}>
            <button
              onClick={() => setAuthMethod('wallet')}
              className={`${styles.tab} ${authMethod === 'wallet' ? styles.active : ''}`}
            >
              Wallet
            </button>
            <button
              onClick={() => setAuthMethod('email')}
              className={`${styles.tab} ${authMethod === 'email' ? styles.active : ''}`}
            >
              Email
            </button>
          </div>

          {authMethod === 'wallet' && (
            <div className={styles.authContent}>
              <div className={styles.icon}>🔐</div>
              <h2>Conectar Wallet</h2>
              <p>Conecta tu wallet para acceder a Lunar Punk</p>
              {error && <div className={styles.error}>{error}</div>}
              <button
                onClick={handleWalletLogin}
                disabled={loading}
                className={styles.primaryButton}
              >
                {loading ? 'Conectando...' : 'Conectar MetaMask'}
              </button>
              <p className={styles.helpText}>
                ¿No tienes una wallet? <a href="#">Aprende cómo crear una</a>
              </p>
            </div>
          )}

          {authMethod === 'email' && (
            <div className={styles.authContent}>
              <div className={styles.icon}>📧</div>
              <h2>Iniciar Sesión con Email</h2>
              <form onSubmit={handleEmailLogin}>
                <div className={styles.formGroup}>
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="tu@email.com"
                    className={styles.input}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="password">Contraseña</label>
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className={styles.input}
                  />
                </div>
                {error && <div className={styles.error}>{error}</div>}
                <button
                  type="submit"
                  disabled={loading}
                  className={styles.primaryButton}
                >
                  {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
                </button>
              </form>
              <div className={styles.divider}>
                <span>o</span>
              </div>
              <div className={styles.socialButtons}>
                <button
                  onClick={() => handleSocialLogin('Google')}
                  disabled={loading}
                  className={styles.socialButton}
                >
                  <span>🔵</span> Continuar con Google
                </button>
                <button
                  onClick={() => handleSocialLogin('Apple')}
                  disabled={loading}
                  className={styles.socialButton}
                >
                  <span>⚫</span> Continuar con Apple
                </button>
              </div>
              <p className={styles.helpText}>
                ¿No tienes cuenta? <a href="/auth/register">Regístrate aquí</a>
              </p>
            </div>
          )}
        </div>
      </main>

      <Navigation />
    </div>
  );
}

