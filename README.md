# JMV Service

Site vitrine de JMV Service (chauffeur et location de véhicules à Genève).
Les demandes sont envoyées par WhatsApp, il n'y a pas de serveur.

Réalisé avec [React](https://react.dev) et [Vite](https://vite.dev), publié sur GitHub Pages.

## Développer

```sh
npm install      # une seule fois
npm run dev      # site local avec rechargement automatique
npm test         # tests de la logique (messages WhatsApp, dates, validation)
npm run build    # version de production dans dist/
npm run preview  # tester dist/ en local
```

## Modifier le contenu

| Je veux changer…                              | Fichier                              |
|-----------------------------------------------|--------------------------------------|
| Numéro WhatsApp, horaires, options de course  | `src/config.js` (`CONFIG`)           |
| Ajouter / modifier un véhicule                | `src/config.js` (`VEHICLES`)         |
| Photos                                        | `src/assets/img/` + import dans `src/config.js` |
| Texte des messages WhatsApp                   | `src/lib/whatsapp.js`                |
| Couleurs, mise en page                        | `src/styles/style.css`               |

## Structure

```
src/
  config.js          configuration et liste des véhicules
  App.jsx            assemble la page et l'état partagé entre les sections
  components/        une section de la page par fichier
  lib/               logique sans interface (dates, validation, WhatsApp), testée dans tests/
  styles/style.css
```

## Déploiement

Chaque push sur `main` lance `.github/workflows/pages.yml` : tests, build, puis publication sur GitHub Pages.
Dans le dépôt GitHub, *Settings → Pages → Source* doit être **GitHub Actions**.
