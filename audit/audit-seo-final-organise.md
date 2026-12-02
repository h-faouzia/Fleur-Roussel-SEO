# Audit SEO — Fleurs Roussel

**Projet :** site vitrine de Fleurs Roussel, fleuriste à Blois  
**Pages auditées :** Accueil, Bouquets, Ateliers, Livraison, Contact et Mentions légales  
**Périmètre :** audit manuel du HTML, des métadonnées, des images, des fichiers techniques, du contenu JavaScript et premier test Lighthouse.

> **Méthode de lecture :** ce document distingue les constats de l'audit initial des éléments vérifiés après les premières corrections. Les points signalés « à revérifier » nécessitent un contrôle dans la version finale du site.

---

## 1. Synthèse générale

| Élément | Constat initial | État après les vérifications |
|---|---|---|
| Titres H1 et hiérarchie | Plusieurs H1 dans certaines pages ; hiérarchie à revoir sur Livraison | À contrôler à nouveau dans le HTML actuel |
| Balises `title` | Titres parfois génériques | Titres descriptifs renseignés sur les six pages |
| Meta descriptions | Descriptions génériques | Descriptions spécifiques renseignées sur les six pages |
| Canonical | Absentes sur certaines pages ; accueil pointant vers la préproduction | URLs canoniques ajoutées/corrigées sur les six pages contrôlées |
| Meta robots | Accueil déclarée `noindex, nofollow` | Balise retirée de l'accueil ; vérifier qu'aucune autre directive ne bloque l'indexation |
| Images et `alt` | `alt` manquant sur l'image principale de l'accueil ; catalogue à contrôler | Les 12 entrées du catalogue ont un champ `alt` ; pertinence à vérifier image par image |
| Open Graph | Non documenté initialement pour toutes les pages | Six balises principales présentes sur les six pages |
| `robots.txt` | `Disallow: /` bloquait l'exploration | Corrigé avec `Allow: /` et déclaration du sitemap |
| `sitemap.xml` | Initialement signalé en erreur 404 | Fichier présent avec six URL |
| Données structurées | JSON-LD `Florist` présent | Téléphone absent ; numéro officiel à confirmer avant ajout |
| Catalogue JavaScript | Cartes absentes lorsque JavaScript est désactivé | Point de vigilance sur le rendu et l'accès au contenu |
| Téléphone | Deux numéros différents repérés | À confirmer auprès de la cliente |

---

## 2. Audit des pages

### 2.1 Accueil — `index.html`

#### Constats initiaux

- **Titres H1 :** deux H1 avaient été relevés : le nom « Fleurs Roussel » dans l'en-tête et le titre du contenu principal. Le nom de la marque dans l'en-tête sert à identifier le site et à créer un lien vers l'accueil ; il n'a pas nécessairement besoin d'être un H1.
  - **Amélioration proposée :** remplacer le H1 de l'en-tête par un élément adapté, par exemple un `<span>`, et conserver un H1 décrivant le contenu principal.
  - **À vérifier :** contrôler le texte exact du H1 principal dans le HTML actuel.
- **Hiérarchie des titres :** la section présentant les avantages de la boutique utilisait des H3 sans H2 introductif.
  - **Amélioration proposée :** ajouter un H2 pour introduire la section, puis conserver les H3 pour ses sous-parties si la structure le justifie.
- **Balise `title` :** le titre initial « Accueil » était trop général.
  - **Titre actuellement renseigné :** `Fleuriste à Blois, bouquets de saison | Fleurs Roussel`
- **Meta description :** la description initiale était trop générique.
  - **Description actuellement renseignée :** `Fleurs Roussel, artisan fleuriste à Blois depuis 1998 : bouquets de saison composés à la main, livraison locale et ateliers floraux.`
- **Image principale :** `images/accueil.jpg` avait été relevée sans attribut `alt`.
  - **Amélioration proposée :** ajouter un texte alternatif décrivant fidèlement l'image. Si elle est purement décorative, utiliser `alt=""`.
