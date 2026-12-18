import { useEffect, useMemo, useRef } from 'react';
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { LYRICS } from '../data/lyrics';

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export default function LyricsPlayer({
  sectionRef,
  isPlaying,
  isMuted,
  currentTime,
  duration,
  onTogglePlay,
  onToggleMute,
  onSeek,
}) {
  const viewportRef = useRef(null);
  const lineRefs = useRef([]);

  const activeIndex = useMemo(() => {
    let idx = 0;
    for (let i = 0; i < LYRICS.length; i += 1) {
      if (currentTime >= LYRICS[i].time) {
        idx = i;
      } else {
        break;
      }
    }
    return idx;
  }, [currentTime]);

  useEffect(() => {
    const viewport = viewportRef.current;
    const activeEl = lineRefs.current[activeIndex];
    if (!viewport || !activeEl) return;

    const targetTop =
      activeEl.offsetTop - viewport.clientHeight / 2 + activeEl.clientHeight / 2;
    viewport.scrollTo({
      top: Math.max(0, targetTop),
      behavior: 'smooth',
    });
  }, [activeIndex]);

  const safeDuration = duration > 0 ? duration : 241;

  return (
    <section
      ref={sectionRef}
      className="forest-band"
      aria-labelledby="lyrics-heading"
    >
      <div className="section-header">
        <span className="section-kicker is-light">
          <Music size={13} aria-hidden="true" />
          Banda sonora
        </span>
        <h2 id="lyrics-heading" className="section-heading is-light">
          Para cantar juntos
        </h2>
        <p className="section-desc is-light">
          Sigue la letra en vivo en español o toca cualquier frase para saltar a ese momento.
        </p>
      </div>

      <div className="player-card">
        <div className="player-top">
          <div className="player-track-info">
            <div className={`player-disc ${isPlaying ? 'is-playing' : ''}`} aria-hidden="true">
              <Music size={18} />
            </div>
            <div style={{ minWidth: 0 }}>
              <p className="player-song-title">All I Want for Christmas Is You</p>
              <p className="player-song-artist">Letra sincronizada · ES / EN</p>
            </div>
          </div>

          <div className="player-controls-row">
            <button
              type="button"
              className="icon-circle-btn"
              onClick={onToggleMute}
              aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
            >
              {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
            <button
              type="button"
              className="icon-circle-btn is-gold"
              onClick={onTogglePlay}
              aria-label={isPlaying ? 'Pausar canción' : 'Reproducir canción'}
            >
              {isPlaying ? <Pause size={17} /> : <Play size={17} />}
            </button>
          </div>
        </div>

        <div className="progress-wrap">
          <input
            type="range"
            className="progress-range"
            min={0}
            max={safeDuration}
            step={0.1}
            value={Math.min(currentTime, safeDuration)}
            onChange={(e) => onSeek(Number(e.target.value))}
            aria-label="Progreso de la canción"
          />
          <div className="progress-times">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(safeDuration)}</span>
          </div>
        </div>

        <div
          ref={viewportRef}
          className="lyrics-viewport"
          aria-live="off"
          aria-label="Letra de la canción sincronizada"
        >
          {LYRICS.map((line, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={line.id}
                ref={(el) => {
                  lineRefs.current[index] = el;
                }}
                type="button"
                className={`lyric-line ${isActive ? 'is-active' : ''} ${
                  line.isInstrumental ? 'is-instrumental' : ''
                }`}
                onClick={() => onSeek(line.time)}
                aria-current={isActive ? 'true' : undefined}
              >
                <span className="lyric-es">{line.es}</span>
                <span className="lyric-en">{line.en}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
