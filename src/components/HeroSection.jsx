import { Sparkles } from 'lucide-react';

export default function HeroSection() {
  return (
    <header className="hero-band">
      {/* Fairy lights garland */}
      <div className="hero-lights-wrap" aria-hidden="true">
        <svg viewBox="0 0 460 54" width="100%" height="54" preserveAspectRatio="none">
          <path
            d="M0,10 Q115,44 230,18 T460,12"
            fill="none"
            stroke="rgba(235, 202, 138, 0.55)"
            strokeWidth="2"
          />
          <circle cx="38" cy="21" r="4.5" fill="#FDE6A8" className="bulb-glow" />
          <circle cx="92" cy="29" r="4.5" fill="#F7C572" className="bulb-glow bulb-glow-2" />
          <circle cx="152" cy="28" r="4.5" fill="#FDE6A8" className="bulb-glow bulb-glow-3" />
          <circle cx="212" cy="20" r="4.5" fill="#F7C572" className="bulb-glow" />
          <circle cx="272" cy="18" r="4.5" fill="#FDE6A8" className="bulb-glow bulb-glow-2" />
          <circle cx="332" cy="25" r="4.5" fill="#F7C572" className="bulb-glow bulb-glow-3" />
          <circle cx="392" cy="22" r="4.5" fill="#FDE6A8" className="bulb-glow" />
          <circle cx="436" cy="15" r="4" fill="#F7C572" className="bulb-glow bulb-glow-2" />
        </svg>
      </div>

      {/* Warm Candles SVG */}
      <div className="hero-candles" aria-hidden="true">
        <svg width="78" height="58" viewBox="0 0 78 58" fill="none">
          {/* Left candle */}
          <ellipse cx="26" cy="15" rx="4.5" ry="7.5" fill="#FDE6A8" className="candle-flame" />
          <ellipse cx="26" cy="16.5" rx="2.2" ry="4" fill="#F59E0B" className="candle-flame" />
          <rect x="20" y="25" width="12" height="27" rx="3" fill="#FBF7F0" />
          <rect x="20" y="25" width="12" height="5" rx="2" fill="#EADCC7" />
          {/* Right taller candle */}
          <ellipse cx="50" cy="9" rx="5" ry="8.5" fill="#FDE6A8" className="candle-flame candle-flame-delay" />
          <ellipse cx="50" cy="11" rx="2.4" ry="4.5" fill="#F59E0B" className="candle-flame candle-flame-delay" />
          <rect x="43" y="20" width="14" height="32" rx="3" fill="#F6EFE4" />
          <rect x="43" y="20" width="14" height="5" rx="2" fill="#EADCC7" />
          {/* Pine sprig base */}
          <path d="M12 52 Q39 46 66 52" stroke="#185743" strokeWidth="5" strokeLinecap="round" />
          <circle cx="34" cy="51" r="3" fill="#B88437" />
          <circle cx="42" cy="52" r="2.6" fill="#D4A359" />
        </svg>
      </div>

      <span className="hero-eyebrow">
        <Sparkles size={13} aria-hidden="true" />
        Cena Navideña 2026
      </span>

      <h1 className="hero-title">Feliz Navidad</h1>
      <p className="hero-group-name">Al mejor equipo de Cotton On</p>
      <p className="hero-lead">
        Además de las cartas hechas a mano, quise regalarles este rincón especial para celebrar juntos el cierre de año.
      </p>
    </header>
  );
}
