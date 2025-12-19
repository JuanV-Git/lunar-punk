import { useState, useEffect, useRef } from 'react';
import styles from '../styles/VideoPlayer.module.css';

export default function VideoPlayer({ video, isFullscreen, onFullscreenChange }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [quality, setQuality] = useState('auto');
  const [showSettings, setShowSettings] = useState(false);
  const [buffering, setBuffering] = useState(false);
  const iframeRef = useRef(null);
  const controlsTimeoutRef = useRef(null);

  // Construir URL del video con parámetros
  const getVideoUrl = () => {
    if (!video) return '';

    let url = video.youtubeUrl || `https://www.youtube.com/embed/${video.id}`;
    
    // Agregar parámetros para videos privados
    if (video.isPrivate && video.privateToken) {
      url += `?token=${video.privateToken}`;
    } else {
      url += '?';
    }

    // Parámetros de YouTube
    const params = new URLSearchParams();
    params.append('autoplay', isPlaying ? '1' : '0');
    params.append('controls', '1');
    params.append('modestbranding', '1');
    params.append('rel', '0');
    params.append('playsinline', '1');
    params.append('enablejsapi', '1');
    params.append('origin', window.location.origin);

    // Para videos privados, agregar token
    if (video.isPrivate && video.privateToken) {
      params.append('token', video.privateToken);
    }

    return url + (url.includes('?') ? '&' : '?') + params.toString();
  };

  // Ocultar controles automáticamente
  useEffect(() => {
    if (showControls && isPlaying) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 3000);
    }

    return () => {
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
    };
  }, [showControls, isPlaying]);

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    setShowControls(true);
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await iframeRef.current?.requestFullscreen();
        onFullscreenChange(true);
      } else {
        await document.exitFullscreen();
        onFullscreenChange(false);
      }
    } catch (error) {
      console.error('Error toggling fullscreen:', error);
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    setIsMuted(newVolume === 0);
  };

  const handlePlaybackRateChange = (rate) => {
    setPlaybackRate(rate);
    setShowSettings(false);
  };

  const handleQualityChange = (q) => {
    setQuality(q);
    setShowSettings(false);
  };

  if (!video) return null;

  return (
    <div
      className={`${styles.playerContainer} ${isFullscreen ? styles.fullscreen : ''}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        if (isPlaying) {
          setShowControls(false);
        }
      }}
    >
      <div className={styles.videoWrapper}>
        <iframe
          ref={iframeRef}
          src={getVideoUrl()}
          className={styles.videoFrame}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          title={video.title}
        />

        {buffering && (
          <div className={styles.bufferingIndicator}>
            <div className={styles.bufferingSpinner}></div>
            <p>Cargando video...</p>
          </div>
        )}

        {/* Controles personalizados */}
        {showControls && (
          <div className={styles.controls}>
            <div className={styles.controlsTop}>
              <button
                onClick={togglePlay}
                className={styles.controlButton}
                aria-label={isPlaying ? 'Pausar' : 'Reproducir'}
              >
                {isPlaying ? '⏸' : '▶'}
              </button>
            </div>

            <div className={styles.controlsBottom}>
              <div className={styles.progressBar}>
                <input
                  type="range"
                  min="0"
                  max={duration || 100}
                  value={currentTime}
                  className={styles.progressSlider}
                  aria-label="Tiempo de reproducción"
                />
                <div className={styles.timeDisplay}>
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              <div className={styles.controlsRow}>
                <div className={styles.controlsLeft}>
                  <button
                    onClick={toggleMute}
                    className={styles.controlButton}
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
                    className={styles.volumeSlider}
                    aria-label="Volumen"
                  />
                </div>

                <div className={styles.controlsRight}>
                  <div className={styles.settingsMenu}>
                    <button
                      onClick={() => setShowSettings(!showSettings)}
                      className={styles.controlButton}
                      aria-label="Configuración"
                    >
                      ⚙️
                    </button>
                    {showSettings && (
                      <div className={styles.settingsDropdown}>
                        <div className={styles.settingsSection}>
                          <label>Velocidad</label>
                          {[0.5, 0.75, 1, 1.25, 1.5, 2].map(rate => (
                            <button
                              key={rate}
                              onClick={() => handlePlaybackRateChange(rate)}
                              className={playbackRate === rate ? styles.active : ''}
                            >
                              {rate}x
                            </button>
                          ))}
                        </div>
                        <div className={styles.settingsSection}>
                          <label>Calidad</label>
                          {['auto', '1080p', '720p', '480p', '360p'].map(q => (
                            <button
                              key={q}
                              onClick={() => handleQualityChange(q)}
                              className={quality === q ? styles.active : ''}
                            >
                              {q}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  <button
                    onClick={toggleFullscreen}
                    className={styles.controlButton}
                    aria-label="Pantalla completa"
                  >
                    {isFullscreen ? '⛶' : '⛶'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

