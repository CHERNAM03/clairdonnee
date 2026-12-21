// Tous les contenus du site sont ici : modifiez ce fichier en priorité.
export const SITE = { nom: 'Clairdonnée', email: 'contact@votre-domaine.fr' }

export const VENTES = [42, 45, 51, 48, 57, 61, 55, 50, 66, 71, 78, 92] // k€, fictif

export const SERVICES = [
  { titre: 'Rassembler', texte: 'Une seule base fiable à la place de dix fichiers.', points: ['Connexion CRM, ERP, caisse, Excel', 'Nettoyage et dédoublonnage', 'Entrepôt de données'] },
  { titre: 'Comprendre', texte: "Les bons indicateurs, lisibles par toute l'équipe.", points: ['Tableaux de bord décisionnels', 'Rapports automatiques', 'Analyse clients et marges'] },
  { titre: 'Anticiper', texte: "Agir avant que le problème n'apparaisse dans les comptes.", points: ['Prévision des ventes et des stocks', "Détection d'anomalies", 'Veille concurrentielle sur données publiques'] },
]

export const ETAPES = [
  ['Cadrer', 'Quelles décisions voulez-vous mieux prendre, et à quelle fréquence ?', 'Exemple : décider chaque lundi quels produits réapprovisionner pour éviter les ruptures.'],
  ['Auditer', 'Où sont vos données, qui les saisit, sont-elles fiables ?', 'Exemple : recenser les ventes dans la caisse, les stocks dans Excel et les achats dans l’ERP.'],
  ['Prototyper', 'Un premier tableau de bord sur vos vraies données, pour ajuster tôt.', 'Exemple : comparer les ventes prévues aux ventes réalisées et voir les écarts par produit.'],
  ['Automatiser', 'Les données se mettent à jour sans ressaisie.', 'Exemple : actualiser chaque nuit le tableau de bord à partir de la caisse et de la comptabilité.'],
  ['Transmettre', "Formation de l'équipe, documentation et suivi.", 'Exemple : former les responsables à lire les alertes et reprendre le reporting en autonomie.'],
]

export const CAS = [
  { secteur: 'Commerce', titre: 'Éviter les ruptures de stock', texte: 'Croiser ventes passées et saisonnalité pour savoir quoi commander, et quand.' },
  { secteur: 'Services', titre: 'Voir la marge par mission', texte: "Relier temps passé et facturation pour repérer les contrats qui coûtent plus qu'ils ne rapportent." },
  { secteur: 'E-commerce', titre: 'Retenir les bons clients', texte: 'Identifier ceux qui commandent moins et les relancer à temps.' },
]

export const FAQ = [
  ['Mes données sont en désordre. Est-ce trop tôt ?', 'Non. Le premier travail consiste justement à les rassembler et les fiabiliser.'],
  ['Faut-il changer nos logiciels ?', 'Pas forcément. Nous partons de vos outils et vérifions lesquels peuvent être connectés.'],
  ['Que devient la confidentialité ?', 'Les accès, l’hébergement et les traitements de données personnelles (RGPD) sont définis par écrit avant de commencer.'],
]

export const BESOINS = ['Rassembler mes données', 'Créer un tableau de bord', 'Prévoir ventes ou stocks', 'Je ne sais pas encore']
