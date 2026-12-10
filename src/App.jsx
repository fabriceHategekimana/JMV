import { useState } from 'react';
import Benefits from './components/Benefits.jsx';
import BookingWidget from './components/BookingWidget.jsx';
import Fleet from './components/Fleet.jsx';
import Hero from './components/Hero.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import { Footer, Nav, WhatsAppFloat } from './components/Layout.jsx';
import RentalSection, { initialRental } from './components/RentalSection.jsx';
import RideSection, { initialRide } from './components/RideSection.jsx';
import Toast, { useToast } from './components/Toast.jsx';
import { keepAfter } from './lib/dates.js';
import { scrollToId, useForm } from './lib/useForm.js';

const SENT_MESSAGE = 'WhatsApp s\'ouvre : appuyez sur « Envoyer » pour transmettre votre demande.';

export default function App() {
    // État partagé entre l'encart du haut, la flotte et les formulaires complets
    const [filter, setFilter] = useState('all');
    const ride = useForm(initialRide);
    const rental = useForm(initialRental);
    const [toast, showToast] = useToast();
    const onSent = () => showToast(SENT_MESSAGE);

    // Encart « avec chauffeur » -> pré-remplit le formulaire de course
    const handleQuickRide = ({ from, to, date, time }) => {
        ride.set((v) => ({ from, to, date, time, backDate: keepAfter(date, v.backDate) }));
        scrollToId('chauffeur');
    };

    // Encart « location » -> pré-remplit le formulaire de location et montre la flotte
    const handleQuickSearch = (q) => {
        rental.set(q);
        scrollToId('flotte');
    };

    const selectVehicle = (vehicle) => {
        rental.set({ vehicle });
        scrollToId('reserver');
    };

    return (
        <>
            <Nav />
            <Hero />
            <BookingWidget filter={filter} onFilter={setFilter}
                onQuickRide={handleQuickRide} onQuickSearch={handleQuickSearch} />
            <Benefits />
            <RideSection form={ride} onSent={onSent} />
            <Fleet filter={filter} onFilter={setFilter} selected={rental.values.vehicle} onSelect={selectVehicle} />
            <HowItWorks />
            <RentalSection form={rental} onSent={onSent} />
            <Footer />
            <WhatsAppFloat />
            <Toast {...toast} />
        </>
    );
}
