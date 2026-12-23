// Tous les contenus du site sont ici : modifiez ce fichier en priorité.
export const SITE = { nom: 'Clairdonnée', email: 'contact@votre-domaine.fr' }

// Compléter uniquement avec des éléments réels et vérifiés ; les blocs vides ne sont pas publiés.
export const PREUVES = [] // { valeur, libelle, precision, verifiee: true }
export const RESULTAT_ACCROCHE = ''
export const DELAIS_ETAPES = {} // Exemple : { Cadrer: '1 semaine' }
export const OFFRE_DEPART = null // { nom, prix, precision }
export const ETUDE_CAS = null // { secteur, titre, contexte, approche, resultat, autorisee: true }
export const TEMOIGNAGE = null // { citation, nom, fonction, autorise: true }
export const HEBERGEMENT = ''
export const SECURITE = [
  ['Périmètre convenu', 'Les sources nécessaires et la finalité de leur usage sont définies avant tout transfert.'],
  ['Accès maîtrisés', 'Les accès requis, leur périmètre et leur durée sont convenus avec vous ; aucun accès n’est présumé.'],
  ['Données et livrables', 'La propriété, les droits d’usage, l’export et la suppression sont précisés dans les conditions de la mission.'],
]

export const VENTES = [42, 45, 51, 48, 57, 61, 60, 57, 66, 71, 78, 80] // k€, fictif, total 716

export const SERVICES = [
  { titre: 'Rassembler', texte: 'Une seule base fiable à la place de dix fichiers.', points: ['Connexion CRM, ERP, caisse, Excel', 'Nettoyage et dédoublonnage', 'Entrepôt de données'], exemple: 'urbanstay-modele' },
  { titre: 'Comprendre', texte: "Les bons indicateurs, lisibles par toute l'équipe.", points: ['Tableaux de bord décisionnels', 'Rapports automatiques', 'Analyse clients et marges'], exemple: 'urbanstay-indicateurs' },
  { titre: 'Anticiper', texte: "Agir avant que le problème n'apparaisse dans les comptes.", points: ['Prévision des ventes et des stocks', "Détection d'anomalies", 'Veille concurrentielle sur données publiques'], exemple: 'urbanstay-actions' },
]

export const ETAPES = [
  ['Cadrer', 'J’échange avec vous pour cerner vos enjeux métier, vos questions clés et la façon dont vous pilotez votre activité aujourd’hui.', 'Exemple : définir quels produits réapprovisionner chaque semaine pour éviter les ruptures.'],
  ['Auditer', 'J’explore vos sources de données, j’évalue leur qualité et j’identifie les opportunités ou angles morts à fort impact.', 'Exemple : réunir les ventes de la caisse, les stocks Excel et les achats de l’ERP pour détecter les écarts.'],
  ['Modéliser', 'Je définis avec vous les bons indicateurs (KPI), la structure des données et un périmètre d’analyse clair et maîtrisé.', 'Exemple : suivre le stock disponible, la vitesse de vente et les produits sous seuil.'],
  ['Analyser & Construire', 'Je nettoie et croise vos données, puis je conçois vos rapports ou tableaux de bord de façon itérative avec vos retours.', 'Exemple : comparer les ventes prévues aux ventes réalisées et visualiser les écarts par produit.'],
  ['Restituer & Déployer', 'Je mets les outils en production, je vous présente des recommandations concrètes et je vous accompagne dans leur prise en main.', 'Exemple : publier un tableau de bord hebdomadaire et former les responsables à l’utiliser.'],
  ['Piloter', 'Je reste disponible pour fiabiliser les flux, enrichir vos indicateurs et faire évoluer vos analyses au fil de vos besoins.', 'Exemple : ajuster les seuils d’alerte et ajouter les nouvelles sources au fur et à mesure de la croissance.'],
]

