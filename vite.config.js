import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    // Chemins relatifs : le site fonctionne sur https://<user>.github.io/<repo>/
    // comme sur un domaine personnalisé, sans rien changer.
    base: './'
});
