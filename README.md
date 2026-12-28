# JDA — Jeunes Développeurs Africains

JDA est une plateforme panafricaine qui rassemble les développeurs, designers,
entrepreneurs, innovateurs et créateurs afin de construire ensemble des
solutions utiles et durables.

## Démarrer en local

Prérequis : Node.js 20.9 ou une version plus récente et npm.

```bash
npm install
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## Supabase

Copiez `.env.example` vers `.env.local`, puis renseignez l’URL du projet et sa
clé publishable dans ce fichier local. `.env.local` est ignoré par Git. Le
client partagé est disponible dans `src/lib/supabase/client.ts`.

Vérifiez que le projet Supabase répond avec :

```bash
npm run check:supabase
```

Les clés `NEXT_PUBLIC_` sont visibles par le navigateur. Utilisez uniquement la
clé publishable ici; ne placez jamais une clé `sb_secret_` ou `service_role`
dans une variable `NEXT_PUBLIC_`. Protégez l’accès aux tables avec les règles
Row Level Security (RLS).

## Scripts disponibles

| Commande                 | Description                                            |
| ------------------------ | ------------------------------------------------------ |
| `npm run dev`            | Démarre le serveur de développement Next.js.           |
| `npm run build`          | Produit la version de production.                      |
| `npm run start`          | Sert la version de production après le build.          |
| `npm run lint`           | Vérifie le code avec ESLint et les règles Next.js.     |
| `npm run typecheck`      | Vérifie les types TypeScript sans générer de fichiers. |
| `npm run format`         | Formate les fichiers pris en charge par Prettier.      |
| `npm run format:check`   | Vérifie le formatage sans modifier les fichiers.       |
| `npm run check:supabase` | Vérifie la disponibilité du service Auth Supabase.     |

## Architecture

```text
src/
├── app/          # Routes App Router, layouts et styles globaux
├── components/   # Composants d’interface partagés
├── lib/          # Utilitaires et intégrations côté application
└── types/        # Types TypeScript partagés
public/           # Images, icônes et autres ressources statiques
```

Les nouvelles pages et routes API Next.js vont dans `src/app`. Les composants
réutilisables vont dans `src/components`; les fonctions partagées et les types
vont respectivement dans `src/lib` et `src/types`. L’alias TypeScript `@/*`
pointe vers `src/*`.

## Technologies

- Next.js 15 avec l’App Router et React
- TypeScript en mode strict
- Tailwind CSS 3
- ESLint avec les règles Next.js
- Prettier avec tri des classes Tailwind

## Produit

La feuille de route JDA comprend un réseau de talents, un espace projets, une
académie, des opportunités et hackathons, une communauté collaborative ainsi
qu’un programme de contributeurs bêta. Consultez [CONTRIBUTING.md](./CONTRIBUTING.md)
pour participer au projet.
