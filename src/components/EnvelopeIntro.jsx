import { MailOpen, Music, Sparkles } from 'lucide-react';

export default function EnvelopeIntro({ isOpening, onOpen }) {
  return (
    <div
      className={`intro-overlay ${isOpening ? 'is-opening' : ''}`}
      role="region"
      aria-label="Bienvenida navideña"
    >
      <div className="intro-card">
        <span className="intro-badge">
          <Sparkles size={13} aria-hidden="true" />
          Los Cottonones · Navidad 2026
        </span>

        <h1 className="intro-title">Una carta diferente para esta noche</h1>
        <p className="intro-subtitle">
          Además de las cartas escritas a mano, preparé este detalle con música y un mensaje especial para cada uno.
        </p>

        <div className="envelope-visual" aria-hidden="true">
          <div className="envelope-flap" />
          <div className="envelope-pocket" />
          <div className="wax-seal">
            <Music size={20} />
          </div>
        </div>

        <button
          type="button"
          className="btn-primary"
          onClick={() => onOpen(true)}
        >
          <MailOpen size={18} aria-hidden="true" />
          Abrir sorpresa navideña
        </button>

        <button
          type="button"
          className="btn-ghost-link"
          onClick={() => onOpen(false)}
        >
          Entrar sin música
        </button>
      </div>
    </div>
  );
}
