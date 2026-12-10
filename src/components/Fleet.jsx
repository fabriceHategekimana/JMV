import { useState } from 'react';
import { VEHICLES, VEHICLE_TYPES } from '../config.js';
import { FilterChips } from './FormFields.jsx';
import { BoxIcon, ChevronLeft, ChevronRight, FuelIcon, GearboxIcon, SeatsIcon } from './Icons.jsx';

export default function Fleet({ filter, onFilter, selected, onSelect }) {
    const vehicles = VEHICLES.filter((v) => filter === 'all' || v.type === filter);
    return (
        <section id="flotte">
            <div className="wrap">
                <div className="section-head">
                    <span className="eyebrow">Location sans chauffeur</span>
                    <h2>Choisissez votre véhicule</h2>
                    <p>Sélectionnez un véhicule pour l'ajouter à votre demande de location.</p>
                </div>
                <FilterChips className="fleet-filters" types={VEHICLE_TYPES} value={filter} onChange={onFilter} />
                <div className="fleet-grid">
                    {vehicles.map((v) => (
                        <VehicleCard key={v.id} vehicle={v} selected={selected === v.id} onSelect={() => onSelect(v.id)} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function VehicleCard({ vehicle: v, selected, onSelect }) {
    return (
        <article className={'car' + (selected ? ' selected' : '')}>
            <Carousel images={v.images} alt={v.name} tag={v.type === 'utilitaire' ? 'Utilitaire' : 'Voiture'} />
            <div className="car-body">
                <h3>{v.name}</h3>
                <div className="similar">{v.similar}</div>
                <div className="specs">
                    <span className="spec"><SeatsIcon />{v.specs.seats} places</span>
                    <span className="spec"><GearboxIcon />{v.specs.gearbox}</span>
                    <span className="spec"><FuelIcon />{v.specs.fuel}</span>
                    <span className="spec"><BoxIcon />{v.specs.extra}</span>
                </div>
                <div className="car-foot">
                    <div className="price"><small>Tarif</small><strong>{v.price}</strong></div>
                    <button type="button" className={'btn ' + (selected ? 'btn-dark' : 'btn-orange')} onClick={onSelect}>
                        {selected ? 'Sélectionné ✓' : 'Réserver'}
                    </button>
                </div>
            </div>
        </article>
    );
}

function Carousel({ images, alt, tag }) {
    const [index, setIndex] = useState(0);
    const go = (n) => setIndex((n + images.length) % images.length);
    const multi = images.length > 1;

    return (
        <div className="car-media">
            <span className="car-tag">{tag}</span>
            {images.map((src, i) => (
                <img key={src} src={src} alt={`${alt} – photo ${i + 1}`} loading="lazy"
                    className={i === index ? 'show' : ''} />
            ))}
            {multi && (
                <>
                    <button type="button" className="car-arrow prev" aria-label="Photo précédente" onClick={() => go(index - 1)}>
                        <ChevronLeft />
                    </button>
                    <button type="button" className="car-arrow next" aria-label="Photo suivante" onClick={() => go(index + 1)}>
                        <ChevronRight />
                    </button>
                    <div className="car-dots">
                        {images.map((src, i) => <span key={src} className={i === index ? 'on' : ''} />)}
                    </div>
                </>
            )}
        </div>
    );
}