- **Indexation :** le HTML initial contenait `<meta name="robots" content="noindex, nofollow">`, qui demandait aux moteurs de ne pas indexer la page et de ne pas suivre ses liens.
  - **Correction relevée :** cette balise a été retirée. Vérifier le HTML publié et l'absence d'une autre directive bloquante.
- **Canonical :** l'URL initiale pointait vers `https://preprod.fleurs-roussel.fr/`.
  - **URL actuellement renseignée :** `https://fleurs-roussel.fr/`

#### Open Graph

Les six balises principales sont présentes : `og:type`, `og:site_name`, `og:title`, `og:description`, `og:url` et `og:image`. Le titre, la description et l'URL correspondent à la page d'accueil. L'image déclarée est `https://fleurs-roussel.fr/images/accueil.jpg`.

### 2.2 Bouquets — `bouquets.html`

#### Constats initiaux et vérifications

- **Titres H1 :** deux H1 avaient été relevés : le nom de la marque dans l'en-tête et « Nos bouquets » dans le contenu principal.
  - **Amélioration proposée :** utiliser un élément autre que H1 pour le nom de la marque dans l'en-tête et conserver le H1 principal « Nos bouquets ».
- **Sous-titres :** aucun H2/H3 n'avait été relevé dans le contenu principal.
  - **Amélioration proposée :** ajouter des sous-titres uniquement lorsqu'ils correspondent à de véritables sections ou catégories du catalogue.
- **Balise `title` initiale :** « Fleurs Roussel », trop générale.
  - **Titre actuellement renseigné :** `Nos bouquets de fleurs à Blois | Fleurs Roussel`
- **Meta description initiale :** « Bienvenue sur le site de Fleurs Roussel. »
  - **Description actuellement renseignée :** `Découvrez les bouquets de Fleurs Roussel à Blois : compositions à la main, fleurs de saison et idées pour chaque occasion.`
- **Canonical :** aucune canonical n'avait été relevée initialement.
  - **URL actuellement renseignée :** `https://fleurs-roussel.fr/bouquets`
- **Catalogue dynamique :** les cartes sont générées par `js/catalogue.js` dans l'élément `<ul id="liste-bouquets">`. Le fichier `data/bouquets.json` contient 12 bouquets, chacun avec les champs `description` et `alt`. La fonction `carte(bouquet)` utilise ces propriétés pour générer les cartes.
  - **Point de vigilance :** vérifier que chaque texte alternatif décrit réellement l'image correspondante et que les contenus générés restent accessibles aux moteurs de recherche.

#### Open Graph

Les six balises principales sont présentes et le titre, la description et l'URL correspondent à la page. L'image Open Graph utilise actuellement `images/accueil.jpg`. Une image représentative des bouquets serait plus pertinente si elle est disponible.

### 2.3 Ateliers — `ateliers.html`

- **Titres H1 :** deux H1 avaient été relevés : « Fleurs Roussel » dans l'en-tête et « Ateliers » dans le contenu principal.
  - **Amélioration proposée :** remplacer le H1 de l'en-tête par un élément adapté et conserver le H1 « Ateliers » dans le contenu principal.
- **Balise `title` initiale :** « Fleurs Roussel », trop générale.
  - **Titre actuellement renseigné :** `Ateliers floraux à Blois | Fleurs Roussel`
- **Meta description initiale :** « Bienvenue sur le site de Fleurs Roussel. »
  - **Description actuellement renseignée :** `Participez à un atelier de composition florale à Blois : un samedi par mois, six personnes maximum, fleurs et matériel fournis.`
- **Canonical :** aucune canonical n'avait été relevée initialement.
  - **URL actuellement renseignée :** `https://fleurs-roussel.fr/ateliers`
- **Contenu :** la page présente les ateliers, les informations pratiques et les modalités de réservation. Certaines informations utiles, comme les prochaines dates, pourraient être ajoutées si elles sont confirmées et disponibles.

