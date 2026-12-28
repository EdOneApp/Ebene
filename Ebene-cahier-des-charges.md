# Ébène — Cahier des charges du site

28 déc. 2026 · @Jean Marie Daniel Vianney Guedegbe

Ébène est un site immersif sur mesure pour l’activité de construction d’Observateur Ébène, avec demande de devis, espace client et dashboard administrateur. La version de démonstration est complète côté interface, sans backend.

## 1. Vision et objectifs

Le visiteur construit une maison en parcourant le site : il part d’un terrain nu et arrive devant une maison livrée. Ce fil conducteur, « De la terre au toit », relie toutes les pages et tous les espaces.

**Ce que le site doit obtenir**

- Transformer l’audience d’Observateur Ébène en demandes de devis et en consultations payantes.
- Rassurer les clients qui construisent à distance, notamment depuis la France, avec des preuves datées à chaque étape.
- Montrer où va l’argent, poste par poste.
- Donner à l’équipe un seul outil pour les demandes, les devis, les chantiers et les documents.

**À qui il s’adresse**

| Public | Situation | Ce qu’il doit trouver |
| --- | --- | --- |
| Diaspora | Veut construire au pays sans être sur place | Suivi photo et vidéo, dépenses justifiées, contact direct |
| Particulier en Côte d’Ivoire | Première maison, budget serré | Étapes claires, estimation, choix des matériaux |
| Investisseur locatif | Cherche un rendement | Modèles adaptés, coût total, délais |
| Acheteur de terrain | Craint le litige foncier | Liste des vérifications, accompagnement à l’achat |
| Client en cours | Chantier ouvert | Avancement, devis, factures, documents |

## 2. Observateur Ébène : la matière disponible

Les sources publiques documentent bien l’humoriste et très peu le constructeur. Ses chantiers, son équipe et ses références devront donc venir de lui.

