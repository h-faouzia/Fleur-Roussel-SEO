### Audit manuel – Page d'accueil (`index.html`)

**Constat 1 – Présence de deux titres H1**

### Erreur — Utilisation de deux balises H1 sur la page Bouquets

- **Observation :** Deux balises `<h1>` sont présentes dans le code HTML : la première dans le header pour afficher le nom « Fleurs Roussel », et la seconde dans le contenu principal pour afficher « Nos bouquets ».
- **Problème constaté :** Le nom de la marque dans le header est utilisé comme titre principal alors qu'il sert uniquement à identifier le site et à créer un lien vers la page d'accueil.
- **Correction à apporter :** Remplacer la balise `<h1>` du header par une balise `<span>` et conserver la balise `<h1>` « Nos bouquets » dans le contenu principal.

**Constat 2 – Hiérarchie des titres incorrecte**

- Observation : La section présentant les avantages de la boutique utilise des titres H3 sans titre H2 introductif.
- Problème : La hiérarchie des titres n'est pas cohérente.
- Correction prévue : Ajouter un H2 pour introduire la section et conserver les H3 pour ses sous-parties.

**Constat 3 – Balise Title non optimisée**

- Observation : Le titre actuel est « Accueil ».
- Problème : Il ne décrit pas l'activité de la boutique ni sa localisation.
- Correction prévue : Utiliser un titre descriptif et pertinent : « Fleuriste à Blois – Fleurs Roussel ».

**Constat 4 – Image principale sans attribut alt**

- Observation : L'image `images/accueil.jpg` ne possède pas d'attribut `alt`.
- Problème : Son contenu n'est pas décrit aux personnes utilisant un lecteur d'écran.
- Correction prévue : Ajouter un texte alternatif adapté au contenu réel de l'image.

- **constat 5 - La page est déclarée comme non indexable**
- Observation : La page contient une balise meta `robots` avec la valeur `noindex`.
- Problème : La page d'accueil est déclarée comme non indexable par les moteurs de recherche.
- Correction prévue : Modifier la balise meta `robots` pour permettre l'indexation de la page d'accueil par les moteurs de recherche.

** constant 6- L'URL canonique pointe vers le site de préproduction
- Observation : La balise link `rel="canonical"` pointe vers l'URL de préproduction.
- - Probleme : Cette URL désigne la version de préproduction du site au lieu de son adresse définitive.
- -Correction à apporter : Remplacer l'URL canonique par l'adresse officielle du site en production.

**constat 7 - La meta description est trop générique
-Observation : La balise <meta name="description"> contient une description qui ne présente pas suffisamment l'activité de Fleurs Roussel ni sa localisation à Blois.
- Problème : La description actuelle est trop générique et ne met pas en avant les spécificités de l'entreprise.
- Correction à apporter : Rédiger une description unique et pertinente, intégrant naturellement des mots-clés comme « fleuriste à Blois », « bouquets de fleurs » et « livraison de fleurs ».

### Audit manuel – Page Bouquets (`bouquets.html`)

-** Constat 1 - Utilisation de deux balises H1 sur la page Bouquets**
### Erreur 2 — Balise Title trop générale

- **Observation :** La balise `<title>` contient uniquement le texte « Fleurs Roussel ».
- **Problème constaté :** Le titre ne précise pas le contenu de la page et ne permet pas aux internautes ni aux moteurs de recherche d'identifier clairement qu'il s'agit du catalogue de bouquets.
- **Correction à apporter :** Remplacer le titre actuel par un titre plus descriptif, par exemple : « Nos bouquets de fleurs à Blois | Fleurs Roussel ».

### Erreur 3 — Meta description trop générique

- **Observation :** La balise `<meta name="description">` contient le texte « Bienvenue sur le site de Fleurs Roussel. ».
- **Problème constaté :** Cette description est trop générale et ne présente pas le contenu de la page ni les bouquets proposés.
- **Correction à apporter :** Rédiger une description unique et attractive qui présente le catalogue et intègre naturellement des mots-clés pertinents, par exemple : « Découvrez nos bouquets de fleurs de saison, composés à la main par votre fleuriste Fleurs Roussel à Blois. ».

### Erreur 4 — Absence de balise Canonical et de directive Meta Robots

