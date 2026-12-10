import { DEFAULT_MESSAGE, whatsappUrl } from '../lib/whatsapp.js';

/** Lien direct vers WhatsApp avec un message de prise de contact. */
export default function WhatsAppLink({ children, ...props }) {
    return (
        <a href={whatsappUrl(DEFAULT_MESSAGE)} target="_blank" rel="noopener noreferrer" {...props}>
            {children}
        </a>
    );
}
