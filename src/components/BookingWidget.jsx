import { useState } from 'react';
import { CONFIG, VEHICLE_TYPES } from '../config.js';
import { isoInDays, keepAfter, timeSlots } from '../lib/dates.js';
import { useForm } from '../lib/useForm.js';
import { validateRental, validateRide } from '../lib/validation.js';
import { DateTime, Field, FilterChips, FormError } from './FormFields.jsx';
import { CarIcon, ChauffeurIcon } from './Icons.jsx';

const RIDE_SLOTS = timeSlots(CONFIG.ride.firstHour, CONFIG.ride.lastHour, true);
const RENTAL_SLOTS = timeSlots(CONFIG.openingHour, CONFIG.closingHour);

const TABS = [
    { id: 'chauffeur', label: 'Avec chauffeur', icon: ChauffeurIcon },
    { id: 'location', label: 'Location de véhicule', icon: CarIcon }
];

/** Encart de recherche rapide en haut de page : pré-remplit les formulaires complets. */
export default function BookingWidget({ filter, onFilter, onQuickRide, onQuickSearch }) {
    const [service, setService] = useState('chauffeur');

    return (
        <div className="wrap widget-wrap">
            <div className="widget">
                <div className="service-tabs" role="tablist">
                    {TABS.map(({ id, label, icon: Icon }) => (
                        <button type="button" key={id} role="tab" aria-selected={service === id}
                            className={'service-tab' + (service === id ? ' active' : '')}
                            onClick={() => setService(id)}>
                            <Icon />
                            {label}
                        </button>
                    ))}
                </div>
                {/* Les deux panneaux restent montés : la saisie est conservée en changeant d'onglet */}
                <QuickRide hidden={service !== 'chauffeur'} onSubmit={onQuickRide} />
                <QuickSearch hidden={service !== 'location'} filter={filter} onFilter={onFilter}
                    onSubmit={onQuickSearch} />
            </div>
        </div>
    );
}

function QuickRide({ hidden, onSubmit }) {
    const { values, set, bind } = useForm({ from: '', to: '', date: isoInDays(1), time: '09:00' });
    const [error, setError] = useState(null);

    const submit = (e) => {
        e.preventDefault();
        const err = validateRide({ type: 'simple', ...values });
        setError(err);
        if (!err) onSubmit(values);
    };

    return (
        <form className="widget-panel" hidden={hidden} noValidate onSubmit={submit}>
            <div className="widget-grid ride">
                <Field label="Départ" htmlFor="qrFrom">
                    <input type="text" id="qrFrom" placeholder="Adresse, gare, aéroport..." {...bind('from')} />
                </Field>
                <Field label="Arrivée" htmlFor="qrTo">
                    <input type="text" id="qrTo" placeholder="Adresse, gare, aéroport..." {...bind('to')} />
                </Field>
                <Field label="Date et heure" htmlFor="qrDate">
                    <DateTime id="qrDate" date={values.date} time={values.time} slots={RIDE_SLOTS}
                        min={isoInDays(0)} timeLabel="Heure de départ"
                        onDate={(date) => set({ date })} onTime={(time) => set({ time })} />
                </Field>
                <button type="submit" className="btn btn-orange">Continuer</button>
            </div>
            <FormError message={error} />
        </form>
    );
}

function QuickSearch({ hidden, filter, onFilter, onSubmit }) {
    const { values, set, bind } = useForm({
        location: 'Genève',
        startDate: isoInDays(1), startTime: '09:00',
        endDate: isoInDays(2), endTime: '09:00'
    });
    const [error, setError] = useState(null);

    const submit = (e) => {
        e.preventDefault();
        const err = validateRental(values);
        setError(err);
        if (!err) onSubmit(values);
    };

    return (
        <form className="widget-panel" hidden={hidden} noValidate onSubmit={submit}>
            <FilterChips className="widget-tabs" types={VEHICLE_TYPES} value={filter} onChange={onFilter}
                allLabel="Tous les véhicules" />
            <div className="widget-grid">
                <Field label="Lieu de prise en charge" htmlFor="qLocation" className="field-loc">
                    <input type="text" id="qLocation" placeholder="Ville ou adresse" {...bind('location')} />
                </Field>
                <Field label="Départ" htmlFor="qStartDate">
                    <DateTime id="qStartDate" date={values.startDate} time={values.startTime} slots={RENTAL_SLOTS}
                        min={isoInDays(0)} timeLabel="Heure de départ"
                        onDate={(startDate) => set((v) => ({ startDate, endDate: keepAfter(startDate, v.endDate) }))}
                        onTime={(startTime) => set({ startTime })} />
                </Field>
                <Field label="Retour" htmlFor="qEndDate">
                    <DateTime id="qEndDate" date={values.endDate} time={values.endTime} slots={RENTAL_SLOTS}
                        min={values.startDate} timeLabel="Heure de retour"
                        onDate={(endDate) => set({ endDate })} onTime={(endTime) => set({ endTime })} />
                </Field>
                <button type="submit" className="btn btn-orange">Voir les véhicules</button>
            </div>
            <FormError message={error} />
        </form>
    );
}
