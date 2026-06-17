# Jnox — Site portfolio

Site one-page pour Jnox, monteur video freelance.

## Stack

- Vite + React 18 + TypeScript
- Tailwind CSS
- lucide-react (icones)
- sonner (notifications toast)

## Demarrer en local

    npm install
    npm run dev

## Build de production

    npm run build
    npm run preview

Le resultat est genere dans le dossier dist/.

## Deployer sur Vercel

1. Pousse ce dossier sur un repo GitHub.
2. Sur vercel.com -> Add New Project -> importe le repo.
3. Vercel detecte Vite automatiquement (build: npm run build, output: dist). Clique Deploy.

## A savoir

- Le menu en haut a droite ouvre une liste de liens vers chaque section du site.
- L'avatar de la creatrice TikTok est encore un placeholder (lettre T) dans src/App.tsx (fonction Testimonials), a remplacer par la vraie photo une fois recue.