#### Open Graph

Les six balises principales sont présentes et le titre, la description et l'URL correspondent à la page. L'image Open Graph utilise actuellement `images/accueil.jpg`. Une image représentant un atelier floral serait plus pertinente si elle est disponible.

### 2.4 Livraison — `livraison.html`

- **Titres H1 :** deux H1 avaient été relevés : « Fleurs Roussel » dans l'en-tête et « Livraison » dans le contenu principal.
- **Hiérarchie :** les sous-titres « Zones et tarifs », « Délais » et « Une autre commune ? » étaient balisés en H4 directement après le H1.
  - **Amélioration proposée :** remplacer ces H4 par des H2 si ces éléments sont des sections principales, et utiliser un élément adapté pour le nom de marque dans l'en-tête.
- **Balise `title` initiale :** « Fleurs Roussel », trop générale.
  - **Titre actuellement renseigné :** `Livraison de fleurs à Blois et alentours | Fleurs Roussel`
- **Meta description initiale :** « Bienvenue sur le site de Fleurs Roussel. »
  - **Description actuellement renseignée :** `Fleurs Roussel livre vos bouquets à Blois et dans plusieurs communes voisines : découvrez les zones, tarifs et délais.`
- **Canonical :** aucune canonical n'avait été relevée initialement.
  - **URL actuellement renseignée :** `https://fleurs-roussel.fr/livraison`

#### Open Graph

Les six balises principales sont présentes et le titre, la description et l'URL correspondent à la page. L'image Open Graph utilise actuellement `images/accueil.jpg`. Une image illustrant le service de livraison serait plus pertinente si elle est disponible.

### 2.5 Contact — `contact.html`

- **Titres H1 :** deux H1 avaient été relevés : « Fleurs Roussel » dans l'en-tête et « Contact » dans le contenu principal.
  - **Amélioration proposée :** remplacer le H1 de l'en-tête par un `<span>` ou un élément adapté, et conserver `<h1>Contact</h1>` dans le contenu principal.
- **Balise `title` initiale :** « Contact », trop générale.
  - **Titre actuellement renseigné :** `Contact et horaires du fleuriste à Blois | Fleurs Roussel`
- **Meta description initiale :** « Bienvenue sur le site de Fleurs Roussel. »
  - **Description actuellement renseignée :** `Retrouvez l'adresse et les horaires de Fleurs Roussel, fleuriste à Blois, et contactez la boutique par téléphone ou courriel.`
- **Téléphone :** deux numéros différents avaient été repérés :
  - section Contact : `02 54 78 12 30` ;
  - pied de page : `02 54 00 00 00`.
  - **Action nécessaire :** confirmer le numéro officiel auprès de la cliente, puis harmoniser le numéro affiché et les liens `href="tel:..."` dans les pages concernées.
- **Canonical :** aucune canonical n'avait été relevée initialement.
  - **URL actuellement renseignée :** `https://fleurs-roussel.fr/contact`

#### Open Graph

Les six balises principales sont présentes. Le titre, la description et l'URL correspondent à la page. L'image Open Graph utilise `images/accueil.jpg`. Une photo de la boutique ou de sa devanture serait plus pertinente si elle est disponible.

### 2.6 Mentions légales — `mentions-legales.html`

- **Titres H1 :** deux H1 avaient été relevés : « Fleurs Roussel » dans l'en-tête et « Mentions légales » dans le contenu principal.
  - **Amélioration proposée :** remplacer le H1 de l'en-tête par un `<span>` ou un élément adapté, et conserver `<h1>Mentions légales</h1>` dans le contenu principal.
- **Balise `title` initiale :** « Mentions légales », peu descriptive.
  - **Titre actuellement renseigné :** `Mentions légales | Fleurs Roussel, fleuriste à Blois`
