import { useState } from 'react';
import { CONFIG, RIDE_CARGO, RIDE_TYPES, rideVehicle } from '../config.js';
import { fmtDateTime, isoInDays, keepAfter, timeSlots } from '../lib/dates.js';
import { firstInvalidField, validateRide } from '../lib/validation.js';
import { buildRideMessage, openWhatsApp } from '../lib/whatsapp.js';
import ContactFields from './ContactFields.jsx';
import { ChoiceGroup, DateTime, Field, FormError, NumberOptions } from './FormFields.jsx';
import SummaryCard from './SummaryCard.jsx';

const R = CONFIG.ride;
const SLOTS = timeSlots(R.firstHour, R.lastHour, true);

export const initialRide = () => ({
    type: 'simple', cargo: 'passagers',
    from: '', to: '',
    date: isoInDays(1), time: '09:00',
    backDate: isoInDays(1), backTime: '18:00',
    hours: String(R.minHours), passengers: '1', luggage: '0', load: '',
    firstName: '', lastName: '', phone: '', email: '', message: ''
});

/** Course avec chauffeur. `form` vient de useForm (l'état est partagé avec l'encart du haut). */
export default function RideSection({ form, onSent }) {
    const { values: f, set, bind } = form;
    const [error, setError] = useState(null);
    const dispo = f.type === 'dispo';

    const submit = (e) => {
        e.preventDefault();
        const invalid = firstInvalidField(e.currentTarget);
        if (invalid) {
            setError(invalid.type === 'email'
                ? 'L\'adresse email n\'est pas valide.'
                : 'Veuillez remplir tous les champs obligatoires (*).');
            invalid.focus();
            return;
        }
        const err = validateRide(f);
        setError(err);
        if (err) return;
        openWhatsApp(buildRideMessage(f));
        onSent();
    };

    return (
        <section className="reserve" id="chauffeur">
            <div className="wrap">
                <div className="section-head">
                    <span className="eyebrow">Avec chauffeur</span>
                    <h2>Réservez votre course</h2>
                    <p>Personnes ou marchandises : nous vous conduisons où vous voulez. Prix sur devis.</p>
                </div>

                <form className="reserve-grid" noValidate onSubmit={submit}>
                    <div className="card">
                        <div className="form-block">
                            <h3><span className="step-num">1</span> Votre trajet</h3>
                            <div className="form-grid">
                                <Field label="Type de course *" full>
                                    <ChoiceGroup name="rType" options={RIDE_TYPES} value={f.type}
                                        onChange={(type) => set({ type })} />
                                </Field>
                                <Field label="Que transportons-nous ? *" full>
                                    <ChoiceGroup name="rCargo" options={RIDE_CARGO} value={f.cargo}
                                        onChange={(cargo) => set({ cargo })} />
                                </Field>
                                <Field label="Lieu de départ *" htmlFor="rFrom" full>
                                    <input type="text" id="rFrom" required placeholder="Adresse, gare, aéroport..."
                                        {...bind('from')} />
                                </Field>
                                <Field label={dispo ? 'Destination (facultatif)' : 'Lieu d\'arrivée *'} htmlFor="rTo" full>
                                    <input type="text" id="rTo" required={!dispo} placeholder="Adresse, gare, aéroport..."
                                        {...bind('to')} />
                                </Field>
                                <Field label="Date et heure de départ *" htmlFor="rDate" full={f.type === 'simple'}>
                                    <DateTime id="rDate" date={f.date} time={f.time} slots={SLOTS}
                                        min={isoInDays(0)} timeLabel="Heure de départ"
                                        onDate={(date) => set((v) => ({ date, backDate: keepAfter(date, v.backDate) }))}
                                        onTime={(time) => set({ time })} />
                                </Field>

                                {f.type === 'retour' && (
                                    <Field label="Date et heure du retour *" htmlFor="rBackDate">
                                        <DateTime id="rBackDate" date={f.backDate} time={f.backTime} slots={SLOTS}
                                            min={f.date} timeLabel="Heure du retour"
                                            onDate={(backDate) => set({ backDate })}
                                            onTime={(backTime) => set({ backTime })} />
                                    </Field>
                                )}
                                {dispo && (
                                    <Field label="Durée *" htmlFor="rHours">
                                        <select id="rHours" required {...bind('hours')}>
                                            <NumberOptions from={R.minHours} to={R.maxHours} format={(h) => `${h} heures`} />
                                        </select>
                                    </Field>
                                )}
                                {f.cargo === 'passagers' ? (
                                    <>
                                        <Field label="Passagers *" htmlFor="rPassengers">
                                            <select id="rPassengers" required {...bind('passengers')}>
                                                <NumberOptions from={1} to={R.maxPassengers} />
                                            </select>
                                        </Field>
                                        <Field label="Bagages" htmlFor="rLuggage">
                                            <select id="rLuggage" {...bind('luggage')}>
                                                <NumberOptions from={0} to={R.maxLuggage} />
                                            </select>
                                        </Field>
                                    </>
                                ) : (
                                    <Field label="Que faut-il transporter ? *" htmlFor="rLoad" full>
                                        <textarea id="rLoad" required {...bind('load')}
                                            placeholder="Ex : 10 cartons, un canapé, une machine à laver. Étage, ascenseur, aide au chargement souhaitée..." />
                                    </Field>
                                )}
                            </div>
                        </div>

                        <ContactFields prefix="r" bind={bind}
                            messagePlaceholder="Numéro de vol, siège enfant, étapes intermédiaires, questions..." />
                        <FormError message={error} />
                    </div>

                    <RideSummary f={f} />
                </form>
            </div>
        </section>
    );
}

function RideSummary({ f }) {
    const v = rideVehicle(f.cargo);
    const date = fmtDateTime(f.date, f.time);
    const from = f.from.trim();
    const to = f.to.trim();

    let last;
    if (f.type === 'retour') {
        last = { label: 'Arrivée, puis retour', value: `${to || '–'}, retour ${fmtDateTime(f.backDate, f.backTime)}` };
    } else if (f.type === 'dispo') {
        last = { label: 'Durée', value: `${f.hours} heures${to ? ', vers ' + to : ''}` };
    } else {
        last = { label: 'Arrivée', value: to || '–' };
    }

    return (
        <SummaryCard
            vehicle={v}
            title={RIDE_TYPES[f.type]}
            subtitle={`${RIDE_CARGO[f.cargo]}${v ? ' · ' + v.name : ''}`}
            items={[{ label: 'Départ', value: from ? `${from}, ${date}` : date }, last]}
            metaLabel="Tarif"
            metaValue="Sur devis" />
    );
}
