# Portfolio Salem Ohelo

Site statique en HTML, CSS et JavaScript natifs, organisé sans dépendances ni
étape de compilation.

## Dossiers

- `index.html` : page du portfolio.
- `css/styles.css` : styles et polices locales.
- `js/` : modules JavaScript du site.
- `images/photos/` : photos de l'accueil et de la galerie.
- `images/fonts/` : polices WOFF2.
- `images/licenses/` : licences des ressources utilisées.

## GitHub Pages

Pour publier le site à la racine d'un dépôt, ajoutez le contenu de ce dossier
au dépôt GitHub, puis sélectionnez **Settings → Pages → Deploy from a branch**,
la branche `main` et le dossier `/(root)`.

Les chemins étant relatifs, le site fonctionne aussi lorsqu'il est servi depuis
un sous-dossier. Les photos restent visibles si `index.html` est ouvert
directement. Pour activer les filtres et les autres interactions, utilisez un
serveur statique, par exemple l'extension Live Server de VS Code.

Les coordonnées et les médias optionnels se configurent dans `js/config.js`;
les photos et les filtres de la galerie dans `js/projects.js`.