- **Meta description initiale :** « Bienvenue sur le site de Fleurs Roussel. »
  - **Description actuellement renseignée :** `Consultez les mentions légales de Fleurs Roussel : éditeur du site, hébergeur, données personnelles et crédits.`
- **Canonical :** aucune canonical n'avait été relevée initialement.
  - **URL actuellement renseignée :** `https://fleurs-roussel.fr/mentions-legales`

#### Open Graph

Les six balises principales sont présentes. Le titre, la description et l'URL correspondent à la page. L'image Open Graph utilise `images/accueil.jpg`. Pour une page juridique, une image spécifique n'est pas indispensable si elle n'apporte pas de valeur supplémentaire.

---

## 3. Vérifications techniques globales

### 3.1 Fichier `robots.txt`

- **Constat initial :** le fichier contenait `User-agent: *` et `Disallow: /`.
- **Problème :** cette règle bloquait l'exploration de l'ensemble du site par les robots concernés.
- **État après correction :** le fichier vérifié contient :

```txt
# Fichier robots.txt du site Fleurs Roussel
User-agent: *
Allow: /

Sitemap: https://fleurs-roussel.fr/sitemap.xml
```

**Conclusion :** la règle de blocage globale a été supprimée et le sitemap est déclaré. Vérifier que le fichier publié sur le domaine officiel reprend ce contenu.

### 3.2 Fichier `sitemap.xml`

- **Constat initial :** l'adresse locale `/sitemap.xml` retournait une erreur HTTP 404.
- **État après correction :** le fichier est présent et contient six URL :
  - `https://fleurs-roussel.fr/`
  - `https://fleurs-roussel.fr/bouquets`
  - `https://fleurs-roussel.fr/ateliers`
  - `https://fleurs-roussel.fr/livraison`
  - `https://fleurs-roussel.fr/contact`
  - `https://fleurs-roussel.fr/mentions-legales`
- **Conclusion :** le sitemap vérifié contient les six pages principales. Son accessibilité sur le domaine officiel devra être confirmée après mise en production.

### 3.3 Données structurées JSON-LD

La page d'accueil contient un script JSON-LD utilisant le type `Florist` de Schema.org.

**Informations renseignées :**
- nom : Fleurs Roussel ;
- URL : `https://fleurs-roussel.fr/` ;
- image : `https://fleurs-roussel.fr/images/accueil.jpg` ;
- adresse : 12 rue du Commerce, 41000 Blois, France ;
- horaires : du mardi au samedi, de 9 h 30 à 19 h.

**Point à compléter :** le numéro de téléphone n'est pas renseigné. Il faut d'abord confirmer le numéro officiel, car deux numéros différents ont été repérés dans le site. Le balisage JSON-LD devra ensuite être testé avec un outil de validation.

### 3.4 Catalogue et attributs `alt`

Le fichier `data/bouquets.json` contient 12 bouquets. Chaque entrée possède un champ `description` et un champ `alt`. Le fichier `js/catalogue.js`, dans la fonction `carte(bouquet)`, utilise ces propriétés pour générer les cartes :
- `bouquet.image` charge l'image ;
- `bouquet.alt` renseigne l'attribut alternatif ;
- `bouquet.description` affiche la description.

**Points à améliorer :**
- vérifier que chaque texte alternatif décrit bien le contenu visible de l'image ;
- rendre les descriptions utiles et précises pour les visiteurs ;
- utiliser `alt=""` pour les images purement décoratives.

**Conclusion :** les champs sont présents et utilisés dans le HTML généré. Leur pertinence éditoriale reste à vérifier image par image.

### 3.5 Test sans JavaScript — page Bouquets

- **Observation :** après désactivation de JavaScript et rechargement, le titre et le texte de présentation restent visibles, mais les cartes et les images des bouquets disparaissent.
- **Explication :** le catalogue est chargé à partir de `data/bouquets.json` par `js/catalogue.js`.
- **Point de vigilance :** le contenu des produits dépend donc de l'exécution de JavaScript.
- **Action proposée :** vérifier le rendu de la page avec les outils de test des moteurs de recherche. Si possible, rendre les informations essentielles du catalogue disponibles dans le HTML initial ou prévoir une solution de repli.

