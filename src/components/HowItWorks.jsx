const STEPS = [
    { title: 'Décrivez votre besoin', text: 'Une course avec chauffeur ou un véhicule à louer, avec la date et l\'heure.' },
    { title: 'Envoyez sur WhatsApp', text: 'Votre demande s\'ouvre pré-remplie dans WhatsApp, il suffit d\'appuyer sur « Envoyer ».' },
    { title: 'Recevez votre devis', text: 'Nous vous confirmons la disponibilité et le prix.' }
];

export default function HowItWorks() {
    return (
        <section id="fonctionnement" style={{ paddingTop: 0 }}>
            <div className="wrap">
                <div className="section-head">
                    <span className="eyebrow">Simple et rapide</span>
                    <h2>Comment ça marche</h2>
                </div>
                <div className="steps">
                    {STEPS.map((s) => (
                        <div className="step" key={s.title}>
                            <h3>{s.title}</h3>
                            <p>{s.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