- **Observation :** Aucune balise `<link rel="canonical">` ni balise `<meta name="robots">` n'est présente dans le code source fourni.
- **Problème constaté :** L'absence de balise canonical ne permet pas d'indiquer explicitement l'URL de référence de cette page. L'absence de directive meta robots signifie qu'aucune consigne spécifique d'indexation n'est définie dans le HTML.
- **Correction à apporter :** Ajouter une balise canonical pointant vers l'URL définitive de la page Bouquets. Vérifier également que la page est accessible à l'indexation et qu'aucune directive `noindex` ne la bloque.

### Erreur 5 — Absence de sous-titres dans le contenu principal

- **Observation :** Le contenu principal contient un titre `<h1>` « Nos bouquets », mais aucun sous-titre `<h2>` ou `<h3>`.
- **Problème constaté :** Le contenu manque de structure hiérarchique, ce qui peut rendre sa lecture et sa compréhension moins faciles pour les visiteurs et les moteurs de recherche.
- **Correction à apporter :** Organiser le contenu avec des sous-titres pertinents lorsque cela correspond aux différentes sections du catalogue, par exemple avec des catégories de bouquets en `<h2>`.

### Erreur 6 — Vérification des images générées dynamiquement

- **Observation :** La liste des bouquets est générée dynamiquement par le fichier JavaScript `js/catalogue.js`, à travers l'élément `<ul id="liste-bouquets">`.
- **Problème constaté :** Les images des bouquets ne sont pas directement visibles dans le HTML initial. Il est donc nécessaire de vérifier le code généré par JavaScript pour s'assurer que chaque image possède un attribut `alt` pertinent.
- **Correction à apporter :** Vérifier les images une fois la page chargée dans le navigateur et ajouter une description alternative adaptée à chaque image informative. Pour les images purement décoratives, utiliser `alt=""`.

### Audit manuel – Page Ateliers (`ateliers.html`)

### Page 3 — Ateliers

#### Erreur 1 — Deux balises H1 dans la page
- **Observation :** Deux balises `<h1>` sont présentes : la première dans le header pour afficher « Fleurs Roussel », et la seconde dans le contenu principal pour afficher « Ateliers ».
- **Problème constaté :** Le nom de la marque dans le header est utilisé comme titre principal alors qu'il sert uniquement à identifier le site et à renvoyer vers la page d'accueil.
- **Correction à apporter :** Remplacer la balise `<h1>` du header par une balise `<span>` et conserver la balise `<h1>` « Ateliers » dans le contenu principal.

#### Erreur 2 — Balise Title trop générale
- **Observation :** La balise `<title>` contient uniquement le texte « Fleurs Roussel ».
- **Problème constaté :** Le titre ne précise pas le sujet de la page et ne permet pas d'identifier clairement le service d'ateliers floraux proposé.
- **Correction à apporter :** Remplacer le titre actuel par un titre plus descriptif, par exemple : « Ateliers de composition florale à Blois | Fleurs Roussel ».

#### Erreur 3 — Meta description trop générique
- **Observation :** La balise `<meta name="description">` contient le texte « Bienvenue sur le site de Fleurs Roussel. ».
- **Problème constaté :** Cette description ne présente pas les ateliers de composition florale ni les informations importantes sur cette activité.
- **Correction à apporter :** Rédiger une description unique et attractive qui présente les ateliers et leur localisation à Blois.

#### Erreur 4 — Absence de balise Canonical et de directive Meta Robots
- **Observation :** Aucune balise `<link rel="canonical">` ni balise `<meta name="robots">` n'est présente dans le code source fourni.
- **Problème constaté :** L'URL de référence de la page n'est pas explicitement définie et aucune directive spécifique d'indexation n'est déclarée dans le HTML.
- **Correction à apporter :** Ajouter une balise canonical pointant vers l'URL définitive de la page Ateliers et vérifier que la page est accessible à l'indexation.

#### Erreur 5 — Contenu de la page à enrichir
- **Observation :** La page présente les ateliers, les informations pratiques et les modalités de réservation, mais le contenu reste relativement court.
- **Problème constaté :** Certaines informations utiles aux visiteurs, comme les prochaines dates et les modalités détaillées de participation, ne sont pas précisées.
- **Correction à apporter :** Enrichir le contenu avec des informations complémentaires pertinentes, si elles sont disponibles.

