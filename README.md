# BLOOM — site statique (Astro + Pages CMS)

Reprise à l'identique de la page d'accueil construite sur Webflow (`bloom-preprod.webflow.io/accueil`), sans dépendance à Webflow : le site généré est un dossier de fichiers statiques, hébergeable chez n'importe quel hébergeur français.

## Commandes

```bash
npm install
npm run dev      # aperçu local sur http://localhost:4321
npm run build    # génère le site dans dist/
```

## Où est quoi

| Dossier | Contenu |
|---|---|
| `src/content/` | Tous les textes, liens et choix d'images, en JSON. C'est ce que Pages CMS modifie. |
| `src/assets/images/` | Photos et visuels (médiathèque de Pages CMS). Convertis en WebP à plusieurs largeurs au build. |
| `src/components/` | Une section de la page par fichier (`Hero`, `Constat`, `Plateforme`…). |
| `src/styles/webflow.css` | Styles de la page, repris de la feuille publiée par Webflow (classes `h-*`). |
| `src/styles/custom.css` | Styles du code personnalisé Webflow (survols, curseur, grand écran). |
| `src/scripts/animations.js` | Les 7 interactions Webflow, réécrites avec GSAP + ScrollTrigger. |
| `public/js/` | Scripts repris du code personnalisé Webflow : loader, fleur ASCII, écrans épinglés, sliders, accordéon, curseur. |
| `public/fonts/`, `public/icons/`, `public/media/` | Police General Sans, pictos, logos, vidéo du loader, atlas de la fleur ASCII. |
| `.pages.yml` | Formulaires d'édition de Pages CMS. |

## Pages CMS

1. Pousser ce projet dans un dépôt GitHub.
2. Ouvrir https://app.pagescms.org, se connecter avec GitHub et autoriser le dépôt.
3. Chaque modification dans Pages CMS crée un commit ; il faut relancer `npm run build` et redéployer `dist/` (à automatiser avec une action GitHub ou le déploiement Git de l'hébergeur).

Dans les champs sur plusieurs lignes, un retour à la ligne du contenu devient un retour à la ligne sur le site.

## Différences avec Webflow

- La page est servie à la racine (`/`) et non sous `/accueil`.
- Les images sont servies en WebP redimensionné au lieu des PNG d'origine.
- Les chemins des fichiers passent par `src/lib/url.ts` pour fonctionner aussi dans un sous-dossier (GitHub Pages).
- Aucune ressource n'est chargée depuis Webflow. Seuls les portraits provisoires des secteurs 03 à 06 pointent encore vers Unsplash (`src/content/secteurs.json`, champ `portrait`).

## Preview sur GitHub Pages

`.github/workflows/pages.yml` reconstruit et publie le site à chaque commit sur `main`, donc aussi après chaque modification dans Pages CMS. À activer une fois dans GitHub : Settings > Pages > Source : « GitHub Actions ». Adresse : https://cetezer44.github.io/bloom-page-cms/
