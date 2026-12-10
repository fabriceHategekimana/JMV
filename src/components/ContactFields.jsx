import { Field } from './FormFields.jsx';

/** Bloc « 2. Vos coordonnées », commun aux deux formulaires. */
export default function ContactFields({ prefix, bind, messagePlaceholder, children }) {
    const id = (name) => prefix + name;
    return (
        <div className="form-block">
            <h3><span className="step-num">2</span> Vos coordonnées</h3>
            <div className="form-grid">
                <Field label="Prénom *" htmlFor={id('FirstName')}>
                    <input type="text" id={id('FirstName')} required autoComplete="given-name" {...bind('firstName')} />
                </Field>
                <Field label="Nom *" htmlFor={id('LastName')}>
                    <input type="text" id={id('LastName')} required autoComplete="family-name" {...bind('lastName')} />
                </Field>
                <Field label="Téléphone *" htmlFor={id('Phone')}>
                    <input type="tel" id={id('Phone')} required autoComplete="tel" placeholder="+41 79 123 45 67"
                        {...bind('phone')} />
                </Field>
                <Field label="Email" htmlFor={id('Email')}>
                    <input type="email" id={id('Email')} autoComplete="email" placeholder="facultatif" {...bind('email')} />
                </Field>
                <Field label="Message" htmlFor={id('Message')} full>
                    <textarea id={id('Message')} placeholder={messagePlaceholder} {...bind('message')} />
                </Field>
                {children}
            </div>
        </div>
    );
}
