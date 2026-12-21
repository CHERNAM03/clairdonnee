// Pour publier un article : ajoutez un objet en tête de liste.
// Catégories : 'Data analyst', 'Data scientist', 'Machine learning', 'CDA'
export const ARTICLES = [
  { slug: 'boite-outils-data-analyst', categorie: 'Data analyst', titre: 'La boîte à outils du data analyst', resume: 'SQL, Python, Excel, Power BI et Git : quelles tâches pour chaque outil ?', texte: [
    "SQL sert à extraire, filtrer et agréger les données au plus près de la base. Commencez par des requêtes simples, vérifiez les volumes et documentez les règles métier.",
    "Excel convient aux analyses ponctuelles et aux petits modèles financiers. Python avec pandas permet de nettoyer des données plus volumineuses et de rendre les traitements reproductibles.",
    "Power BI ou Tableau transforme les jeux validés en tableaux de bord interactifs. Git conserve enfin l'historique des scripts et des requêtes partagées avec l'équipe.",
    "Ne choisissez pas tous les outils dès le départ. Associez trois briques adaptées à vos sources, à vos utilisateurs et à vos contraintes de maintenance." ] },
  { slug: 'kpi-data-analyst', categorie: 'Data analyst', titre: 'Construire des KPI fiables', resume: 'Définir une formule, un périmètre, une fréquence et une source de vérité.', texte: [
    "Un KPI utile doit répondre à une décision précise : quelle valeur suivre, qui la lit et quelle action elle déclenche ?",
    "Documentez sa formule, ses exclusions, sa granularité et sa source. Par exemple, distinguez le chiffre d'affaires net des ventes brutes, des avoirs et des remboursements.",
    "Validez chaque indicateur sur une période connue avant publication. Affichez aussi les données disponibles, la date de mise à jour et les limites de lecture." ] },
  { slug: 'qualite-donnees-data-analyst', categorie: 'Data analyst', titre: 'Contrôler la qualité des données', resume: 'Doublons, valeurs manquantes, dates, formats et anomalies avant l’analyse.', texte: [
    "Commencez par vérifier les clés, les types, les doublons, les valeurs manquantes et les valeurs impossibles. Un montant négatif peut être normal pour un avoir, mais pas pour une vente.",
    "Comparez les totaux aux sources métier et traquez les écarts avec des contrôles automatisés : nombre de lignes, somme des montants, plage de dates et répartition par catégorie.",
    "Ne corrigez pas une anomalie silencieusement. Signalez-la, identifiez son origine et fixez une règle de traitement documentée." ] },
  { slug: 'sql-avant-tout', categorie: 'Data analyst', titre: 'SQL : le premier outil à maîtriser', resume: 'Jointures, agrégations et fonctions de fenêtre pour interroger vos données.', texte: [
    "Presque toutes les données d'entreprise vivent dans des bases relationnelles. Savoir les interroger directement évite de dépendre d'exports.",
    "Les bases à connaître : SELECT, WHERE, GROUP BY, les jointures (INNER et LEFT), puis les fonctions de fenêtre comme ROW_NUMBER ou SUM() OVER pour les cumuls et les classements.",
    "Prenez l'habitude de nommer vos requêtes, de les versionner et de contrôler les résultats sur un cas connu avant de les diffuser." ] },
  { slug: 'excel-power-bi-tableau', categorie: 'Data analyst', titre: 'Excel, Power BI ou Tableau : lequel choisir', resume: 'Trois outils de visualisation, trois usages.', texte: [
    "Excel reste le plus rapide pour explorer un petit jeu de données ou construire un modèle simple tenu par une personne.",
    "Power BI et Tableau conviennent quand un tableau de bord doit être partagé, actualisé automatiquement et filtré par plusieurs équipes. Power BI s'intègre naturellement à un environnement Microsoft.",
    "Le bon choix dépend surtout de vos sources, de vos licences existantes et de la compétence disponible dans l'équipe." ] },
  { slug: 'python-pandas-jupyter', categorie: 'Data scientist', titre: 'Python, pandas et Jupyter : la boîte à outils de base', resume: 'Explorer, nettoyer et visualiser un jeu de données.', texte: [
    "Jupyter permet de mêler code, résultats et commentaires dans un même carnet, pratique pour explorer et expliquer une analyse.",
    "pandas gère les tableaux de données : chargement, filtres, jointures, valeurs manquantes. NumPy fournit le calcul numérique, Matplotlib et Seaborn les graphiques.",
    "Quand un carnet devient un livrable régulier, transformez-le en scripts versionnés et testés." ] },
  { slug: 'statistiques-essentielles', categorie: 'Data scientist', titre: 'Les statistiques à connaître avant de modéliser', resume: 'Distribution, corrélation, test d’hypothèse et biais.', texte: [
    "Commencez par décrire vos données : moyenne, médiane, dispersion, valeurs extrêmes. Un graphique de distribution évite bien des erreurs.",
    "Une corrélation n'établit pas une cause. Un test d'hypothèse mesure si un écart observé est plausible par hasard, il ne dit pas s'il est important pour l'activité.",
    "Vérifiez enfin que l'échantillon représente bien la population visée, sinon le meilleur modèle reste faux." ] },
  { slug: 'scikit-learn-premier-modele', categorie: 'Machine learning', titre: 'Un premier modèle avec scikit-learn', resume: 'Découper les données, entraîner, évaluer.', texte: [
    "scikit-learn propose une interface homogène : fit pour entraîner, predict pour prédire, des métriques pour évaluer.",
    "Séparez toujours un jeu d'entraînement et un jeu de test avant tout traitement, et utilisez un pipeline pour que la préparation des données reste identique dans les deux cas.",
    "Comparez votre modèle à une référence simple, par exemple la moyenne ou la règle actuelle. S'il ne la bat pas nettement, inutile de le compliquer." ] },
  { slug: 'mlops-suivi-experiences', categorie: 'Machine learning', titre: 'Suivre ses expériences et déployer : notions de MLOps', resume: 'MLflow, versionnement des données et mise en production.', texte: [
    "Un modèle n'a de valeur que s'il est reproductible. Notez les paramètres, la version des données, le code et les métriques de chaque essai. Des outils comme MLflow ou Weights & Biases le font pour vous.",
    "Pour la mise en production, empaquetez le modèle dans un conteneur Docker et exposez-le par une API.",
    "Surveillez ensuite la qualité des prédictions dans le temps : les données évoluent et le modèle se dégrade." ] },
  { slug: 'cda-git-docker', categorie: 'CDA', titre: 'CDA : Git et Docker au quotidien', resume: 'Versionner son code et rendre son application portable.', texte: [
    "Le titre de concepteur développeur d'applications (CDA) demande de savoir travailler en équipe sur un code partagé. Git en est la base : branches, commits clairs, revues avant fusion.",
    "Docker décrit l'environnement de l'application dans un fichier, ce qui évite le fameux « ça marche chez moi ».",
    "Ajoutez une intégration continue qui lance les tests à chaque envoi de code." ] },
  { slug: 'cda-conception-tests', categorie: 'CDA', titre: 'CDA : modéliser, tester, documenter', resume: 'UML, base de données, tests automatisés et API.', texte: [
    "Avant de coder, représentez le besoin : diagrammes UML (cas d'utilisation, classes, séquence) et modèle de données.",
    "Écrivez des tests automatisés, des tests unitaires jusqu'aux tests d'API, et documentez l'API, par exemple avec OpenAPI.",
    "Pensez dès la conception à la sécurité : validation des entrées, gestion des droits et protection des données personnelles. Vérifiez le référentiel officiel du titre pour les attendus de l'examen." ] },
]
