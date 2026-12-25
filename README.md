Site vitrine en [Astro](https://astro.build), contenu édité avec DecapCMS et hébergé sur Netlify.

## Installation
Node est géré par [mise](https://mise.jdx.dev), dans la version indiquée par `.node-version` (lu aussi par Netlify).

```
mise trust
mise install
yarn install
```

## Commandes
- `yarn dev` : serveur de développement (`yarn dev:local` pour l'ouvrir au réseau local)
- `yarn build` : génère le site dans `dist/`
- `yarn preview` : sert `dist/` en local
- `yarn cms` : backend local de DecapCMS, à lancer avec `yarn dev`, puis ouvrir `/admin/index.html`

## Contenu
Ces dossiers sont modifiés par DecapCMS (`public/admin/config.yml`) :
- `content/` : cabinets, consultations et ateliers
- `data/` : contact, prise de rendez-vous et informations globales
- `assets/images/` : images, enregistrées dans les contenus sous la forme `/images/xxx.jpg`
