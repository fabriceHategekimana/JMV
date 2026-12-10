import { ChatIcon, PinIcon, ShieldIcon } from './Icons.jsx';

const BENEFITS = [
    { icon: ChatIcon, title: 'Réservation via WhatsApp', text: 'Votre demande arrive directement chez nous, réponse rapide garantie.' },
    { icon: ShieldIcon, title: 'Véhicules entretenus', text: 'Des véhicules contrôlés régulièrement et prêts à rouler.' },
    { icon: PinIcon, title: 'Basés à Genève', text: 'Une agence locale, flexible et à votre écoute.' }
];

export default function Benefits() {
    return (
        <div className="benefits">
            <div className="wrap benefits-grid">
                {BENEFITS.map(({ icon: Icon, title, text }) => (
                    <div className="benefit" key={title}>
                        <div className="benefit-icon"><Icon /></div>
                        <div>
                            <h3>{title}</h3>
                            <p>{text}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