### Audit manuel – Page Livraison

#### Erreur 1 — Deux balises H1 dans la page
- **Observation :** Deux balises `<h1>` sont présentes : la première dans le header pour afficher « Fleurs Roussel », et la seconde dans le contenu principal pour afficher « Livraison ».
- **Problème constaté :** Le nom de la marque dans le header est utilisé comme titre principal alors qu'il sert uniquement à identifier le site et à renvoyer vers la page d'accueil.
- **Correction à apporter :** Remplacer la balise `<h1>` du header par une balise `<span>` et conserver la balise `<h1>` « Livraison » dans le contenu principal.

#### Erreur 2 — Balise Title trop générale
- **Observation :** La balise `<title>` contient uniquement le texte « Fleurs Roussel ».
- **Problème constaté :** Le titre ne précise pas le sujet de la page et ne permet pas d'identifier clairement le service de livraison de fleurs.
- **Correction à apporter :** Remplacer le titre actuel par un titre plus descriptif, par exemple : « Livraison de fleurs à Blois et alentours | Fleurs Roussel ».

#### Erreur 3 — Meta description trop générique
- **Observation :** La balise `<meta name="description">` contient le texte « Bienvenue sur le site de Fleurs Roussel. ».
- **Problème constaté :** Cette description ne présente pas les informations essentielles du service de livraison, notamment les zones desservies et les tarifs.
- **Correction à apporter :** Rédiger une description unique et attractive qui présente le service de livraison et les communes desservies.

#### Erreur 4 — Absence de balise Canonical et de directive Meta Robots
- **Observation :** Aucune balise `<link rel="canonical">` ni balise `<meta name="robots">` n'est présente dans le code source fourni.
- **Problème constaté :** L'URL de référence de la page n'est pas explicitement définie. Aucune directive spécifique d'indexation n'est déclarée dans le HTML.
- **Correction à apporter :** Ajouter une balise canonical pointant vers l'URL définitive de la page Livraison et vérifier que la page est accessible à l'indexation.

#### Erreur 5 — Mauvaise hiérarchie des titres
- **Observation :** Après le titre principal `<h1>` « Livraison », les sous-titres « Zones et tarifs », « Délais » et « Une autre commune ? » sont définis avec des balises `<h4>`.
- **Problème constaté :** Le code passe directement du niveau H1 au niveau H4, sans utiliser les niveaux intermédiaires H2 et H3.
- **Correction à apporter :** Remplacer les balises `<h4>` par des balises `<h2>` afin de structurer correctement les différentes sections de la page.


### Audit manuel – Page Contact

## 1. Deux titres H1 sur la page

**Observation :** Le code contient deux balises `<h1>` :
- Dans l’en-tête : `Fleurs Roussel` (ligne 21).
- Dans le contenu principal : `Contact` (ligne 41).

**Problème constaté :** La page possède deux titres principaux. Ce n’est pas automatiquement une pénalité SEO, mais cela rend la structure moins claire.

**Correction à apporter :** Remplacer le `<h1>` de l’en-tête par un `<span>` ou un élément adapté, et conserver `<h1>Contact</h1>` dans le contenu principal.

## 2. Balise title trop générale

**Observation :** La balise `<title>` contient simplement `Contact` (ligne 7).

**Problème constaté :** Le titre ne précise ni l’activité de l’entreprise ni sa localisation. Il ne permet pas d’identifier clairement la page dans les résultats Google.

**Correction à apporter :** Utiliser un titre plus descriptif :

```html
<title>Contact et horaires de votre fleuriste à Blois | Fleurs Roussel</title>
```

## 3. Meta description générique

**Observation :** La description actuelle est :

```html
<meta name="description" content="Bienvenue sur le site de Fleurs Roussel.">
```

**Problème constaté :** Elle ne donne aucune information précise sur les coordonnées, les horaires ou la localisation de la boutique.

**Correction à apporter :** Utiliser une description plus informative :

```html
<meta name="description" content="Contactez Fleurs Roussel, fleuriste à Blois : adresse, horaires d'ouverture, téléphone et courriel de la boutique.">
```

