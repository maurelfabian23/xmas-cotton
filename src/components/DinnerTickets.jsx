import { Calendar, Clock, MapPin, Sparkles } from 'lucide-react';

const TICKETS = [
  {
    id: 'fecha',
    label: 'Fecha',
    value: 'Hoy',
    variant: 'is-burgundy',
    Icon: Calendar,
  },
  {
    id: 'hora',
    label: 'Hora',
    value: 'Ahorita',
    variant: 'is-forest',
    Icon: Clock,
  },
  {
    id: 'lugar',
    label: 'Lugar',
    value: 'En la chamba',
    variant: 'is-burgundy',
    Icon: MapPin,
  },
];

export default function DinnerTickets() {
  return (
    <section className="section-block paper-surface" aria-labelledby="dinner-heading">
      <div className="section-header">
        <span className="section-kicker">
          <Sparkles size={13} aria-hidden="true" />
          Punto de encuentro
        </span>
        <h2 id="dinner-heading" className="section-heading">
          Detalles de la cena
        </h2>
        <p className="section-desc">
          Un momento sencillo, buena compañía y nuestras cartas para cerrar el año como se merece.
        </p>
      </div>

      <div className="tickets-stack">
        {TICKETS.map(({ id, label, value, variant, Icon }) => (
          <article key={id} className={`ticket-card ${variant}`}>
            <div className="ticket-icon-box" aria-hidden="true">
              <Icon size={20} />
            </div>
            <div className="ticket-meta">
              <span className="ticket-label">{label}</span>
              <span className="ticket-value">{value}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
