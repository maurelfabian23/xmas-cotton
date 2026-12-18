import { ArrowUp, Snowflake, Sparkles } from 'lucide-react';

export default function FooterSection({ snowEnabled, onToggleSnow }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-band">
      <div className="footer-badge-card">
        <span className="section-kicker is-light">
          <Sparkles size={13} aria-hidden="true" />
          Navidad 2026
        </span>
        <h2 className="footer-title">¡Salud por el mejor equipo de Cotton On!</h2>
        <p className="footer-copy">
          Gracias por las risas, el aguante de este año y por compartir esta cena. Que el 2027 nos encuentre unidos, sanos y celebrando muchas metas más.
        </p>
      </div>

      <div className="footer-controls">
        <button
          type="button"
          className="footer-pill-btn"
          onClick={onToggleSnow}
        >
          <Snowflake size={14} aria-hidden="true" />
          {snowEnabled ? 'Pausar nieve' : 'Activar nieve'}
        </button>

        <button
          type="button"
          className="footer-pill-btn"
          onClick={scrollToTop}
        >
          <ArrowUp size={14} aria-hidden="true" />
          Volver arriba
        </button>
      </div>
    </footer>
  );
}
