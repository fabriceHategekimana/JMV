import { CONFIG, RIDE_CARGO, RIDE_TYPES, findVehicle, rideVehicle } from '../config.js';
import { fmtDateTime, plural, rentalDays } from './dates.js';

export const DEFAULT_MESSAGE = 'Bonjour JMV Service, je souhaite des informations sur vos services.';

export function whatsappUrl(text) {
    return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function openWhatsApp(text = DEFAULT_MESSAGE) {
    const url = whatsappUrl(text);
    const win = window.open(url, '_blank', 'noopener');
    if (!win) window.location.href = url;
}

/** Coordonnées communes aux deux demandes. */
function contactLines(f) {
    const lines = [
        `- *Nom :* ${f.firstName.trim()} ${f.lastName.trim()}`,
        `- *Téléphone :* ${f.phone.trim()}`
    ];
    if (f.email.trim()) lines.push(`- *Email :* ${f.email.trim()}`);
    if (f.message.trim()) lines.push('', `- *Message :* ${f.message.trim()}`);
    return lines;
}

export function buildRideMessage(f) {
    const v = rideVehicle(f.cargo);
    const lines = [
        '*Nouvelle demande de course avec chauffeur – JMV Service*',
        '',
        `- *Type de course :* ${RIDE_TYPES[f.type]}`,
        `- *Transport :* ${RIDE_CARGO[f.cargo]}${v ? ` (${v.name})` : ''}`,
        `- *Départ :* ${f.from.trim()}`
    ];
    const to = f.to.trim();
    if (to) lines.push(`- *${f.type === 'dispo' ? 'Destination' : 'Arrivée'} :* ${to}`);
    lines.push(`- *Date :* ${fmtDateTime(f.date, f.time)}`);
    if (f.type === 'retour') lines.push(`- *Retour :* ${fmtDateTime(f.backDate, f.backTime)}`);
    if (f.type === 'dispo') lines.push(`- *Durée :* ${f.hours} heures`);
    if (f.cargo === 'passagers') {
        lines.push(`- *Passagers :* ${f.passengers}`, `- *Bagages :* ${f.luggage}`);
    } else {
        lines.push(`- *Chargement :* ${f.load.trim()}`);
    }
    lines.push('', ...contactLines(f));
    return lines.join('\n');
}

export function buildRentalMessage(f) {
    const v = findVehicle(f.vehicle);
    const days = rentalDays(f.startDate, f.startTime, f.endDate, f.endTime);
    return [
        '*Nouvelle demande de location – JMV Service*',
        '',
        `- *Véhicule :* ${v.name} (${v.similar})`,
        `- *Prise en charge :* ${f.location.trim()}`,
        `- *Départ :* ${fmtDateTime(f.startDate, f.startTime)}`,
        `- *Retour :* ${fmtDateTime(f.endDate, f.endTime)}`,
        `- *Durée :* ${plural(days, 'jour')}`,
        '',
        ...contactLines(f)
    ].join('\n');
}
