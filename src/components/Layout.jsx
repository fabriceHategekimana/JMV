import { WhatsAppIcon } from './Icons.jsx';
import WhatsAppLink from './WhatsAppLink.jsx';

export function Nav() {
    return (
        <nav className="nav">
            <div className="wrap">
                <a href="#" className="logo">
                    <span className="logo-mark">JMV</span>
                    <span>SERVICE<br /><small>GENÈVE</small></span>
                </a>
                <div className="nav-links">
                    <WhatsAppLink className="btn btn-outline">
                        <WhatsAppIcon />
                        WhatsApp
                    </WhatsAppLink>
                </div>
            </div>
        </nav>
    );
}

export function Footer() {
    return (
        <footer>
            <div className="wrap">
                <div className="footer-grid">
                    <div>
                        <a href="#" className="logo" style={{ color: 'var(--white)', marginBottom: 14 }}>
                            <span className="logo-mark">JMV</span>
                            <span>SERVICE</span>
                        </a>
                        <p>Transport avec chauffeur et location de véhicules à Genève.</p>
                    </div>
                    <div>
                        <h4>Navigation</h4>
                        <ul>
                            <li><a href="#chauffeur">Avec chauffeur</a></li>
                            <li><a href="#flotte">Location de véhicules</a></li>
                            <li><a href="#fonctionnement">Comment ça marche</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4>Contact</h4>
                        <ul>
                            <li><WhatsAppLink>WhatsApp</WhatsAppLink></li>
                            <li>Genève, Suisse</li>
                        </ul>
                    </div>
                </div>
                <div className="footer-bottom">
                    &copy; {new Date().getFullYear()} JMV SERVICE – Tous droits réservés
                </div>
            </div>
        </footer>
    );
}

export function WhatsAppFloat() {
    return (
        <WhatsAppLink className="wa-float" aria-label="Nous contacter sur WhatsApp">
            <WhatsAppIcon />
        </WhatsAppLink>
    );
}
