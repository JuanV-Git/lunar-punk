import { useState, useRef, useEffect } from 'react';
import styles from '../styles/AudioAmbiencePlayer.module.css';

export default function AudioAmbiencePlayer({ ticket, onClose }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isDownloaded, setIsDownloaded] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio) return;
    const newTime = parseFloat(e.target.value);
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleVolumeChange = (e) => {
    const audio = audioRef.current;
    if (!audio) return;
    const newVolume = parseFloat(e.target.value);
    audio.volume = newVolume;
    setVolume(newVolume);
    setIsMuted(newVolume === 0);
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      // Simular descarga (en producción sería descarga real)
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // En producción, aquí se descargaría el archivo
      const link = document.createElement('a');
      link.href = ticket.audioUrl;
      link.download = `${ticket.audioTitle || 'audio'}.mp3`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      setIsDownloaded(true);
      setTimeout(() => setIsDownloaded(false), 3000);
    } catch (error) {
      console.error('Error descargando audio:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  const formatTime = (seconds) => {
    if (!seconds || isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <div className={styles.headerContent}>
            <div className={styles.audioIcon}>🎵</div>
            <div>
              <h2>{ticket.audioTitle || 'Audio de Ambiencia'}</h2>
              <p className={styles.eventName}>{ticket.eventName}</p>
            </div>
          </div>
          <button onClick={onClose} className={styles.closeButton}>×</button>
        </div>

        <div className={styles.content}>
          <div className={styles.illustration}>
            <div className={styles.illustrationIcon}>🌙</div>
            <p className={styles.illustrationText}>
              Revive los momentos especiales de este evento
            </p>
          </div>

          <audio
            ref={audioRef}
            src={ticket.audioUrl}
            preload="metadata"
          />

          <div className={styles.player}>
            <div className={styles.progressSection}>
              <input
                type="range"
                min="0"
                max={duration || 100}
                value={currentTime}
                onChange={handleSeek}
                className={styles.progressBar}
                aria-label="Tiempo de reproducción"
              />
              <div className={styles.timeDisplay}>
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            <div className={styles.controls}>
              <button
                onClick={togglePlay}
                className={styles.playButton}
                aria-label={isPlaying ? 'Pausar' : 'Reproducir'}
              >
                {isPlaying ? '⏸' : '▶'}
              </button>

              <div className={styles.volumeSection}>
                <button
                  onClick={toggleMute}
                  className={styles.volumeButton}
                  aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
                >
                  {isMuted ? '🔇' : '🔊'}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className={styles.volumeBar}
                  aria-label="Volumen"
                />
              </div>

              <button
                onClick={handleDownload}
                disabled={isDownloading}
                className={styles.downloadButton}
                aria-label="Descargar audio"
              >
                {isDownloading ? '⏳' : isDownloaded ? '✓' : '⬇️'}
                <span>{isDownloading ? 'Descargando...' : isDownloaded ? 'Descargado' : 'Descargar'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

