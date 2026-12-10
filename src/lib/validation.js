import { combine } from './dates.js';

export function validateRental({ startDate, startTime, endDate, endTime }, now = new Date()) {
    const start = combine(startDate, startTime);
    const end = combine(endDate, endTime);
    if (!start || !end) return 'Veuillez indiquer les dates de départ et de retour.';
    if (start < now) return 'La date de départ doit être dans le futur.';
    if (end <= start) return 'La date de retour doit être après la date de départ.';
    return null;
}

export function validateRide({ type, date, time, backDate, backTime }, now = new Date()) {
    const start = combine(date, time);
    if (!start) return 'Veuillez indiquer la date et l\'heure de départ.';
    if (start < now) return 'La date de départ doit être dans le futur.';
    if (type === 'retour') {
        const back = combine(backDate, backTime);
        if (!back || back <= start) return 'Le retour doit être après le départ.';
    }
    return null;
}

/**
 * Vérifie les champs natifs du formulaire (required, type="email"...).
 * Renvoie le premier champ invalide ou null. Les champs non affichés ne sont pas rendus
 * par React, ils ne sont donc pas vérifiés.
 */
export function firstInvalidField(form) {
    const fields = [...form.elements].filter((el) => el.willValidate);
    // D'abord les champs obligatoires, puis les formats (email...)
    return fields.find((el) => el.required && !el.checkValidity())
        || fields.find((el) => !el.checkValidity())
        || null;
}
