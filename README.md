# Ébène — De la terre au toit

Démonstration d'interface pour l'activité de construction d'Observateur Ébène : site immersif, demande de devis, espace client et dashboard administrateur. Démo complète côté interface, sans backend — voir [`Ebene-cahier-des-charges.md`](./Ebene-cahier-des-charges.md).

## Stack

Next.js (App Router, export statique), TypeScript strict, Tailwind CSS v4, React Three Fiber / Drei (maquette 3D « fil rouge »), GSAP + ScrollTrigger + Lenis (scroll scénarisé), React Hook Form + Zod, Recharts.

## Démarrer en local

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Construire et vérifier l'export statique

```bash
npm run build   # écrit le site statique dans ./out
npx serve out   # pour prévisualiser l'export localement
```

## Déploiement

Le site est un export statique Next.js, déployé automatiquement sur **GitHub Pages** via `.github/workflows/deploy.yml` à chaque push sur `main`. Domaine personnalisé : `ebene.myoctogone.com` (fichier `public/CNAME`).

## Démonstration

Aucune donnée n'est réelle. Un sélecteur de profil (visiteur, client, chef de chantier, administrateur) permet d'explorer les espaces privés sans compte réel — tout est conservé dans le navigateur (`localStorage`), avec un bouton de réinitialisation dans `/espace/profil`.
