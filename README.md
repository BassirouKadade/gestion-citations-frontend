# Gestion des citations (Front-end)

Mini application web pour afficher et ajouter des citations. L'interface est volontairement minimaliste et centre l'essentiel sur mobile comme sur desktop.

## Pile technique
- React + Vite + TypeScript
- Tailwind + Shadcn/ui
- React Query

## Fonctionnalites
- Liste des citations depuis le back-end
- Ajout d'une citation via un dialogue
- Chargement avec spinner
- Design minimaliste et centre

## Demarrage
```bash
npm install
npm run dev
```

## Configuration
Fichier `.env`:
```
VITE_API_URL=http://localhost:3000/api
```

## Structure utile
- `src/App.tsx` : page principale
- `src/features/quotes/AddQuoteDialog.tsx` : dialogue d'ajout
- `src/features/quotes/QuoteList.tsx` : liste des citations
- `src/features/quotes/quotes.api.ts` : appels HTTP

## Notes
Le front attend un back-end Nest expose sur `VITE_API_URL` avec les routes `GET /quotes` et `POST /quotes`.
