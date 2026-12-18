# Clairdonnée

Site vitrine React + Vite, hébergé sur Vercel. Node.js 20.19+ ou 22.12+ requis.

    npm install
    npm run dev      # développement, http://localhost:5173
    npm run build    # production, dossier dist/

- Textes et coordonnées : `src/data.js` ; articles : `src/articles.js`
- Informations légales : `src/legal.js` (les valeurs entre crochets sont à remplacer)
- Couleurs et polices : début de `src/index.css`
- Formulaire : `api/contact.js` envoie un e-mail via Resend. Variables à définir dans Vercel :
  `RESEND_API_KEY`, `CONTACT_TO` (voir `.env.example`). L'envoi ne fonctionne que sur Vercel
  (ou avec `npx vercel dev`), pas avec `npm run dev`.
