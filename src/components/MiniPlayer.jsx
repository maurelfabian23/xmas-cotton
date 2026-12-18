import { useMemo } from 'react';
import { Pause, Play } from 'lucide-react';
import { LYRICS } from '../data/lyrics';

export default function MiniPlayer({
  visible,
  isPlaying,
  currentTime,
  duration,
  onTogglePlay,
}) {
  const currentLine = useMemo(() => {
    let active = LYRICS[0];
    for (let i = 0; i < LYRICS.length; i += 1) {
      if (currentTime >= LYRICS[i].time) {
        active = LYRICS[i];
      } else {
        break;
      }
    }
    return active;
  }, [currentTime]);

  if (!visible) return null;

  const pct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <aside className="mini-player" aria-label="Mini reproductor">
      <div className="mini-player-row">
        <div className="mini-player-text">
          <p className="mini-player-title">All I Want for Christmas Is You</p>
          <p className="mini-player-lyric">{currentLine.es}</p>
        </div>

        <button
          type="button"
          className="icon-circle-btn is-gold"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pausar canción' : 'Reproducir canción'}
        >
          {isPlaying ? <Pause size={16} /> : <Play size={16} />}
        </button>
      </div>

      <div className="mini-progress-track" aria-hidden="true">
        <div className="mini-progress-fill" style={{ width: `${pct}%` }} />
      </div>
    </aside>
  );
}