export const URBANSTAY = {
  titre: 'UrbanStay : piloter une chaîne hôtelière depuis un tableau de bord',
  introduction: 'Projet d’analyse décisionnelle réalisé à partir d’une base PostgreSQL. L’objectif : structurer des données de réservations pour suivre les indicateurs financiers et opérationnels et éclairer les décisions.',
  statut: 'Projet de démonstration : UrbanStay ne désigne pas une mission client. Les chiffres présentés décrivent le jeu de données analysé et ne constituent pas des gains mesurés après déploiement.',
  noteResultats: 'Ces chiffres décrivent les données analysées dans le rapport. Celui-ci ne mesure pas de gains obtenus après le déploiement du tableau de bord.',
  messagesResultats: [
    'Taux d’annulation global : environ 10 %.',
    'Les chambres Confort présentent le taux le plus faible : 8,46 %.',
    'Le segment loisirs représente environ 60 % du chiffre d’affaires.',
    'Booking et le site web concentrent plus de 68 % des réservations.',
    'En janvier, les réservations sont proches de mai, mais le chiffre d’affaires est inférieur.',
    'Projet de démonstration : aucun gain après déploiement n’est mesuré dans le rapport.',
  ],
  indicateurs: [
    { valeur: '≈ 10 %', libelle: 'Taux d’annulation global', detail: 'Ordre de grandeur rapporté dans l’analyse.' },
    { valeur: '≈ 60 %', libelle: 'Chiffre d’affaires du segment loisirs', detail: 'Ce segment représente aussi environ 62 % des réservations.' },
    { valeur: '> 68 %', libelle: 'Réservations via Booking et le site web', detail: 'Les canaux digitaux concentrent la majorité des réservations.' },
    { valeur: 'Janvier', libelle: 'Un écart entre volume et revenu', detail: 'Volume de réservations proche de mai, mais chiffre d’affaires inférieur.' },
  ],
  annulations: [
    { nom: 'Chambres Confort', valeur: 8.46, detail: '34,43 % des réservations' },
    { nom: 'Canal en ligne', valeur: 8.73, detail: '39,33 % des réservations' },
    { nom: 'Suites', valeur: 10, detail: 'Environ 17 % des réservations' },
    { nom: 'Ensemble', valeur: 10, detail: 'Valeur approximative du rapport' },
  ],
  modele: {
    fait: 'Réservations',
    dimensions: ['Clients', 'Chambres', 'Hôtels'],
    relations: [
      { source: 'Hôtels', cible: 'Chambres', cle: 'id_hotel', cardinalite: '1 → N' },
      { source: 'Chambres', cible: 'Réservations', cle: 'id_chambre', cardinalite: '1 → N' },
      { source: 'Clients', cible: 'Réservations', cle: 'id_client', cardinalite: '1 → N' },
    ],
    note: 'La relation entre les hôtels et les réservations passe par les chambres.',
  },
  tableauDeBord: ['Vue synthétique des KPI et du chiffre d’affaires mensuel', 'Analyse temporelle des réservations', 'Comparaisons par canal, segment client et type de chambre'],
  outils: [
    { nom: 'PostgreSQL', role: 'Base de données', type: 'source' },
    { nom: 'DBeaver', role: 'Exploration SQL', type: 'exploration' },
    { nom: 'Power Query', role: 'Préparation', type: 'preparation' },
    { nom: 'DAX', role: 'Mesures KPI', type: 'mesure' },
    { nom: 'Power BI', role: 'Modèle & visualisation', type: 'visualisation' },
  ],
  qualiteDonnees: 'Huit valeurs de montant_total étaient manquantes. Elles ont été laissées non renseignées plutôt qu’imputées, afin de ne pas fausser les indicateurs financiers.',
  recommandations: [
    'Analyser les annulations par canal, période, segment et type de chambre pour cibler les actions.',
    'Évaluer les politiques tarifaires en période creuse, notamment l’écart observé en janvier.',
    'Suivre ensemble le volume, les annulations, la rentabilité et le coût d’acquisition des canaux digitaux.',
    'Approfondir les comparaisons entre villes et établissements pour identifier les écarts locaux.',
  ],
}

const dureesPubliees = Object.entries(DELAIS_ETAPES).filter(([, duree]) => duree)
const reponseDelais = dureesPubliees.length
  ? `Les durées indicatives renseignées pour les étapes sont : ${dureesPubliees.map(([etape, duree]) => `${etape} (${duree})`).join(', ')}. Le calendrier global dépend aussi des sources et de leur disponibilité.`
  : 'Le calendrier dépend des sources, de leur qualité et du périmètre. Nous le précisons après le cadrage plutôt que d’annoncer un délai standard.'
const reponseBudget = OFFRE_DEPART?.nom && OFFRE_DEPART?.prix
  ? `${OFFRE_DEPART.nom} est proposé à ${OFFRE_DEPART.prix}.${OFFRE_DEPART.precision ? ` ${OFFRE_DEPART.precision}` : ''}`
  : 'Le tarif dépend du périmètre et des livrables. Une proposition est établie après un premier échange ; aucun forfait de départ n’est publié pour le moment.'

export const FAQ = [
  ['Mes données sont en désordre. Est-ce trop tôt ?', 'Non. Le premier travail consiste justement à les rassembler et les fiabiliser.'],
  ['Faut-il changer nos logiciels ?', 'Pas nécessairement. Nous commençons par vérifier vos outils et leurs possibilités d’export ou de connexion. La faisabilité dépend des accès disponibles ; un remplacement n’est envisagé que si le besoin le justifie.'],
  ['Qui peut accéder à mes données ?', 'Les accès requis, leur périmètre et les modalités de transfert sont convenus avec vous avant le démarrage. Aucun accès à vos outils n’est présumé.'],
  ['Combien de temps faut-il ?', reponseDelais],
  ['Quel est le budget ?', reponseBudget],
]

export const BESOINS = ['Rassembler mes données', 'Créer un tableau de bord', 'Prévoir ventes ou stocks', 'Formation et montée en compétences', 'Je ne sais pas encore']
