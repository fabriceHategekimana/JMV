import { useState } from 'react';

/**
 * État d'un formulaire contrôlé.
 *   const form = useForm({ name: '' });
 *   <input {...form.bind('name')} />
 *   form.set({ name: 'x' })  ou  form.set(v => ({ ... }))
 */
export function useForm(initial) {
    const [values, setValues] = useState(initial);

    const set = (patch) =>
        setValues((v) => ({ ...v, ...(typeof patch === 'function' ? patch(v) : patch) }));

    const bind = (name) => ({
        name,
        value: values[name],
        onChange: (e) => set({ [name]: e.target.value })
    });

    const bindCheckbox = (name) => ({
        name,
        checked: values[name],
        onChange: (e) => set({ [name]: e.target.checked })
    });

    return { values, set, bind, bindCheckbox };
}

export const scrollToId = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
