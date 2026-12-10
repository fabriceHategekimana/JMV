/* =========================================================
   CONFIGURATION — à modifier
   ========================================================= */
import sprinter1 from './assets/img/voiture1.png';
import sprinter2 from './assets/img/voiture2.jpeg';
import lexus1 from './assets/img/voiture4.png';
import lexus2 from './assets/img/voiture3.png';

export const CONFIG = {
    // Numéro WhatsApp qui reçoit les demandes.
    // Format international, chiffres uniquement, sans "+" ni "00" (ex : 41791234567)
    whatsappNumber: '41779473582',
    openingHour: 7,   // location : première heure proposée
    closingHour: 20,  // location : dernière heure proposée

    // Courses avec chauffeur
    ride: {
        passengersVehicle: 'lexus',     // véhicule utilisé pour les passagers (id dans VEHICLES)
        goodsVehicle: 'sprinter',       // véhicule utilisé pour les marchandises
        maxPassengers: 4,
        maxLuggage: 6,
        minHours: 2,                    // mise à disposition : durée minimum
        maxHours: 12,                   // mise à disposition : durée maximum
        firstHour: 0,                   // heures proposées (0 à 23 = 24h/24)
        lastHour: 23
    }
};

// Liste des véhicules : ajoutez / modifiez ici.
// Pour une nouvelle photo : placez-la dans src/assets/img/ et importez-la en haut du fichier.
export const VEHICLES = [
    {
        id: 'sprinter',
        name: 'Mercedes-Benz Sprinter 313 CDI',
        similar: 'Fourgon utilitaire',
        type: 'utilitaire',
        images: [sprinter1, sprinter2],
        specs: { seats: 3, gearbox: 'Manuelle', fuel: 'Diesel', extra: 'Grand volume' },
        price: 'Sur demande'
    },
    {
        id: 'lexus',
        name: 'Lexus RX 400h',
        similar: 'SUV hybride',
        type: 'voiture',
        images: [lexus1, lexus2],
        specs: { seats: 5, gearbox: 'Automatique', fuel: 'Hybride', extra: '5 portes' },
        price: 'Sur demande'
    }
];

export const VEHICLE_TYPES = [
    { value: 'all', label: 'Tous' },
    { value: 'voiture', label: 'Voitures' },
    { value: 'utilitaire', label: 'Utilitaires' }
];

export const RIDE_TYPES = { simple: 'Trajet simple', retour: 'Aller-retour', dispo: 'Mise à disposition' };
export const RIDE_CARGO = { passagers: 'Passagers', marchandises: 'Marchandises / déménagement' };

export const findVehicle = (id) => VEHICLES.find((v) => v.id === id);

export const rideVehicle = (cargo) =>
    findVehicle(cargo === 'passagers' ? CONFIG.ride.passengersVehicle : CONFIG.ride.goodsVehicle);
