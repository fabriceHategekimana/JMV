/* Helpers de dates. Les dates sont manipulées au format des <input type="date"> (AAAA-MM-JJ)
   et les heures au format HH:MM. */

export const pad = (n) => String(n).padStart(2, '0');

export const toISODate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export const addDays = (d, n) => {
    const x = new Date(d);
    x.setDate(x.getDate() + n);
    return x;
};

/** Date du jour + n jours, au format AAAA-MM-JJ. */
export const isoInDays = (n) => toISODate(addDays(new Date(), n));

export const combine = (date, time) => (date && time ? new Date(`${date}T${time}`) : null);

export const fmtDate = (d) =>
    d.toLocaleDateString('fr-CH', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });

export const fmtDateTime = (date, time) => {
    const d = combine(date, time);
    return d ? `${fmtDate(d)} à ${time.replace(':', 'h')}` : '–';
};

/** Créneaux d'une demi-heure entre `first` et `last` (inclus ; `last:30` seulement si `lastHalf`). */
export function timeSlots(first, last, lastHalf = false) {
    const slots = [];
    for (let h = first; h <= last; h++) {
        for (const m of ['00', '30']) {
            if (h === last && m === '30' && !lastHalf) continue;
            slots.push(`${pad(h)}:${m}`);
        }
    }
    return slots;
}

/** Nombre de jours de location (entamé = dû), ou null si les dates sont incomplètes/incohérentes. */
export function rentalDays(startDate, startTime, endDate, endTime) {
    const start = combine(startDate, startTime);
    const end = combine(endDate, endTime);
    if (!start || !end || end <= start) return null;
    return Math.max(1, Math.ceil((end - start) / 36e5 / 24));
}

export const plural = (n, word) => `${n} ${word}${n > 1 ? 's' : ''}`;

/** Quand la date de départ change, repousse la date de retour si elle devient antérieure. */
export const keepAfter = (start, end) => (end < start ? start : end);