---

## 4. Synthèse Open Graph

Les six pages contrôlées comportent les principales balises Open Graph : `og:type`, `og:site_name`, `og:title`, `og:description`, `og:url` et `og:image`.

| Page | Titre, description et URL | Image Open Graph |
|---|---|---|
| Accueil | Adaptés à la page | `images/accueil.jpg` |
| Bouquets | Adaptés à la page | `images/accueil.jpg` |
| Ateliers | Adaptés à la page | `images/accueil.jpg` |
| Livraison | Adaptés à la page | `images/accueil.jpg` |
| Contact | Adaptés à la page | `images/accueil.jpg` |
| Mentions légales | Adaptés à la page | `images/accueil.jpg` |

**Bilan :** les titres, descriptions et URL Open Graph sont cohérents avec les pages contrôlées. L'image de l'accueil est réutilisée sur les différentes pages. Pour Bouquets, Ateliers, Livraison et Contact, une image représentative du contenu serait plus pertinente si elle est disponible. Pour Mentions légales, une image spécifique n'est pas indispensable.

---

## 5. Résultats Lighthouse — mesure initiale

Le premier rapport Lighthouse de la page d'accueil, réalisé en mode mobile, indiquait :

| Indicateur | Score initial |
|---|---:|
| Performance | 74 |
| Accessibilité | 91 |
| SEO | 61 |

**Rapport conservé :** `audit/lighthouse-avant-accueil.html`

Ces résultats constituent le point de comparaison initial. Pour mesurer l'évolution, réaliser un nouveau test après les corrections, avec les mêmes conditions (même page, même mode mobile et conditions de test comparables), puis conserver le rapport après correction.

---

## 6. Actions restantes

- [ ] Recontrôler les H1 et la hiérarchie des titres sur les six pages dans le HTML actuel.
- [ ] Vérifier les attributs `alt` de toutes les images, y compris celles générées par JavaScript.
- [ ] Confirmer le numéro de téléphone officiel et harmoniser les coordonnées dans le site.
- [ ] Ajouter le téléphone aux données structurées JSON-LD après confirmation.
- [ ] Vérifier que `robots.txt` et `sitemap.xml` sont accessibles sur le domaine officiel après mise en production.
- [ ] Vérifier que les six URL du sitemap correspondent aux URL canoniques et aux pages accessibles.
- [ ] Envisager des images Open Graph spécifiques pour Bouquets, Ateliers, Livraison et Contact.
- [ ] Vérifier le rendu du catalogue lorsque JavaScript est activé et son accessibilité aux moteurs de recherche.
- [ ] Réaliser un nouveau test Lighthouse en mode mobile et comparer les résultats avec le rapport initial.

---

## 7. Conclusion générale

L'audit initial a permis d'identifier plusieurs points à améliorer sur le site Fleurs Roussel, notamment les titres et descriptions trop génériques, les URL canoniques, la directive `noindex` de la page d'accueil, le blocage de l'exploration dans `robots.txt` et l'absence initiale de sitemap.

Les premières corrections ont permis de renseigner des titres et des meta descriptions spécifiques aux six pages, de corriger les URL canoniques, de retirer la directive `noindex` de la page d'accueil, de corriger le fichier `robots.txt` et de créer un sitemap contenant les six pages principales. Les principales balises Open Graph sont également présentes sur les six pages.

Des vérifications restent nécessaires avant de considérer l'audit comme terminé : contrôler la structure actuelle des titres, confirmer le numéro de téléphone officiel, valider les données structurées et vérifier le rendu du catalogue chargé par JavaScript. Un nouveau test Lighthouse permettra enfin de mesurer l'évolution des performances, de l'accessibilité et du SEO après les corrections.
