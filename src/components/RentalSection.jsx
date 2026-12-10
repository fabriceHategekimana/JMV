import { useState } from 'react';
import { CONFIG, VEHICLES, findVehicle } from '../config.js';
import { fmtDateTime, isoInDays, keepAfter, plural, rentalDays, timeSlots } from '../lib/dates.js';
import { firstInvalidField, validateRental } from '../lib/validation.js';
import { buildRentalMessage, openWhatsApp } from '../lib/whatsapp.js';
import ContactFields from './ContactFields.jsx';
import { DateTime, Field, FormError } from './FormFields.jsx';
import SummaryCard from './SummaryCard.jsx';

const SLOTS = timeSlots(CONFIG.openingHour, CONFIG.closingHour);

export const initialRental = () => ({
    vehicle: '', location: 'Genève',
    startDate: isoInDays(1), startTime: '09:00',
    endDate: isoInDays(2), endTime: '09:00',
    firstName: '', lastName: '', phone: '', email: '', message: '',
    license: false
});

const INVALID_MESSAGES = {
    bLicense: 'Veuillez confirmer que vous avez un permis de conduire valide.',
    bVehicle: 'Veuillez sélectionner un véhicule.'
};

/** Location sans chauffeur. `form` vient de useForm (partagé avec la flotte et l'encart du haut). */
export default function RentalSection({ form, onSent }) {
    const { values: f, set, bind, bindCheckbox } = form;
    const [error, setError] = useState(null);

    const submit = (e) => {
        e.preventDefault();
        const invalid = firstInvalidField(e.currentTarget);
        if (invalid) {
            setError(invalid.type === 'email'
                ? 'L\'adresse email n\'est pas valide.'
                : INVALID_MESSAGES[invalid.id] || 'Veuillez remplir tous les champs obligatoires (*).');
            invalid.focus();
            return;
        }
        const err = validateRental(f);
        setError(err);
        if (err) return;
        openWhatsApp(buildRentalMessage(f));
        onSent();
    };

    return (
        <section className="reserve" id="reserver">
            <div className="wrap">
                <div className="section-head">
                    <span className="eyebrow">Location</span>
                    <h2>Finalisez votre location</h2>
                </div>

                <form className="reserve-grid" noValidate onSubmit={submit}>
                    <div className="card">
                        <div className="form-block">
                            <h3><span className="step-num">1</span> Véhicule et dates</h3>
                            <div className="form-grid">
                                <Field label="Véhicule *" htmlFor="bVehicle" full>
                                    <select id="bVehicle" required {...bind('vehicle')}>
                                        <option value="">-- Sélectionnez un véhicule --</option>
                                        {VEHICLES.map((v) => (
                                            <option key={v.id} value={v.id}>{v.name} – {v.similar}</option>
                                        ))}
                                    </select>
                                </Field>
                                <Field label="Lieu de prise en charge *" htmlFor="bLocation" full>
                                    <input type="text" id="bLocation" required placeholder="Ville ou adresse" {...bind('location')} />
                                </Field>
                                <Field label="Départ *" htmlFor="bStartDate">
                                    <DateTime id="bStartDate" date={f.startDate} time={f.startTime} slots={SLOTS}
                                        min={isoInDays(0)} timeLabel="Heure de départ"
                                        onDate={(startDate) => set((v) => ({ startDate, endDate: keepAfter(startDate, v.endDate) }))}
                                        onTime={(startTime) => set({ startTime })} />
                                </Field>
                                <Field label="Retour *" htmlFor="bEndDate">
                                    <DateTime id="bEndDate" date={f.endDate} time={f.endTime} slots={SLOTS}
                                        min={f.startDate} timeLabel="Heure de retour"
                                        onDate={(endDate) => set({ endDate })} onTime={(endTime) => set({ endTime })} />
                                </Field>
                            </div>
                        </div>

                        <ContactFields prefix="b" bind={bind}
                            messagePlaceholder="Précisez votre besoin : déménagement, nombre de km prévus, questions...">
                            <label className="checkbox full">
                                <input type="checkbox" id="bLicense" required {...bindCheckbox('license')} />
                                <span>Je confirme être titulaire d'un permis de conduire valide. *</span>
                            </label>
                        </ContactFields>
                        <FormError message={error} />
                    </div>

                    <RentalSummary f={f} />
                </form>
            </div>
        </section>
    );
}

function RentalSummary({ f }) {
    const v = findVehicle(f.vehicle);
    const days = rentalDays(f.startDate, f.startTime, f.endDate, f.endTime);
    return (
        <SummaryCard
            vehicle={v}
            placeholder="Aucun véhicule sélectionné"
            title={v ? v.name : 'Votre réservation'}
            subtitle={v ? `${v.similar} · ${v.specs.seats} places · ${v.specs.gearbox}` : 'Choisissez un véhicule dans la liste'}
            items={[
                { label: 'Départ', value: fmtDateTime(f.startDate, f.startTime) },
                { label: 'Retour', value: fmtDateTime(f.endDate, f.endTime) }
            ]}
            metaLabel="Durée"
            metaValue={days ? plural(days, 'jour') : '–'} />
    );
}