## 4. Numéros de téléphone différents

**Observation :** Deux numéros différents apparaissent dans le code :
- Dans la section Contact : `02 54 78 12 30` (ligne 53).
- Dans le pied de page : `02 54 00 00 00` (ligne 71).

**Problème constaté :** Cette incohérence peut induire les visiteurs en erreur et nuire à la fiabilité des informations de contact.

**Correction à apporter :** Vérifier auprès de la cliente quel est le bon numéro, puis utiliser le même numéro dans les deux emplacements, en corrigeant également les attributs `href="tel:..."`.

## 5. Absence de balise canonical

**Observation :** Aucune balise canonical n'apparaît dans le `<head>` du code fourni.

**Problème constaté :** Il n'y a pas d'indication explicite de l'URL de référence de cette page.

**Correction à apporter :** Ajouter une URL canonical correspondant à l'adresse définitive de la page, une fois le domaine de production confirmé.


### Audit manuel – Page Mentions légales

# Page 6 — Mentions légales

## 1. Deux titres H1 sur la page

**Observation :** Le code contient deux balises `<h1>` :
- Dans l’en-tête : `Fleurs Roussel` (ligne 21).
- Dans le contenu principal : `Mentions légales` (ligne 41).

**Problème constaté :** La page possède deux titres principaux. Ce n’est pas automatiquement une pénalité SEO, mais cela rend la structure moins claire.

**Correction à apporter :** Remplacer le `<h1>` de l’en-tête par un `<span>` ou un élément adapté, et conserver `<h1>Mentions légales</h1>` dans le contenu principal.

## 2. Balise title peu descriptive

**Observation :** La balise `<title>` contient uniquement `Mentions légales` (ligne 7).

**Problème constaté :** Le titre ne précise pas le nom de l'entreprise. Il pourrait être plus explicite dans les résultats des moteurs de recherche.

**Correction à apporter :** Utiliser un titre plus complet :

```html
<title>Mentions légales | Fleurs Roussel, fleuriste à Blois</title>
```

## 3. Meta description générique

**Observation :** La description actuelle est :

```html
<meta name="description" content="Bienvenue sur le site de Fleurs Roussel.">
```

**Problème constaté :** La description ne correspond pas au contenu spécifique de la page Mentions légales.

**Correction à apporter :** Ajouter une description adaptée :

```html
<meta name="description" content="Consultez les mentions légales du site Fleurs Roussel : informations sur l'éditeur, l'hébergeur et les données personnelles.">
```

## 4. Absence de balise canonical

**Observation :** Aucune balise canonical n'apparaît dans le `<head>` du code fourni.

**Problème constaté :** Aucune URL de référence n'est explicitement indiquée pour cette page.

**Correction à apporter :** Ajouter une balise canonical correspondant à l'URL définitive de la page, après confirmation du domaine de production.


### Test sans JavaScript — Page Bouquets

**Observation :** Après désactivation de JavaScript et rechargement de la page, le titre et le texte de présentation restent visibles, mais les cartes des bouquets et leurs images disparaissent.

**Problème constaté :** Le catalogue des bouquets est chargé dynamiquement à partir du fichier `data/bouquets.json` par le script `js/catalogue.js`. Le contenu des produits dépend donc de l'exécution de JavaScript.

**Correction à apporter :** Vérifier que les moteurs de recherche peuvent accéder au contenu des bouquets après le rendu JavaScript. Si possible, privilégier une solution permettant de rendre les informations importantes accessibles directement dans le HTML initial.


### Anomalie 1 — Blocage de l'exploration dans robots.txt

**Observation :** Le fichier `robots.txt` contient les directives suivantes :
![img_1.png](img_1.png)

**Problème constaté :** La directive `Disallow: /` interdit aux robots concernés d'explorer toutes les pages du site.

**Priorité :** Critique.

**Correction à apporter :** Supprimer la règle de blocage globale lorsque le site sera prêt à être mis en production, afin d'autoriser l'exploration des pages par les moteurs de recherche.

### Anomalie 2 — Absence de sitemap.xml

**Observation :** L'accès à l'adresse `http://localhost:8080/sitemap.xml` retourne une erreur HTTP 404.

