import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BookmarkCheck, Mail, RotateCw, Sparkles } from 'lucide-react';
import { LETTERS } from '../data/letters';
import LetterIcon from './LetterIcon';

const CARD_WIDTH = 132;
const CARD_GAP = 14;
const STEP = CARD_WIDTH + CARD_GAP;
const SET_WIDTH = LETTERS.length * STEP;
const STORAGE_KEY = 'cottonones_first_letter_id';

export default function LetterRoulette({ onOpenLetter, externalSpinSignal = 0 }) {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const offsetRef = useRef(SET_WIDTH);
  const isSpinningRef = useRef(false);
  const rafRef = useRef(0);

  const [isSpinning, setIsSpinning] = useState(false);
  const [winnerId, setWinnerId] = useState(null);
  const [savedLetterId, setSavedLetterId] = useState(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? Number(raw) : null;
      return LETTERS.some((l) => l.id === parsed) ? parsed : null;
    } catch {
      return null;
    }
  });

  const repeatedLetters = useMemo(() => [...LETTERS, ...LETTERS, ...LETTERS], []);

  const savedLetter = useMemo(
    () => LETTERS.find((l) => l.id === savedLetterId) || null,
    [savedLetterId]
  );

  const applyTransform = useCallback((virtualOffset) => {
    const track = trackRef.current;
    if (!track) return;
    const wrapped = (((virtualOffset % SET_WIDTH) + SET_WIDTH) % SET_WIDTH) + SET_WIDTH;
    track.style.transform = `translate3d(-${wrapped}px, 0, 0)`;
  }, []);

  // Idle continuous loop
  useEffect(() => {
    let lastTs = performance.now();

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      if (!isSpinningRef.current) {
        offsetRef.current += dt * 42;
        applyTransform(offsetRef.current);
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [applyTransform]);

  const handleSpin = useCallback(() => {
    if (isSpinningRef.current) return;

    const viewport = viewportRef.current;
    if (!viewport) return;

    isSpinningRef.current = true;
    setIsSpinning(true);
    setWinnerId(null);

    const targetIndex = Math.floor(Math.random() * LETTERS.length);
    const targetLetter = LETTERS[targetIndex];
    const viewportWidth = viewport.clientWidth || 390;

    // Canonical offset where targetIndex is dead center in viewport
    const canonicalCenter =
      (LETTERS.length + targetIndex) * STEP + CARD_WIDTH / 2 - viewportWidth / 2;
    const targetPhase = ((canonicalCenter % SET_WIDTH) + SET_WIDTH) % SET_WIDTH;

    const startOffset = offsetRef.current;
    const currentPhase = ((startOffset % SET_WIDTH) + SET_WIDTH) % SET_WIDTH;
    const forwardDelta = ((targetPhase - currentPhase) + SET_WIDTH) % SET_WIDTH;

    // Spin 3 full laps + exact delta to center target card
    const totalDistance = 3 * SET_WIDTH + forwardDelta;
    const durationMs = 3400;
    const startTime = performance.now();

    const animateSpin = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      // Fast acceleration into smooth dramatic deceleration (quintic ease-out)
      const eased = 1 - Math.pow(1 - t, 5);
      const current = startOffset + totalDistance * eased;

      offsetRef.current = current;
      applyTransform(current);

      if (t < 1) {
        requestAnimationFrame(animateSpin);
      } else {
        setWinnerId(targetLetter.id);

        setSavedLetterId((prev) => {
          if (prev !== null) return prev;
          try {
            window.localStorage.setItem(STORAGE_KEY, String(targetLetter.id));
          } catch {
            // ignore storage errors
          }
          return targetLetter.id;
        });

        setTimeout(() => {
          isSpinningRef.current = false;
          setIsSpinning(false);
          onOpenLetter(targetLetter);
        }, 480);
      }
    };

    requestAnimationFrame(animateSpin);
  }, [applyTransform, onOpenLetter]);

  useEffect(() => {
    if (externalSpinSignal > 0) {
      handleSpin();
    }
  }, [externalSpinSignal, handleSpin]);

  return (
    <section className="section-block paper-surface" aria-labelledby="letters-heading">
      <div className="section-header">
        <span className="section-kicker">
          <Mail size={13} aria-hidden="true" />
          15 mensajes al azar
        </span>
        <h2 id="letters-heading" className="section-heading">
          Elige tu carta
        </h2>
        <p className="section-desc">
          Gira la ruleta navideña y descubre el mensaje que te tocó esta noche.
        </p>
      </div>

      {savedLetter && (
        <button
          type="button"
          className="roulette-saved-pill"
          onClick={() => onOpenLetter(savedLetter)}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <BookmarkCheck size={17} color="#7d161b" aria-hidden="true" />
            Tu carta de esta noche: #{savedLetter.number} · {savedLetter.title}
          </span>
          <span style={{ color: '#7d161b', fontSize: '0.78rem' }}>Abrir</span>
        </button>
      )}

      <div ref={viewportRef} className="roulette-viewport" aria-label="Carrusel de cartas navideñas">
        <div className={`roulette-center-guide ${isSpinning ? 'is-spinning' : ''}`} aria-hidden="true">
          <span className="roulette-pointer-top" />
          <span className="roulette-pointer-bottom" />
        </div>

        <div ref={trackRef} className="roulette-track">
          {repeatedLetters.map((letter, idx) => {
            const isAccent = letter.id % 2 === 0;
            const isWinner = winnerId === letter.id;
            return (
              <div
                key={`${letter.id}-${idx}`}
                className={`roulette-card ${isAccent ? 'is-burgundy-accent' : ''} ${
                  isWinner ? 'is-winner' : ''
                }`}
              >
                <span className="roulette-card-num">Carta #{letter.number}</span>
                <div className="roulette-card-seal">
                  <LetterIcon name={letter.icon} size={18} />
                </div>
                <span className="roulette-card-tag">{letter.category}</span>
              </div>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        className="btn-primary"
        onClick={handleSpin}
        disabled={isSpinning}
      >
        {isSpinning ? (
          <>
            <RotateCw size={18} aria-hidden="true" />
            Eligiendo tu carta...
          </>
        ) : (
          <>
            <Sparkles size={18} aria-hidden="true" />
            {savedLetter ? 'Girar otra vez' : 'Elegir carta'}
          </>
        )}
      </button>

      <p className="roulette-hint">
        La primera carta que obtengas queda guardada en tu celular para recordarla toda la noche.
      </p>
    </section>
  );
}
