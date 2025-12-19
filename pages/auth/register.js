import { useState } from 'react';
import { useRouter } from 'next/router';
import styles from '../../styles/Auth.module.css';
import Navigation from '../../components/Navigation';

export default function Register() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [authMethod, setAuthMethod] = useState('email');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleEmailRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Las contraseñas no coinciden');
      setLoading(false);
      return;
    }

    try {
      // Simular registro (en producción sería con backend)
      await new Promise(resolve => setTimeout(resolve, 1000));
      router.push('/onboarding');
    } catch (err) {
      setError('Error al registrar. Por favor intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  const handleSocialRegister = async (provider) => {
    setLoading(true);
    setError('');
    try {
      // Simular registro social (en producción sería con OAuth)
      await new Promise(resolve => setTimeout(resolve, 1000));
      router.push('/onboarding');
    } catch (err) {
      setError(`Error al registrar con ${provider}. Por favor intenta de nuevo.`);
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
        <h1 className={styles.title}>Crear Cuenta</h1>
      </header>

      <main className={styles.main}>
        <div className={styles.authCard}>
          <div className={styles.authTabs}>
            <button
              onClick={() => setAuthMethod('email')}
              className={`${styles.tab} ${authMethod === 'email' ? styles.active : ''}`}
            >
              Email
            </button>
            <button
              onClick={() => setAuthMethod('social')}
              className={`${styles.tab} ${authMethod === 'social' ? styles.active : ''}`}
            >
              Social
            </button>
          </div>

          {authMethod === 'email' && (
            <div className={styles.authContent}>
              <div className={styles.icon}>🌙</div>
              <h2>Únete a Lunar Punk</h2>
              <p>Crea tu cuenta para comenzar</p>
              <form onSubmit={handleEmailRegister}>
                <div className={styles.formGroup}>
                  <label htmlFor="name">Nombre</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Tu nombre"
                    className={styles.input}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="tu@email.com"
                    className={styles.input}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="password">Contraseña</label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    minLength={8}
                    placeholder="Mínimo 8 caracteres"
                    className={styles.input}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="confirmPassword">Confirmar Contraseña</label>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    placeholder="Repite tu contraseña"
                    className={styles.input}
                  />
                </div>
                {error && <div className={styles.error}>{error}</div>}
                <button
                  type="submit"
                  disabled={loading}
                  className={styles.primaryButton}
                >
                  {loading ? 'Creando cuenta...' : 'Crear Cuenta'}
                </button>
              </form>
              <p className={styles.helpText}>
                ¿Ya tienes cuenta? <a href="/auth/login">Inicia sesión</a>
              </p>
            </div>
          )}

          {authMethod === 'social' && (
            <div className={styles.authContent}>
              <div className={styles.icon}>🚀</div>
              <h2>Registro Rápido</h2>
              <p>Usa tu cuenta social para comenzar</p>
              <div className={styles.socialButtons}>
                <button
                  onClick={() => handleSocialRegister('Google')}
                  disabled={loading}
                  className={styles.socialButton}
                >
                  <span>🔵</span> Continuar con Google
                </button>
                <button
                  onClick={() => handleSocialRegister('Apple')}
                  disabled={loading}
                  className={styles.socialButton}
                >
                  <span>⚫</span> Continuar con Apple
                </button>
              </div>
              <p className={styles.helpText}>
                Al continuar, aceptas nuestros <a href="#">Términos de Servicio</a> y <a href="#">Política de Privacidad</a>
              </p>
            </div>
          )}
        </div>
      </main>

      <Navigation />
    </div>
  );
}