**Problème constaté :** Aucun fichier sitemap XML n'est disponible à la racine du site. Les moteurs de recherche ne disposent donc pas de ce fichier pour découvrir les URL importantes du site.

**Priorité :** À corriger.

**Correction à apporter :** Créer un fichier `sitemap.xml` à la racine du projet et y déclarer les URL principales du site.

![img_2.png](img_2.png)


### Anomalie 3 — Page d'accueil interdite à l'indexation

**Observation :** Le fichier `index.html` contient la directive suivante dans la section `<head>` :

```html
<meta name="robots" content="noindex, nofollow">
```

**Problème constaté :** La directive `noindex` demande aux moteurs de recherche de ne pas indexer la page d'accueil. La directive `nofollow` leur demande également de ne pas suivre les liens présents sur cette page.

**Priorité :** Critique.

**Correction à apporter :** Supprimer cette balise lorsque le site sera prêt pour sa mise en production, afin de permettre l'indexation de la page d'accueil.

### Anomalie 4 — URL canonical pointant vers le domaine de préproduction

**Observation :** Le fichier `index.html` contient la balise suivante :

```html
<link rel="canonical" href="https://preprod.fleurs-roussel.fr/">
```

**Problème constaté :** L'URL canonical pointe vers le domaine de préproduction au lieu du domaine officiel du site. Cela peut orienter les moteurs de recherche vers une mauvaise URL de référence.

**Priorité :** Haute.

**Correction à apporter :** Remplacer l'URL de préproduction par l'URL officielle, après confirmation du domaine de production :

```html
<link rel="canonical" href="https://fleurs-roussel.fr/">
```


### Page Bouquets — Balise title et meta description

**Anomalie 1 : Balise title trop générale**

**Observation :** La balise `<title>` contient `Fleurs Roussel`.

**Problème constaté :** Le titre ne précise pas le contenu de la page et ne contient pas de mot-clé descriptif lié aux bouquets.

**Correction à apporter :** Utiliser un titre plus précis : `Nos bouquets de fleurs à Blois | Fleurs Roussel`.

**Anomalie 2 : Meta description générique**

**Observation :** La meta description contient `Bienvenue sur le site de Fleurs Roussel.`

**Problème constaté :** La description ne présente pas les bouquets ni les services proposés sur cette page.

**Correction à apporter :** Rédiger une description spécifique présentant les bouquets artisanaux, les fleurs de saison et la localisation à Blois.


### Page Ateliers — Balise title et meta description

**Anomalie 1 : Balise title trop générale**

**Observation :** La balise `<title>` contient `Fleurs Roussel`.

**Problème constaté :** Le titre ne précise pas que la page présente les ateliers de composition florale.

**Correction à apporter :** Utiliser un titre plus descriptif : `Ateliers de composition florale à Blois | Fleurs Roussel`.

**Anomalie 2 : Meta description générique**

**Observation :** La meta description contient `Bienvenue sur le site de Fleurs Roussel.`

**Problème constaté :** La description ne présente pas les activités proposées sur cette page.

**Correction à apporter :** Rédiger une description spécifique présentant les ateliers de composition florale proposés à Blois.

### Page Livraison — `livraison.html`

- **Observation :** Le titre actuel est « Fleurs Roussel » et la méta-description est « Bienvenue sur le site de Fleurs Roussel. »
- **Problème constaté :** Le titre et la description sont trop génériques. Ils ne précisent ni le service de livraison ni la zone géographique desservie.
- **Correction à apporter :** Utiliser un titre et une description qui intègrent les mots-clés pertinents, notamment « livraison de fleurs » et « Blois ».

**Titre recommandé :**
`Livraison de fleurs à Blois et alentours | Fleurs Roussel`

**Méta-description recommandée :**
`Découvrez le service de livraison de fleurs de Fleurs Roussel à Blois et dans les communes alentours : zones, tarifs et délais.`


### Page Contact — `contact.html`

- **Observation :** Le titre actuel est « Contact » et la méta-description est « Bienvenue sur le site de Fleurs Roussel. »
- **Problème constaté :** Le titre et la description sont trop génériques. Ils ne précisent ni l'activité de la boutique ni sa localisation.
- **Correction à apporter :** Intégrer les mots-clés « fleuriste » et « Blois » et présenter les informations utiles aux visiteurs.

