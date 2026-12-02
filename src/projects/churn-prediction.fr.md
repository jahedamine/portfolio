---
title: Churnscope
tagline: Prédiction du churn et décision de rétention fondée sur le gain net
summary: On charge une base clients ; Churnscope attribue à chaque client une probabilité de départ, explique pourquoi, et aide à choisir qui contacter selon la valeur d'un client et le coût d'une action de rétention.
order: 3
featured: true
cover: /images/projects/churn-prediction/cover.png
stack: [Python, FastAPI, scikit-learn, Random Forest, Pandas, Dashboard web]
results:
  - { value: "0,842", label: "ROC-AUC sur 1 409 clients jamais vus (IC 95 % : 0,824–0,861)" }
  - { value: "0,644", label: "PR-AUC (hasard : 0,265 ; IC 95 % : 0,589–0,692)" }
  - { value: "7 043", label: "clients du jeu Telco (IBM), 26,5 % de churn, 19 variables" }
  - { value: "3", label: "modèles comparés, Random Forest calibré retenu" }
gallery:
  - { src: /images/projects/churn-prediction/screen-1.png, caption: "Performance du modèle et point de fonctionnement. Le seuil est réglable : ici placé à 86 % pour la capture (d'où un rappel faible) ; le bouton « Revenir au seuil optimal » recalcule le meilleur gain net" }
  - { src: /images/projects/churn-prediction/screen-2.png, caption: "Prédire un client : formulaire généré à partir des variables du modèle (champs vides = valeur typique)" }
  - { src: /images/projects/churn-prediction/screen-3.png, caption: "Portefeuille clients : import d'un fichier CSV ou Excel pour scorer toute une base" }
links: []
---

## Le problème

Garder un client coûte généralement bien moins cher qu'en acquérir un nouveau. Mais pour le retenir, encore faut-il savoir **lequel** va partir, **avant** qu'il parte, et décider qui vaut une action de rétention : appeler tout le monde coûte plus cher que ça ne rapporte.

## Ce que fait Churnscope

- **Performance du modèle** : ROC-AUC et PR-AUC avec intervalles de confiance, matrice de confusion, courbes ROC et précision-rappel, calibration, importance des variables, comparaison de trois modèles.
- **Point de fonctionnement** : on règle la valeur d'un client conservé, le coût d'une action de rétention et son taux de réussite ; le seuil se recalcule pour **maximiser le gain net**, au lieu d'un 0,5 arbitraire.
- **Portefeuille clients** : on glisse un CSV ou un Excel et chaque client reçoit sa probabilité de départ. On obtient le risque par segment, un tableau triable, l'explication client par client et un export.
- **Prédire un client** : un formulaire généré depuis les variables du modèle.
- **Données & entraînement** : n'importe quel CSV, avec détection automatique de la cible et décochage automatique des identifiants, des colonnes constantes ou en texte libre, et de celles dont le nom évoque déjà le résultat. L'entraînement tourne en arrière-plan avec une barre de progression.

## Une leçon de rigueur

Ma première version de ce projet affichait 99,8 % de précision et un ROC-AUC de 0,99999 : trop beau pour être vrai. En creusant, j'ai trouvé un jeu de données synthétique quasi déterministe, un identifiant client utilisé comme variable (fuite de données), une API qui attendait 6 champs alors que le modèle en utilisait 23, et une évaluation faite sur les données d'entraînement. J'ai tout reconstruit de zéro : jeu de données réel, évaluation sur des clients jamais vus, calibration, seuil justifié par le gain net, import de données.

L'application affiche d'ailleurs un avertissement « résultat suspect » quand un score est trop parfait : mon ancien jeu synthétique, conservé comme exemple, donne 1,000 et déclenche l'alerte. Il ne représente pas une performance réelle.

## Résultats

Sur le jeu **Telco (IBM, réel)** : 7 043 clients, 26,5 % de churn, 19 variables, Random Forest calibré (isotonique), évalué sur **1 409 clients tenus à l'écart de l'entraînement**.

| Métrique | Valeur |
| --- | --- |
| ROC-AUC | 0,842 (IC 95 % : 0,824–0,861) |
| PR-AUC | 0,644 (IC 95 % : 0,589–0,692 ; hasard : 0,265) |

Un ROC-AUC autour de 0,84 est ce qu'on attend d'un vrai problème de churn : c'est précisément parce qu'il n'est pas « parfait » que le résultat est crédible.

## Limites

- L'application n'a pas d'authentification : elle ne doit pas recevoir de vraies données clients telle quelle.
- Elle n'est pas déployée en ligne ; elle se lance en local (7 tests automatisés passent).
- Les paramètres économiques du point de fonctionnement (valeur d'un client, coût de l'action) sont à valider avec le métier.
