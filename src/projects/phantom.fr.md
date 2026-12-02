---
title: Phantom
tagline: Copilote IA temps réel pour conseillers de centres d'appels
summary: Pendant un appel, Phantom écoute la conversation et affiche au conseiller la bonne procédure au bon moment, puis prépare le résumé de fin d'appel. 100 % local, aucune donnée envoyée dans le cloud, pensé pour les centres d'appels marocains.
order: 1
featured: true
cover: /images/projects/phantom/cover.png
stack: [Python, FastAPI, WebSocket, RAG, ChromaDB, Ollama, Qwen2.5, Embeddings multilingues, pytest]
results:
  - { value: "100 %", label: "local : aucune donnée de l'appel ne quitte le serveur du centre" }
  - { value: "1–2 s", label: "latence mesurée du conseil affiché (prototype sur CPU, 1 conseiller)" }
  - { value: "100/100", label: "appels simultanés simulés traités sans erreur (LLM simulé à 1,2 s)" }
  - { value: "189", label: "tests automatisés, linter propre (Phantom Pro v1.2)" }
  - { value: "5", label: "modules métier indépendants" }
links: []
---

## Le problème

Un téléconseiller doit écouter le client, retrouver la bonne procédure dans une base de connaissances souvent énorme, et rester aimable, le tout en direct. Résultat : du temps perdu à chercher, des erreurs de procédure, des nouveaux conseillers longs à former, et des fins d'appel où l'historisation est bâclée.

## La solution

**Phantom** est un copilote qui tourne pendant l'appel. Il transcrit la conversation, comprend la situation du client (résiliation, problème de connexion, demande commerciale…) et affiche immédiatement la procédure pertinente, avec les phrases clés à utiliser. À la fin de l'appel, il prépare un résumé pour faciliter l'historisation.

Le choix de départ était clair : **tout tourne en local**. Dans un centre d'appels, les conversations sont sensibles. Phantom est conçu pour être installé sur le serveur du centre, avec un simple lien de lancement sur le poste de chaque conseiller.

## Comment ça marche

1. Le micro du conseiller est transcrit en continu (API Web Speech de Chrome dans la version actuelle, remplacement par Faster-Whisper sur GPU prévu).
2. Le texte arrive en temps réel au serveur via **WebSocket**.
3. Le service **RAG** retrouve les passages de procédure les plus proches grâce aux embeddings multilingues et à **ChromaDB**.
4. Un LLM local (**Qwen2.5 via Ollama**) reformule un conseil court et directement actionnable. Un mode de secours sans génération renvoie directement le bon passage si le LLM échoue ou tarde.
5. Le conseiller note la suggestion (utile / inutile) : ce retour sert à améliorer le système.

## Le résumé de fin d'appel

- **Conversation en mémoire** : les échanges du client et du conseiller restent en RAM pendant l'appel, jamais sur disque.
- **Deux envois** : à la fin de l'appel, une synthèse à règles part tout de suite au conseiller et en base. Une version rédigée par le LLM (besoin, ce que le conseiller a réellement fait, résumé en deux phrases) la remplace ensuite ; si le LLM échoue, la version à règles reste.
- **File LLM séparée** : les synthèses ont leur propre file, pour qu'un pic de raccrochés ne ralentisse pas les suggestions en direct.
- **Confidentialité** : le texte stocké est limité au besoin, à la solution et au résumé, avec données personnelles masquées, et jamais le nom du client.

## Choix techniques importants

- **Architecture modulaire** : chaque service métier (commercial, rétention, rappel, transfert, nouvelle demande) est un module autonome avec son propre traitement, son workflow et ses états. On adapte Phantom à la structure d'un centre sans toucher au reste.
- **Chunking par sections Markdown** : les procédures sont découpées selon leur structure, pas à taille fixe, ce qui améliore la pertinence de la recherche.
- **Mode de secours** : mieux vaut renvoyer directement le bon document que laisser le conseiller sans réponse.
- **Tests automatisés** : des tests pytest vérifient notamment que la recherche renvoie le bon document (par exemple *résiliation* → procédure de résiliation).

## Fiabilisation

Un premier audit technique a corrigé 8 problèmes : erreurs dans la logique des requêtes RAG, chunking inadapté, instabilité du mode de secours, contamination de phrases dans le workflow de rétention. La version v1.2 va plus loin, suite à une revue de bout en bout (de la connexion téléphonie au résumé final) :

- les appels inactifs sont finalisés (synthèse, base, file CRM) avant la libération de leur état, pour qu'aucun résumé ne se perde si la fin d'appel n'arrive jamais ;
- les échecs d'authentification sont comptés par IP **et** par jeton : des onglets périmés ne bloquent plus un conseiller valide ;
- la capacité passe de 50 à 150 appels simultanés, et tout refus est journalisé et compté ;
- l'envoi vers le CRM est idempotent (un appel ne peut pas être créé deux fois) ;
- la décision « le client refuse l'offre » n'est déduite que s'il y a une offre en cours ;
- un banc de charge rejoue le vrai chemin de production.

## Sur le terrain

Brochure commerciale, présentation tarifaire, projet de convention pilote, et prospection directe dans des centres d'appels de Casablanca. Une démonstration auprès d'un responsable de centre a reçu un retour positif.

## Mesures et limites (en toute transparence)

- La latence de 1 à 2 secondes a été mesurée sur le **CPU d'un ordinateur personnel**, avec un modèle Qwen2.5 1,5B quantifié 4 bits, **pour un seul conseiller à la fois**.
- Le test de 100 appels simultanés utilise un **LLM simulé à 1,2 s** : il valide la robustesse du chemin de production (100/100 fins d'appel reçues, 100/100 synthèses en base, 0 erreur), pas encore la capacité réelle d'un GPU. Les synthèses finales rédigées par le LLM arrivent en 30 s en médiane et 55 s au 95e centile.
- Pas encore traités : un transfert qui réutilise le même identifiant d'appel écrase la première partie de l'appel ; aucun connecteur réel vers Avaya ou Genesys n'est encore écrit ; les capacités du STT et du LLM sur le GPU du centre restent à mesurer en pilote.
- La version actuelle fonctionne en français ; la darija et l'arabe ne sont pas encore pris en charge.

## Et ensuite

Une couche d'intégration indépendante de la téléphonie (Avaya, Genesys…) et du CRM, un pilote dans des centres d'appels de Casablanca, et la transcription locale avec Faster-Whisper.