**Titre recommandé :**
`Contact et horaires de votre fleuriste à Blois | Fleurs Roussel`

**Méta-description recommandée :**
`Contactez Fleurs Roussel, fleuriste à Blois : retrouvez l'adresse, les horaires d'ouverture, le téléphone et les coordonnées de la boutique.`

### Page Mentions légales — `mentions-legales.html`

- **Observation :** Le titre actuel est « Mentions légales » et la méta-description est « Bienvenue sur le site de Fleurs Roussel. »
- **Problème constaté :** La méta-description est générique et ne présente pas le contenu de la page.
- **Correction à apporter :** Rédiger une description qui annonce les informations juridiques disponibles sur cette page.

**Titre recommandé :**
`Mentions légales | Fleurs Roussel, fleuriste à Blois`

**Méta-description recommandée :**
`Consultez les mentions légales du site Fleurs Roussel : informations sur l'éditeur, l'hébergeur et les données personnelles.`

### Vérification 6 — Données structurées JSON-LD

**Observation :**  
Le fichier `index.html` contient un script JSON-LD utilisant le type `Florist` de Schema.org.

Les informations suivantes sont renseignées :
- Nom de la boutique : Fleurs Roussel.
- URL du site : https://fleurs-roussel.fr/
- Image principale : images/accueil.jpg.
- Adresse : 12 rue du Commerce, 41000 Blois, France.
- Horaires : du mardi au samedi, de 9h30 à 19h.

**Problème constaté :**  
Le numéro de téléphone de la boutique n'est pas renseigné dans les données structurées.

**Correction à apporter :**  
Ajouter la propriété `telephone` avec le numéro officiel confirmé par la cliente. Vérifier également la validité du balisage JSON-LD avec un outil de test.

**Priorité :** Moyenne.

### Vérification 7 — Descriptions et textes alternatifs des bouquets

**Observation :**  
Le fichier `data/bouquets.json` contient 12 bouquets. Chaque bouquet possède déjà les champs `description` et `alt`.

**Résultat :**  
Les descriptions présentent les compositions florales, les variétés de fleurs et parfois leur saisonnalité. Les textes alternatifs décrivent globalement le contenu des images.

**Points à améliorer :**
- Certaines descriptions contiennent des informations secondaires qui pourraient être mieux adaptées à la présentation commerciale du bouquet.
- Certains textes alternatifs pourraient être plus précis et décrire davantage les éléments réellement visibles sur les images.
- Vérifier que chaque texte alternatif correspond bien à son image.

**Correction à apporter :**  
Relire et améliorer les descriptions et les textes alternatifs avec l'aide d'une IA, en conservant les informations fournies par la fleuriste et en vérifiant chaque proposition.

**Priorité :** Moyenne.
### Vérification 8 — Intégration des descriptions et attributs ALT dans JavaScript

**Observation :**  
Dans le fichier `js/catalogue.js`, la fonction `carte(bouquet)` utilise les propriétés du fichier `data/bouquets.json` pour générer les cartes des bouquets.

- `bouquet.image` permet de charger l'image.
- `bouquet.alt` renseigne l'attribut alternatif de l'image.
- `bouquet.description` affiche la description du bouquet.

**Résultat :**  
Les descriptions et les textes alternatifs renseignés dans le fichier JSON sont bien intégrés dans le HTML généré par JavaScript.

**Point de vigilance :**  
Les cartes des bouquets sont générées dynamiquement après le chargement du fichier JSON. Il faut donc vérifier que les contenus générés sont correctement accessibles aux moteurs de recherche et restent utilisables lorsque JavaScript est désactivé.

**Correction à apporter :**  
Vérifier le rendu des bouquets avec un outil de test SEO et améliorer les descriptions et les textes alternatifs lorsque cela est nécessaire.

**Priorité :** Moyenne.

### Vérification 9 — Fichier sitemap.xml

**Observation :**  
Le fichier `sitemap.xml` est présent à la racine du site et accessible à l'adresse `http://localhost:8080/sitemap.xml`.

**Résultat :**  
Le fichier contient 6 URL correspondant aux pages principales du site :
- Accueil
- Bouquets
- Ateliers
- Livraison
- Contact
- Mentions légales

