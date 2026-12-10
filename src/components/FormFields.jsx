/* Petits composants de formulaire réutilisés par toutes les sections. */

export function Field({ label, htmlFor, full, className = '', children }) {
    const cls = ['field', full && 'full', className].filter(Boolean).join(' ');
    return (
        <div className={cls}>
            {label && <label htmlFor={htmlFor}>{label}</label>}
            {children}
        </div>
    );
}

/** Champ date + liste d'heures. */
export function DateTime({ id, date, time, onDate, onTime, slots, min, timeLabel, required = true }) {
    return (
        <div className="datetime">
            <input type="date" id={id} required={required} min={min} value={date}
                onChange={(e) => onDate(e.target.value)} />
            <select aria-label={timeLabel} value={time} onChange={(e) => onTime(e.target.value)}>
                {slots.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
        </div>
    );
}

/** Boutons radio présentés comme des pastilles. `options` : { valeur: libellé }. */
export function ChoiceGroup({ name, options, value, onChange }) {
    return (
        <div className="choice-group">
            {Object.entries(options).map(([v, label]) => (
                <label className="choice" key={v}>
                    <input type="radio" name={name} value={v} checked={value === v}
                        onChange={() => onChange(v)} />
                    <span>{label}</span>
                </label>
            ))}
        </div>
    );
}

/** Liste de nombres de `from` à `to` (inclus). */
export function NumberOptions({ from, to, format = (n) => n }) {
    const items = [];
    for (let n = from; n <= to; n++) items.push(<option key={n} value={n}>{format(n)}</option>);
    return items;
}

export function FormError({ message }) {
    return <div className="field-error" style={{ display: message ? 'block' : 'none' }}>{message}</div>;
}

/** Filtres Tous / Voitures / Utilitaires. */
export function FilterChips({ types, value, onChange, className, allLabel }) {
    return (
        <div className={className}>
            {types.map((t) => (
                <button type="button" key={t.value}
                    className={'chip' + (value === t.value ? ' active' : '')}
                    onClick={() => onChange(t.value)}>
                    {t.value === 'all' && allLabel ? allLabel : t.label}
                </button>
            ))}
        </div>
    );
}
