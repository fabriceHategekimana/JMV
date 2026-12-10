import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import App from '../src/App.jsx';
import { keepAfter, rentalDays, timeSlots } from '../src/lib/dates.js';
import { validateRental, validateRide } from '../src/lib/validation.js';
import { buildRentalMessage, buildRideMessage, whatsappUrl } from '../src/lib/whatsapp.js';

const contact = { firstName: ' Jean ', lastName: 'Dupont', phone: '+41 79 000 00 00', email: '', message: '' };
const NOW = new Date('2030-01-01T08:00');

describe('dates', () => {
    it('génère les créneaux de location (7h → 20h, sans 20h30)', () => {
        const s = timeSlots(7, 20);
        expect(s[0]).toBe('07:00');
        expect(s.at(-1)).toBe('20:00');
        expect(s).toHaveLength(27);
    });
    it('génère les créneaux chauffeur 24h/24 (jusqu\'à 23h30)', () => {
        expect(timeSlots(0, 23, true)).toHaveLength(48);
    });
    it('compte les jours de location entamés', () => {
        expect(rentalDays('2030-01-02', '09:00', '2030-01-03', '09:00')).toBe(1);
        expect(rentalDays('2030-01-02', '09:00', '2030-01-03', '09:30')).toBe(2);
        expect(rentalDays('2030-01-02', '09:00', '2030-01-02', '08:00')).toBeNull();
    });
    it('repousse la date de retour si elle précède le départ', () => {
        expect(keepAfter('2030-01-05', '2030-01-03')).toBe('2030-01-05');
        expect(keepAfter('2030-01-05', '2030-01-07')).toBe('2030-01-07');
    });
});

describe('validation', () => {
    it('refuse une location dans le passé ou avec un retour avant le départ', () => {
        expect(validateRental({ startDate: '2029-12-31', startTime: '09:00', endDate: '2030-01-02', endTime: '09:00' }, NOW))
            .toMatch(/futur/);
        expect(validateRental({ startDate: '2030-01-02', startTime: '09:00', endDate: '2030-01-02', endTime: '09:00' }, NOW))
            .toMatch(/retour/);
        expect(validateRental({ startDate: '2030-01-02', startTime: '09:00', endDate: '2030-01-03', endTime: '09:00' }, NOW))
            .toBeNull();
    });
    it('vérifie le retour seulement pour un aller-retour', () => {
        const ride = { date: '2030-01-02', time: '09:00', backDate: '2030-01-02', backTime: '08:00' };
        expect(validateRide({ ...ride, type: 'simple' }, NOW)).toBeNull();
        expect(validateRide({ ...ride, type: 'retour' }, NOW)).toMatch(/retour/);
    });
});

describe('messages WhatsApp', () => {
    it('construit une demande de course passagers', () => {
        const msg = buildRideMessage({
            type: 'simple', cargo: 'passagers', from: 'Gare Cornavin', to: 'Aéroport',
            date: '2030-01-02', time: '09:00', passengers: '2', luggage: '3', ...contact
        });
        expect(msg).toContain('*Type de course :* Trajet simple');
        expect(msg).toContain('*Transport :* Passagers (Lexus RX 400h)');
        expect(msg).toContain('*Arrivée :* Aéroport');
        expect(msg).toContain('*Passagers :* 2');
        expect(msg).toContain('*Nom :* Jean Dupont');
        expect(msg).not.toContain('Email');
    });
    it('construit une mise à disposition pour marchandises', () => {
        const msg = buildRideMessage({
            type: 'dispo', cargo: 'marchandises', from: 'Carouge', to: '', hours: '4', load: '10 cartons',
            date: '2030-01-02', time: '09:00', ...contact, email: 'a@b.ch'
        });
        expect(msg).toContain('(Mercedes-Benz Sprinter 313 CDI)');
        expect(msg).toContain('*Durée :* 4 heures');
        expect(msg).toContain('*Chargement :* 10 cartons');
        expect(msg).not.toContain('Destination');
        expect(msg).toContain('*Email :* a@b.ch');
    });
    it('construit une demande de location', () => {
        const msg = buildRentalMessage({
            vehicle: 'sprinter', location: 'Genève',
            startDate: '2030-01-02', startTime: '09:00', endDate: '2030-01-04', endTime: '09:00',
            ...contact, message: 'Déménagement'
        });
        expect(msg).toContain('*Véhicule :* Mercedes-Benz Sprinter 313 CDI (Fourgon utilitaire)');
        expect(msg).toContain('*Durée :* 2 jours');
        expect(msg).toContain('*Message :* Déménagement');
    });
    it('encode le texte dans l\'URL wa.me', () => {
        expect(whatsappUrl('a b')).toBe('https://wa.me/41779473582?text=a%20b');
    });
});

describe('page', () => {
    it('se rend sans erreur avec toutes les sections', () => {
        const html = renderToString(createElement(App));
        for (const id of ['chauffeur', 'flotte', 'fonctionnement', 'reserver']) {
            expect(html).toContain(`id="${id}"`);
        }
        expect(html).toContain('Lexus RX 400h');
    });
});
