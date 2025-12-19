import { useState } from 'react';
import { useRouter } from 'next/router';
import styles from '../../styles/Onboarding.module.css';

export default function Onboarding() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      icon: '🌙',
      title: 'Bienvenido a Lunar Punk',
      description: 'La plataforma blockchain para eventos de música electrónica alimentada por energía lunar.',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800'
    },
    {
      icon: '⚡',
      title: 'Energía Lunar',
      description: 'Gana energía lunar diariamente y úsala para comprar entradas a eventos increíbles.',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800'
    },
    {
      icon: '🎫',
      title: 'NFTs como Entradas',
      description: 'Cada entrada es un NFT único y coleccionable en la blockchain.',
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800'
    },
    {
      icon: '🎵',
      title: '¡Comienza Ahora!',
      description: 'Explora eventos, compra tickets y vive experiencias inolvidables.',
      image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800'
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      router.push('/');
    }
  };

  const handleSkip = () => {
    router.push('/');
  };

  const currentStepData = steps[currentStep];

  return (
    <div className={styles.container}>
      <div className={styles.progressBar}>
        <div
          className={styles.progressFill}
          style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
        />
      </div>

      <button onClick={handleSkip} className={styles.skipButton}>
        Saltar
      </button>

      <div className={styles.content}>
        <div className={styles.imageContainer}>
          <img src={currentStepData.image} alt={currentStepData.title} />
        </div>

        <div className={styles.textContent}>
          <div className={styles.icon}>{currentStepData.icon}</div>
          <h1 className={styles.title}>{currentStepData.title}</h1>
          <p className={styles.description}>{currentStepData.description}</p>
        </div>
      </div>

      <div className={styles.controls}>
        <div className={styles.dots}>
          {steps.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentStep(index)}
              className={`${styles.dot} ${index === currentStep ? styles.active : ''}`}
              aria-label={`Ir al paso ${index + 1}`}
            />
          ))}
        </div>
        <button onClick={handleNext} className={styles.nextButton}>
          {currentStep === steps.length - 1 ? 'Comenzar' : 'Siguiente'}
        </button>
      </div>
    </div>
  );
}

