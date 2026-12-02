---
title: FraudLens
tagline: Plateforme de détection de fraude de bout en bout, évaluée honnêtement
summary: On charge un CSV de transactions étiquetées ; FraudLens entraîne et évalue un modèle sans fuite de données, puis score les transactions en expliquant chaque décision. API FastAPI et dashboard inclus.
order: 2
featured: true
cover: /images/projects/fraud-detection/cover.png
stack: [Python, FastAPI, scikit-learn, XGBoost, SHAP, Pandas, Docker, Dashboard web]
results:
  - { value: "0,793", label: "PR-AUC sur un test chronologique de 75 fraudes (IC 95 % : 0,71–0,87 ; hasard : 0,001)" }
  - { value: "0,983", label: "ROC-AUC (régression logistique)" }
  - { value: "65,3 %", label: "des fraudes repérées au seuil optimal : 49 sur 75" }
  - { value: "90,7 %", label: "de précision, soit 0,9 alerte pour 1 000 transactions" }
  - { value: "39 %", label: "des pertes de fraude évitées (coût d'une alerte fixé à 25)" }
gallery:
  - { src: /images/projects/fraud-detection/screen-1.png, caption: "Dashboard : performance sur un jeu de test jamais vu, et curseur de seuil pour visualiser le compromis entre fraudes repérées et fausses alertes" }
  - { src: /images/projects/fraud-detection/screen-2.png, caption: "Scoring d'une transaction : probabilité de fraude et raisons de la décision" }
  - { src: /images/projects/fraud-detection/screen-3.png, caption: "Données & modèles : chargement d'un jeu de données et comparaison des modèles" }
  - { src: /images/projects/fraud-detection/screen-4.png, caption: "Scoring par lot : un fichier de transactions scoré en une fois" }
links: []
---

## Le problème

La fraude est rare mais coûteuse : sur le jeu de données public de cartes bancaires de Kaggle (`creditcard.csv`), seules 0,17 % des transactions sont frauduleuses. Un modèle qui répond toujours « légitime » aurait 99,8 % d'exactitude… et serait totalement inutile. Autres difficultés : les coûts sont asymétriques (rater une fraude coûte son montant, une fausse alerte coûte du temps d'analyste et de la gêne client) et, en production, on prédit le futur avec le passé.

## Ce que j'ai construit

**FraudLens** est un système complet, pas un notebook : on charge un CSV de transactions étiquetées, la plateforme entraîne et évalue un modèle **sans fuite de données**, puis score les transactions avec **les raisons de chaque décision**. Tout passe par une API FastAPI (`/api/predict`, `/api/score-batch`) et un dashboard. L'accent est mis sur l'évaluation honnête : découpage chronologique, PR-AUC avec intervalle de confiance, seuil de décision basé sur le coût métier.

## Le pipeline

1. **Détection automatique des colonnes** : cible, date, client, montant.
2. **Features** : colonnes brutes, heure et jour, log du montant. Avec un identifiant client et une date, des variables comportementales s'ajoutent (transactions de la dernière heure et des dernières 24 h, montant par rapport à la moyenne du client, délai depuis la dernière transaction, première utilisation d'un pays ou d'un appareil). Elles n'utilisent que le passé, et un test unitaire le vérifie.
3. **Découpage chronologique 60/20/20** : entraînement sur le passé, validation au milieu, test sur le futur, jamais touché avant le rapport final.
4. **Deux modèles** comparés : régression logistique (référence) et XGBoost. Le meilleur sur la validation est retenu.
5. **Calibration** (Platt) pour que les scores se lisent comme des probabilités.
6. **Seuil de décision** qui minimise « montants de fraude ratés + coût par alerte », calculé sur la validation.
7. **Explications** : contribution de chaque variable au score (SHAP exact pour XGBoost), pour pouvoir dire pourquoi une transaction est bloquée.
8. **Service** : API, dashboard, scoring unitaire et par lot.

## Les choix qui comptent

- **PR-AUC** plutôt qu'exactitude ou ROC-AUC : elle mesure ce qui compte quand la fraude est rare.
- **Pas de SMOTE** : le suréchantillonnage fausse les probabilités et fuit facilement ; j'utilise des poids de classes.
- **Découpage chronologique** : un découpage aléatoire gonfle les scores parce que le modèle voit le futur. C'est pour cela que mes chiffres sont plus bas que ceux de beaucoup de notebooks.
- **Même code à l'entraînement et en production** : pas de décalage entre les deux.
- **Garde-fous affichés dans le dashboard** : détecteur de fuite (une variable seule avec une AUC > 0,97), nombre minimum de fraudes par jeu, colonnes écartées.

## Résultats

| Jeu de données | PR-AUC | Autres |
| --- | --- | --- |
| Kaggle `creditcard.csv` (réel, test chronologique, 75 fraudes) | 0,793 (IC 95 % : 0,71–0,87) | ROC-AUC 0,983 |

- La régression logistique et XGBoost sont à égalité (0,793 contre 0,792). Explication : les variables V1 à V28 sont des composantes PCA, presque linéaires : un modèle simple est compétitif, et c'est lui qui est retenu.
- Le test ne contient que 75 fraudes, d'où l'intervalle de confiance affiché partout.
- Le rappel de 65 % vient du coût par alerte fixé à 25, alors que les fraudes de ce jeu sont souvent de petit montant. Le curseur de seuil permet de voir le compromis plutôt qu'un seul chiffre.
- Des données de démo synthétiques sont fournies pour essayer l'interface ; elles ne représentent pas une performance réelle.

## Une erreur attrapée en recoupant les métriques

En comparant deux écrans, j'ai remarqué que la PR-AUC du modèle (0,737) ne correspondait pas à celle du tableau de comparaison (0,793). La cause : je bornais les probabilités avant la calibration, ce qui créait des égalités de scores et faussait le classement. J'ai corrigé en travaillant sur les log-odds bruts et ajouté un test de non-régression. La leçon : toujours recouper ses métriques entre elles.

## Limites et suite

- **Surveillance** : suivi de la dérive des données, et de la performance quand les étiquettes arrivent avec retard (les rétrofacturations arrivent des semaines plus tard).
- **Production** : authentification, suivi des versions de modèles (MLflow), historique client dans un stockage rapide (Redis) pour le temps réel. L'API est conteneurisée (Dockerfile fourni).
- **Scoring par lot** : l'historique client est calculé à partir du fichier envoyé uniquement.
- **Seuil** : il dépend d'hypothèses de coût, à valider avec le métier.
- L'interface de FraudLens est en anglais.