| Élément | Ce que l’on a | Usage prévu |
| --- | --- | --- |
| Identité | Florent Amany, né à Bouaké ([Wikipédia](https://fr.wikipedia.org/wiki/Observateur_%C3%89b%C3%A8ne)) | Page « Florent » |
| Formation | Lycée scientifique de Yamoussoukro, BTS en électronique ([Wikipédia](https://fr.wikipedia.org/wiki/Observateur_%C3%89b%C3%A8ne)) | Frise du parcours |
| Débuts | Premières vidéos en 2011 | Frise du parcours |
| Télévision et cinéma | Chroniqueur chez Cyril Hanouna, plusieurs films, dont un de Jean-Pascal Zadi en 2025 | Frise, après vérification des titres |
| Construction | Budget détaillé d’une maison de deux pièces publié en juillet 2024 : 3 273 950 FCFA ([Trends](https://www.trends.cd/observateur-ebene-partage-le-budget-de-construction-de-sa-maison-de-2-pieces-a-moins-de-5-000e/)) | Étude de cas « La maison à 5 000 € » |
| Offre actuelle | Consultation sur rendez-vous à 200 000 FCFA, maison individuelle et investissement locatif (affiche publiée sur ses réseaux) | Page « Consultation » |

Les sources se contredisent sur son année de naissance et sur l’orthographe de son nom (Amany ou Amani). Rien de cela n’est publié avant sa confirmation.

## 3. Périmètre et arborescence

Le projet compte quatre ensembles : le site public, l’authentification, l’espace client et le dashboard administrateur. Toutes les pages ci-dessous sont livrées dans la démo.

### Site public

| Page | URL | Rôle |
| --- | --- | --- |
| Accueil immersif | `/` | Raconter la construction, mener au devis |
| Services | `/services` | Vue d’ensemble des offres |
| Détail d’un service | `/services/[slug]` | Contenu, livrables, étapes, questions |
| Modèles de maisons | `/modeles` | Catalogue filtrable |
| Fiche modèle | `/modeles/[slug]` | Maquette 3D, plans, surfaces, options |
| Configurateur | `/configurateur` | Composer sa maison en 3D |
| Terrains | `/terrains` | Terrains proposés, carte et filtres |
| Fiche terrain | `/terrains/[slug]` | Situation, surface, statut des documents |
| Réalisations | `/realisations` | Chantiers livrés et en cours |
| Étude de cas | `/realisations/[slug]` | Avant/après, coûts, durée, vidéos |
| Méthode | `/methode` | Les étapes et qui fait quoi |
| Florent | `/florent` | Parcours et lien avec la construction |
| Vidéos | `/videos` | Vidéos de chantier et conseils |
| Journal | `/journal`, `/journal/[slug]` | Articles et guides, base du SEO |
| Consultation | `/consultation` | Offre payante et prise de rendez-vous |
| Demande de devis | `/devis` | Parcours guidé |
| Suivi de demande | `/devis/suivi` | Statut avec un numéro de dossier |
| Questions fréquentes | `/faq` | Réponses par thème |
| Contact | `/contact` | Formulaire, WhatsApp, e-mail |

### Authentification

Connexion, inscription sur invitation, mot de passe oublié, réinitialisation, vérification par code, choix du profil de démonstration.

### Espaces privés

Espace client sous `/espace`, dashboard sous `/admin`. Leurs écrans sont détaillés aux sections 8 et 9.

## 4. Direction artistique

Le luxe vient de la matière, de la lumière et de la précision du dessin d’architecte. L’univers part du bois d’ébène, de la terre latéritique et du plan technique.

### Couleurs

| Nom | Valeur | Emploi |
| --- | --- | --- |
| Ébène | `#171412` | Fonds immersifs, textes sur clair |
| Aubier | `#EFE8DA` | Fonds clairs, textes sur sombre |
| Latérite | `#B4472B` | Actions principales et points d’attention, rien d’autre |
| Bleu plan | `#1F3C5B` | Plans, schémas, vues techniques |
| Sable doré | `#C8B183` | Traits fins, rappel de son affiche actuelle |
| Béton | `#8E8F8B` | Textes secondaires et bordures, contraste à contrôler |

L’ambiance suit l’heure du jour : aube sur le terrain, plein soleil sur le gros œuvre, fin de journée dorée à la livraison.

### Typographie

- **Titres** : Clash Display, en très grand format, une idée par écran.
- **Texte** : General Sans, 16 px au minimum sur mobile.
- **Cotes, montants, références** : Martian Mono, comme les annotations d’un plan.

### Règles graphiques

- Les cotes et repères de plan servent de système graphique, et portent toujours une vraie information : surface, étape, montant.
- Icônes dessinées sur mesure, au trait, sur une même grille. Aucun emoji dans l’interface.
- Photos traitées avec un étalonnage commun pour que des sources différentes forment une seule série.
- Logo « Ébène » à créer : version complète, monogramme, favicon, version animée. L’accent du É évoque une pente de toit.
- Espaces client et administrateur plus sobres : mêmes couleurs, densité plus forte, thème clair et thème sombre.

## 5. Navigation immersive, animations et 3D

Le site public n’a pas de défilement vertical classique : la molette, le trackpad, le glissement du doigt et les flèches du clavier font avancer des scènes plein écran. L’animation suit exactement le geste, en avant comme en arrière (scroll scrubbing).

### Les scènes de l’accueil

| Scène | Ce que l’on voit | Ce que l’on comprend |
| --- | --- | --- |
| 1. Le trait | Une ligne dorée trace la maison en plan, le titre se dévoile | Qui est Ébène, ce qu’il propose |
| 2. Le terrain | Survol 3D d’une parcelle, bornes et cotes qui apparaissent | Recherche et vérification du terrain |
| 3. Le plan | Le plan 2D se redresse et devient une maquette | Conception et budget |
| 4. Le gros œuvre | Fondations, poteaux, murs et toiture s’assemblent | Suivi du chantier |
| 5. Le second œuvre | Vue éclatée : électricité, plomberie, menuiseries | Coordination des corps de métier |
| 6. Les finitions | Carrelage, peinture et déco changent au toucher | Choix des matériaux |
| 7. La livraison | La maison s’éclaire à la tombée du jour, la caméra entre | Réalisations |
| 8. Florent | Portrait et extrait vidéo | Pourquoi lui faire confiance |
| 9. Votre tour | La maison redevient une ligne, prête à être redessinée | Demande de devis ou consultation |

Un repère d’avancement permanent, gradué comme une règle, permet de sauter à une scène. Un bouton « Passer l’introduction » reste toujours visible.

### Les moments 3D

- **Maison fil rouge** : un modèle unique, découpé par étape de construction, réutilisé dans tout le site et dans le suivi de chantier.
- **Configurateur** : nombre de pièces, niveaux, toiture, façade, sols et couleurs, avec surface mise à jour en direct.
- **Fiche modèle** : rotation, coupe par étage, passage du plan 2D à la 3D, visite intérieure guidée.
- **Vue éclatée** : chaque couche s’ouvre et affiche son rôle et son poste de coût.
- **Terrain** : relief, orientation du soleil et emprise possible de la maison.

### Autres animations

- Transitions entre pages par continuité : l’image d’une carte devient l’en-tête de la fiche.
- Comparateur avant/après à faire glisser sur les réalisations.
- Vidéos de chantier dont la lecture suit le geste.
- Titres révélés ligne par ligne, montants qui se comptent une seule fois.
- Écran de chargement utile : le plan se dessine pendant que la 3D arrive.

### Garde-fous

- Les pages de lecture (articles, FAQ, pages légales) et les dashboards défilent normalement dans leur panneau, car un long texte doit rester lisible.
- Avec « réduire les animations » activé, ou sur un appareil trop faible, le site propose une version simple avec images fixes et défilement classique.
- Le retour arrière, les liens directs vers une scène et le clavier fonctionnent partout.
- Aucun son automatique.

## 6. Contenu des pages publiques

Chaque page répond à une question du client et se termine par une seule action principale.

### Services

Sept offres, chacune avec sa page : à qui elle s’adresse, ce qui est inclus, ce qui ne l’est pas, les livrables, les étapes, les questions fréquentes. La liste est à confirmer par Florent.

1. **Consultation** : cadrer le besoin, le budget et la marche à suivre.
2. **Recherche et achat de terrain** : sélection, visite, vérification des documents avec les professionnels compétents.
3. **Conception** : plans, maquette 3D, dossier de permis avec un architecte.
4. **Construction** : maison individuelle, du gros œuvre à la remise des clés.
5. **Suivi de chantier** : contrôle et comptes rendus pour un chantier confié à d’autres.
6. **Investissement locatif** : choix du modèle, budget, calendrier.
7. **Finitions et décoration** : carrelage, peinture, cuisine, aménagement extérieur.

### Modèles, terrains et réalisations

- **Filtres modèles** : pièces, surface, niveaux, budget, usage (habiter ou louer).
- **Fiche modèle** : maquette 3D, plans par niveau, tableau des surfaces, options, modèles proches, bouton « Partir de ce modèle » qui préremplit le devis.
- **Fiche terrain** : ville, quartier, surface, prix, accès, réseaux, statut de chaque document (fourni, en vérification, manquant), favoris, demande de visite. La position reste approximative.
- **Étude de cas** : contexte, frise du chantier, photos par étape, avant/après, coûts par poste si le client l’accepte, durée prévue et réelle.

### Florent

- Ouverture en portrait plein écran, puis frise horizontale du parcours : Bouaké, Yamoussoukro, les premières vidéos, la télévision, le cinéma, la construction.
- « Pourquoi je construis » : texte personnel, écrit à partir d’un entretien avec lui.
- Étude de cas de sa maison de deux pièces, avec le budget qu’il a publié.
- Vidéos officielles intégrées, liens vers ses réseaux, présentation de l’équipe technique.

### Journal

Premiers sujets : vérifier un terrain avant d’acheter, budget d’une maison poste par poste, construire depuis l’étranger, lire un devis, choisir son carrelage, les étapes du permis de construire.

## 7. Demande de devis

Le devis se remplit en huit écrans courts, avec une maquette qui évolue selon les réponses.

1. **Projet** : construire, acheter un terrain, terminer un chantier, investir.
2. **Terrain** : déjà acquis ou non, ville, surface, documents disponibles.
3. **Maison** : modèle choisi ou création libre, pièces, niveaux, surface.
4. **Niveau de finition** : essentiel, confort, prestige, avec exemples visuels.
5. **Budget et calendrier** : fourchette, date souhaitée, financement.
6. **Fichiers** : plans, photos, titre ou attestation.
7. **Coordonnées** : nom, pays de résidence, téléphone international, WhatsApp, canal préféré, consentement.
8. **Récapitulatif** : modification de chaque réponse, puis envoi.

**Règles**

- Brouillon enregistré automatiquement et reprise possible.
- Validation champ par champ, avec un message qui dit comment corriger.
- Fourchette indicative calculée à partir d’un barème que l’administrateur modifie. Elle porte toujours la mention « estimation non contractuelle ».
- Numéro de dossier à la fin, page de suivi et PDF du récapitulatif.
- Montants en FCFA, avec équivalent en euros.

Statuts d’une demande : reçue, en étude, à compléter, devis envoyé, acceptée, refusée, expirée.

## 8. Espace client

À la connexion, le client voit en un écran où en est sa maison, ce qui a été dépensé et ce qu’on attend de lui.

| Écran | Fonctionnalités |
| --- | --- |
| Accueil | Avancement global, étape en cours, prochaine échéance, dernières photos, actions à faire |
| Mes projets | Liste de tous les projets, recherche, statut, passage de l’un à l’autre |
| Fiche projet | Maquette 3D colorée selon l’avancement, équipe, adresse, dates clés |
| Étapes | Frise et calendrier, tâches par étape, date prévue et réelle, retards expliqués |
| Budget | Prévu, engagé, payé et restant par poste, écarts, graphiques, justificatifs |
| Devis | Consultation, comparaison de versions, question sur une ligne, acceptation ou refus |
| Factures et paiements | Échéancier, factures, reçus, statut de chaque règlement |
| Avenants | Demande de changement, effet sur le prix et le délai, validation |
| Choix des matériaux | Carrelage, peinture, sanitaires et menuiseries proposés, écart de prix, date limite |
| Journal de chantier | Photos et vidéos datées par étape, comparaison de deux dates, météo, commentaires |
| Documents | Dossiers, aperçu, version, téléchargement, dépôt de fichiers |
| Messages | Fil par projet, pièces jointes, accusé de lecture |
| Rendez-vous | Visite sur place ou en vidéo, créneaux, fuseau horaire du client |
| Réserves et garantie | Signalement avec photo, suivi jusqu’à la levée |
| Notifications | Centre de notifications, réglage par canal |
| Profil | Coordonnées, sécurité, proches autorisés à consulter, export et suppression des données |

L’acceptation d’un devis demande une confirmation explicite et garde la date, la version et l’auteur. Dans la démo, la signature et le paiement sont simulés et signalés comme tels.

## 9. Dashboard administrateur

Le dashboard s’ouvre sur ce qui demande une décision aujourd’hui : demandes sans réponse, chantiers en retard, budgets dépassés, paiements attendus.

| Module | Fonctionnalités |
| --- | --- |
| Vue d’ensemble | Alertes, chiffre d’affaires, demandes par semaine, taux de conversion, chantiers actifs |
| Demandes | Tableau et vue en colonnes par statut, attribution, notes, relances, conversion en projet |
| Devis | Éditeur par poste et par ligne, bibliothèque de prix, remises, taxes, versions, aperçu PDF, envoi |
| Clients | Fiche complète, historique, projets, documents, invitation à l’espace client |
| Projets | Création depuis un modèle, planning type, équipe, budget, phases, archivage |
| Planning | Calendrier et diagramme de Gantt, dépendances, conflits de ressources |
| Suivi de chantier | Saisie rapide sur téléphone : photos, avancement, incident, publication au client |
| Achats et dépenses | Dépenses par poste, justificatifs, fournisseurs, comparaison au budget |
| Facturation | Échéanciers, factures, relances, règlements, export |
| Intervenants | Artisans, architectes, fournisseurs, contrats, évaluations internes |
| Terrains | Fiches, documents, statut de vérification, publication |
| Modèles | Plans, surfaces, options, fichiers 3D, publication |
| Contenus | Services, réalisations, articles, vidéos, FAQ, médiathèque, aperçu avant publication |
| Messages et rendez-vous | Boîte commune, réponses types, agenda, créneaux |
| Statistiques | Marge par projet, écarts de coût, délais, origine des demandes, export CSV |
| Paramètres | Société, barème d’estimation, taxes, modèles de documents, SEO, utilisateurs |
| Journal d’activité | Qui a fait quoi et quand |

### Rôles

| Rôle | Accès |
| --- | --- |
| Super administrateur | Tout, y compris utilisateurs et paramètres |
| Responsable de projets | Projets, planning, dépenses, messages de ses chantiers |
| Chef de chantier | Saisie du suivi et des photos, sans les marges |
| Commercial | Demandes, clients, devis, rendez-vous |
| Comptable | Factures, règlements, dépenses, exports |
| Éditeur | Contenus et médiathèque |

**Exigences communes** : recherche globale, filtres enregistrés, tri, pagination, actions groupées, export, états vide, chargement, erreur et succès. Toute suppression demande une confirmation et peut être annulée.

## 10. Suivi de chantier : étapes et postes de coût

Le même découpage sert au devis, au budget, au planning, à la maquette 3D et au journal photo. Un client peut donc suivre une ligne du devis jusqu’à la photo du travail fini.

| Étape | Postes de coût | Preuves attendues |
| --- | --- | --- |
| 1. Terrain | Achat, frais de notaire, bornage, étude de sol | Documents fonciers, plan de bornage |
| 2. Études | Architecte, plans, études techniques, permis | Plans signés, permis |
| 3. Préparation | Nettoyage, terrassement, clôture, eau et électricité de chantier | Photos avant et après |
| 4. Gros œuvre | Fondations, dallage, murs, poteaux, dalle | Photos du ferraillage avant coulage |
| 5. Toiture | Charpente, couverture, étanchéité, évacuation des eaux | Photos, essai d’étanchéité |
| 6. Menuiseries | Portes, fenêtres, grilles, garde-corps | Bons de livraison, photos |
| 7. Réseaux | Électricité, plomberie, climatisation, assainissement | Schémas, essais |
| 8. Revêtements | Enduits, faux plafond, carrelage, peinture | Choix validés par le client |
| 9. Équipements | Cuisine, sanitaires, luminaires, placards | Garanties, notices |
| 10. Extérieurs et décoration | Terrasse, portail, jardin, mobilier | Photos |
| 11. Réception | Contrôles, levée des réserves, remise des clés | Procès-verbal de réception |

Pour chaque poste : montant prévu, engagé, payé, restant, écart, fournisseur, justificatif et pourcentage d’avancement. Les imprévus et les honoraires ont leur propre ligne.

L’avancement global est pondéré par le budget des étapes, et non par leur nombre. Un dépassement au-delà du seuil fixé dans les paramètres alerte l’équipe. Le client le voit après validation et avec son explication.

## 11. Architecture technique

La démo est une application Next.js complète, dont les données passent par une couche de services remplaçable. Brancher un backend ne demandera pas de refaire les écrans.

| Besoin | Choix |
| --- | --- |
| Base | Next.js (App Router, dernière version stable), React, TypeScript strict |
| Styles | Tailwind CSS, variables de design, composants accessibles Radix |
| Animation | GSAP avec ScrollTrigger, Lenis pour le lissage, Motion pour l’interface |
| 3D | Three.js, React Three Fiber, Drei, modèles glTF compressés |
| Formulaires | React Hook Form et Zod |
| Tableaux et graphiques | TanStack Table, Recharts |
| Données | TanStack Query sur une interface de services typée |
| Carte | MapLibre |
| PDF | Génération côté navigateur pour devis et récapitulatifs |
| Tests | Vitest, Playwright, axe pour l’accessibilité |
| Hébergement | Vercel ou serveur Node, à confirmer |

### Fonctionnement de la démo

- Les données viennent de fichiers locaux. Les changements sont conservés dans le navigateur, avec un bouton « Réinitialiser la démo ».
- Un sélecteur ouvre le site en visiteur, client, chef de chantier ou administrateur, sans vrai mot de passe.
- Une action faite d’un côté se voit de l’autre dans le même navigateur : une demande envoyée arrive dans l’admin, un devis accepté devient un projet.
- E-mails, WhatsApp, paiement et signature sont simulés, avec un message clair.
- Jeu de données prévu : 6 projets à des stades différents, 12 demandes, 8 modèles, 10 terrains, 6 réalisations, 8 articles. Tout est fictif et étiqueté « Démonstration ».
- Aucun avis client inventé. Le bloc témoignages existe et reste masqué jusqu’aux vrais avis.

### Entités de données

Utilisateur, client, projet, étape, tâche, poste de coût, devis, version de devis, ligne, facture, paiement, avenant, document, média, compte rendu, message, rendez-vous, réserve, terrain, modèle, option, article, notification, journal d’activité.

### Pour la mise en production

Il faudra ajouter la base de données, l’authentification réelle, le stockage privé des fichiers, les droits contrôlés côté serveur, les e-mails, le paiement et les sauvegardes. Ces travaux sont hors du périmètre de la démo.

## 12. SEO, performance et responsive

Le site doit rester rapide sur un téléphone milieu de gamme en 4G, malgré la 3D.

### SEO

- Tout le texte est rendu côté serveur, y compris celui des scènes animées. La 3D illustre le contenu sans le remplacer.
- Titre, description, URL canonique et image de partage propres à chaque page.
- Données structurées : entreprise de construction, personne, service, article, vidéo, fil d’Ariane.
- `sitemap.xml`, `robots.txt`, maillage interne, redirections, textes alternatifs.
- Pages visées : construire en Côte d’Ivoire, construire depuis la France, prix d’une maison, vérifier un terrain. Une page par ville seulement si un contenu réel la justifie.
- La démo est exclue des moteurs de recherche, tout comme les espaces privés en production.

### Objectifs de performance

| Mesure | Objectif sur mobile |
| --- | --- |
| Affichage du contenu principal (LCP) | 2,5 s au maximum |
| Réactivité (INP) | 200 ms au maximum |
| Stabilité visuelle (CLS) | 0,1 au maximum |
| Modèle 3D de l’accueil | 3 Mo au maximum, chargé après le texte |
| Animation | 60 images/s sur ordinateur, 30 au minimum sur mobile |
| Lighthouse SEO et accessibilité | 95 ou plus |

### Responsive

| Support | Comportement |
| --- | --- |
| Téléphone, 360 à 767 px | Scènes au doigt, cadrage 3D vertical, menu plein écran, actions en bas |
| Tablette, 768 à 1 199 px | Deux colonnes, 3D tactile, navigation latérale repliable |
| Ordinateur, 1 200 px et plus | Expérience complète, raccourcis clavier |
| Très grand écran | Contenu borné, scènes étendues |

Les tableaux des dashboards deviennent des fiches sur téléphone. Le chef de chantier doit pouvoir publier un compte rendu d’une seule main.

### Accessibilité

Niveau visé WCAG 2.2 AA : contraste, focus visible, navigation au clavier, lecteurs d’écran, sous-titres, zones tactiles de 44 px. Chaque scène 3D a un équivalent texte.

## 13. Pages légales et pages d’erreur

### Pages légales

| Page | Contenu principal |
| --- | --- |
| Mentions légales | Éditeur, immatriculation, directeur de publication, hébergeur, contact |
| CGU | Accès au site, comptes, usage de l’espace client, responsabilités |
| Conditions de vente et de prestation | Consultation, devis, paiement, annulation, avenants, délais, litiges |
| Confidentialité | Données collectées, usages, durées, droits, destinataires |
| Cookies | Liste, choix par catégorie, retrait du consentement |
| Estimations et visuels | Valeur indicative des prix et des images 3D |
| Accessibilité | Niveau atteint, limites, contact |
| Crédits | Auteurs des photos, vidéos, polices et modèles 3D |

En Côte d’Ivoire, la loi n° 2013-450 impose de déclarer le traitement de données personnelles à l’ARTCI ([Osiris](https://osiris.sn/Cote-d-Ivoire-L-ARTCI-met-en-garde.html)). L’offre vise aussi la France : l’application du RGPD est à vérifier. Les textes de la démo sont des projets, à faire relire par un juriste avant la mise en ligne.

### Pages d’erreur et états particuliers

| Cas | Idée visuelle | Sortie proposée |
| --- | --- | --- |
| 404, page introuvable | Une porte dessinée sur un plan, sans pièce derrière | Accueil, modèles, recherche |
| 500, erreur du site | Le plan perd ses cotes | Réessayer, contacter |
| 403, accès refusé | Portail fermé | Changer de profil, accueil |
| 401, session expirée | Lumières de la maison éteintes | Se reconnecter et revenir à la page |
| Hors connexion | Maquette en fil de fer | Pages déjà consultées, réessai |
| Maintenance | Échafaudage autour du logo | Heure de retour, contact |
| Lien ou devis expiré | Tampon « expiré » sur le plan | Demander une nouvelle version |
| Aucun résultat | Terrain vide | Effacer les filtres |

Une erreur dans un module n’efface jamais le reste de l’écran.

## 14. Images, vidéos et droits

Trouver une image en ligne ne donne pas le droit de l’utiliser. Chaque média du site a donc une source et une licence notées dans un registre.

| Besoin | Source | Condition |
| --- | --- | --- |
| Portraits de Florent | Ses propres photos ou une séance dédiée | Accord écrit |
| Ses vidéos | Lecteur officiel YouTube, Facebook ou Instagram | Intégration, sans copie du fichier |
| Chantiers et maisons livrées | Ses archives, puis tournage sur site | Accord du propriétaire |
| Ambiances et matières | Unsplash, Pexels ou banque payante | Licence conservée |
| Maisons, plans, coupes | Modèles 3D et rendus créés pour Ébène | Propriété cédée au client |
| Articles de presse | Titre et lien | Pas de reprise de photo ni d’article |

- Une image d’ambiance n’est jamais présentée comme un chantier réalisé par Ébène.
- Dans la démo, le portrait de Florent est remplacé par un emplacement stylisé tant qu’il n’a pas fourni ses photos.
- **Tournage conseillé** : une journée avec drone, portraits, un chantier en cours, une maison terminée et un entretien filmé.
- **Formats** : AVIF et WebP, plusieurs tailles, vidéos courtes compressées, image d’attente pour chaque média.

## 15. Réalisation et recette

La démo est livrée en une fois, complète. Les lots fixent seulement l’ordre de fabrication.

1. **Fondations** : design system, logo, navigation, données fictives, services.
2. **Maison 3D** : modèle découpé par étape, éclairages, versions légères.
3. **Accueil immersif** : les neuf scènes, sur ordinateur puis sur mobile.
4. **Pages publiques** : services, modèles, configurateur, terrains, réalisations, Florent, journal.
5. **Devis et consultation** : parcours, estimation, suivi, PDF.
6. **Espace client** : tous les écrans de la section 8.
7. **Dashboard administrateur** : tous les modules et les six rôles.
8. **Finitions** : pages légales, erreurs, SEO, accessibilité, performance, recette.

### Critères d’acceptation

- [ ] Toutes les pages de l’arborescence existent, avec un contenu final et sans faux texte.
- [ ] Aucun bouton ni lien ne mène à une impasse.
- [ ] Le scénario complet fonctionne : demande, devis, acceptation, projet, suivi, réception.
- [ ] Chaque rôle voit uniquement ses écrans.
- [ ] Chaque écran a ses états vide, chargement, erreur et succès.
- [ ] Le site est vérifié à 360, 768, 1 280 et 1 920 px, sur Chrome, Safari, Firefox et Edge.
- [ ] Les animations suivent le geste dans les deux sens, sans saut ni blocage.
- [ ] La version sans animation donne accès à tout le contenu.
- [ ] Les objectifs de performance de la section 12 sont mesurés sur un vrai téléphone.
- [ ] Aucune erreur dans la console, compilation et tests sans échec.
- [ ] Chaque média figure dans le registre des droits.
- [ ] Les données fictives sont signalées et la démo n’est pas indexée.

### Livrables

Code source documenté, démo en ligne, design system, fichiers 3D, logo et déclinaisons, registre des médias, guide d’utilisation, contrat d’API pour le futur backend, scénario de présentation de dix minutes.

## 16. Points à valider avec Florent

Aucun de ces points ne bloque la démo. Tous sont nécessaires avant une mise en ligne publique.

- [ ] Accord sur l’usage de son nom, de son image et du nom « Ébène »
- [ ] Société, immatriculation et adresse à afficher
- [ ] Liste exacte des services, zones couvertes et tarifs
- [ ] Consultation à 200 000 FCFA : durée, contenu, livrable, déduction éventuelle
- [ ] Architectes, ingénieurs et entreprises partenaires
- [ ] Chantiers réalisés, photos et accords des propriétaires
- [ ] Biographie, date de naissance et orthographe du nom
- [ ] Moyens de paiement souhaités
- [ ] Nom de domaine et disponibilité de la marque
- [ ] Version anglaise, oui ou non

## Sources

- [Observateur Ébène, Wikipédia](https://fr.wikipedia.org/wiki/Observateur_%C3%89b%C3%A8ne)
- [Budget de sa maison de deux pièces, Trends, 1er juillet 2024](https://www.trends.cd/observateur-ebene-partage-le-budget-de-construction-de-sa-maison-de-2-pieces-a-moins-de-5-000e/)
- [Rappel de l’ARTCI sur la loi n° 2013-450, Osiris, 8 août 2023](https://osiris.sn/Cote-d-Ivoire-L-ARTCI-met-en-garde.html)
- Affiche « Votre projet de construction bien préparé », consultée le 28 décembre 2026
