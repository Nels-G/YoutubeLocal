# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


## Configuration du PWA :

<!-- npm install vite-plugin-pwa --save-dev -->

Titre : Tester une Progressive Web App (PWA) localement avec Vite + React

Étapes complètes :

1. Installer vite-plugin-pwa
--------------------------------
Dans le terminal, exécute :
npm install vite-plugin-pwa --save-dev

2. Configurer vite.config.js
--------------------------------
Ouvre le fichier vite.config.js et remplace son contenu par :

--------------------------------
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico'],
      manifest: {
        name: 'Mini YouTube Local',
        short_name: 'MiniYT',
        start_url: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#ff0000',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ]
})
--------------------------------

3. Ajouter les icônes
--------------------------------
Dans le dossier /public, ajoute deux images :
- pwa-192x192.png
- pwa-512x512.png

Tu peux les créer avec : https://realfavicongenerator.net

4. Build et lancement local
--------------------------------
Tu dois servir la version "buildée" du projet :

1. Construire le projet :
npm run build

2. Lancer un serveur local :
npx serve dist

Si "serve" n’est pas installé, fais :
npm install -g serve

5. Accès depuis le navigateur
--------------------------------
Ouvre ton navigateur et va à :
http://localhost:3000

6. Vérifier le comportement PWA
--------------------------------
Ouvre les outils de développement Chrome (F12) > Onglet "Application"

- Vérifie que le manifeste est chargé
- Vérifie que le Service Worker est actif
- Clique sur "Ajouter à l'écran d'accueil" si l'option apparaît
- Coupe internet et recharge la page → elle doit toujours s'afficher

Notes :
- Les vidéos locales ne seront pas sauvegardées après refresh
- L’application PWA fonctionne hors-ligne uniquement pour les ressources statiques
- Tu peux ensuite héberger sur Vercel pour tester sur ton téléphone

Fin.
