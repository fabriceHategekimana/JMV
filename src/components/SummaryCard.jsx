import { WhatsAppIcon } from './Icons.jsx';

/**
 * Carte récapitulative à droite des formulaires.
 * `items` : [{ label, value }] affichés sur la frise.
 */
export default function SummaryCard({ vehicle, placeholder, title, subtitle, items, metaLabel, metaValue }) {
    return (
        <aside className="card summary">
            <div className="summary-img">
                {vehicle
                    ? <img src={vehicle.images[0]} alt={vehicle.name} />
                    : placeholder && <div className="placeholder">{placeholder}</div>}
            </div>
            <div className="summary-body">
                <h4>{title}</h4>
                <div className="sub">{subtitle}</div>
                <div className="timeline">
                    {items.map((it) => (
                        <div className="tl-item" key={it.label}>
                            <small>{it.label}</small>
                            <span>{it.value}</span>
                        </div>
                    ))}
                </div>
                <div className="duration">
                    <span>{metaLabel}</span>
                    <strong>{metaValue}</strong>
                </div>
                <button type="submit" className="btn btn-wa">
                    <WhatsAppIcon />
                    Envoyer sur WhatsApp
                </button>
                <p className="summary-note">
                    WhatsApp s'ouvre avec votre demande pré-remplie, il ne reste qu'à appuyer sur « Envoyer ».
                </p>
            </div>
        </aside>
    );
}