La structure XML utilise correctement les balises `urlset`, `url` et `loc`.

**Conclusion :**  
Le sitemap est présent et contient les principales pages du site. Il faudra vérifier que toutes les URL correspondent aux adresses réellement accessibles sur le domaine officiel.

### Vérification 10 — Fichier robots.txt

**Observation :**  
Le fichier `robots.txt` est présent à la racine du site.

**Contenu constaté :**
- `User-agent: *` : concerne tous les robots des moteurs de recherche.
- `Allow: /` : autorise l'exploration de toutes les pages.
- `Sitemap: https://fleurs-roussel.fr/sitemap.xml` : indique l'emplacement du sitemap XML.

**Résultat :**  
Le fichier autorise l'exploration du site et indique correctement l'adresse du sitemap. Aucune règle `Disallow: /` n'est présente.

**Conclusion :**  
Aucune anomalie constatée lors de cette vérification.

**Priorité :** Aucune correction nécessaire à ce stade.

### Vérification — Balises Open Graph de la page Bouquets

**Observation :**  
Le fichier `bouquets.html` contient les six principales balises Open Graph : `og:type`, `og:site_name`, `og:title`, `og:description`, `og:url` et `og:image`.

**Résultat :**  
Le titre, la description et l'URL correspondent à la page Bouquets.

**Point à améliorer :**  
La balise `og:image` utilise actuellement l'image principale de la page d'accueil (`images/accueil.jpg`). Une image représentant les bouquets serait plus pertinente pour le partage de cette page sur les réseaux sociaux.

**Correction à apporter :**  
Choisir une image représentative des bouquets et mettre à jour la valeur de `og:image`

### Vérification — Balises Open Graph de la page Ateliers

**Observation :**  
Le fichier `ateliers.html` contient les six principales balises Open Graph : `og:type`, `og:site_name`, `og:title`, `og:description`, `og:url` et `og:image`.

**Résultat :**  
Le titre, la description et l'URL correspondent à la page Ateliers.

**Point à améliorer :**  
La balise `og:image` utilise actuellement l'image principale de la page d'accueil (`images/accueil.jpg`). Une image représentant les ateliers floraux serait plus pertinente pour le partage de cette page sur les réseaux sociaux.

**Correction à apporter :**  
Choisir une image représentative des ateliers et mettre à jour la valeur de `og:image`.

**Priorité :** Faible.

### Vérification — Balises Open Graph de la page Livraison

**Observation :**  
Le fichier `livraison.html` contient les six principales balises Open Graph : `og:type`, `og:site_name`, `og:title`, `og:description`, `og:url` et `og:image`.

**Résultat :**  
Le titre, la description et l'URL correspondent à la page Livraison.

**Point à améliorer :**  
La balise `og:image` utilise actuellement l'image principale de la page d'accueil (`images/accueil.jpg`). Une image illustrant le service de livraison serait plus pertinente pour le partage de cette page sur les réseaux sociaux.

**Correction à apporter :**  
Choisir une image représentative de la livraison et mettre à jour la valeur de `og:image`.

**Priorité :** Faible.

**Priorité :** Faible.

### Page Contact — Open Graph

- **Constat :** Les six principales balises Open Graph sont présentes : `og:type`, `og:site_name`, `og:title`, `og:description`, `og:url` et `og:image`.
- **Points positifs :** Le titre et la description sont adaptés au contenu de la page. L'URL Open Graph correspond à l'URL canonique.
- **Point à améliorer :** L'image `accueil.jpg` est réutilisée sur plusieurs pages. Une image représentant la boutique ou sa devanture serait plus pertinente pour le partage de la page Contact.
- **Conclusion :** Les balises Open Graph sont correctement configurées. Une image spécifique à la page pourrait améliorer la présentation sur les réseaux sociaux.

### Conclusion générale — Open Graph

L'ensemble des six pages du site possède les principales balises Open Graph nécessaires au partage sur les réseaux sociaux. Les titres, descriptions et URL sont adaptés aux différentes pages.

Le principal axe d'amélioration concerne les images : plusieurs pages utilisent actuellement la même image `accueil.jpg`. Il serait préférable de choisir des images représentatives du contenu de chaque page afin de rendre les aperçus de partage plus pertinents.