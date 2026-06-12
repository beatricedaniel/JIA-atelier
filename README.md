# Fortes Chaleurs & Canicules — Spécification produit (MVP)

> Produit numérique de prévention des fortes chaleurs, porté par la **DGS** avec l'appui de la **DNUM (Studio Produit)**. Cette spec dérive directement de la recherche utilisateur (`recherche_utilisateur/`) : 17 entretiens, 347 réponses questionnaire, 6 tests, benchmark 4 pays.

**Statut :** spec MVP pour l'atelier — périmètre volontairement resserré.
**Date :** 12 juin 2026.

---

## 1. Vision produit

**Aujourd'hui, l'information officielle de prévention canicule existe mais n'atteint pas sa cible.** Le site actuel (2022) est méconnu, daté, jugé peu fiable, mal adapté au mobile. Pendant ce temps, les citoyens se rabattent sur les applis météo et les réseaux sociaux, et les populations les plus vulnérables restent hors de portée du numérique.

> *« Un site du gouvernement sur la canicule ? Non, je ne savais même pas que ça existait. »* — Participante, 34 ans, Lyon
> *« Si je tombe sur un site comme ça, je me dis que le sujet n'est pas pris au sérieux. Je ferme. »* — Participante, 41 ans, Nanterre

**Notre pari :** un produit **mobile-first, conforme DSFR, accessible**, qui transforme une information générique et passive en un parcours **localisé, personnalisé et actionnable** — et qui outille aussi les **relais humains** (aidants, professionnels) qui touchent les plus fragiles.

**Proposition de valeur en une phrase :**
> *« Il fait 38° chez toi : voilà ton niveau de risque, ce que tu peux faire maintenant, et où aller au frais près de toi. »*

---

## 2. Problème — ce que dit le terrain

| # | Enseignement | Donnée clé |
|---|--------------|-----------|
| F1 | L'information officielle est **invisible** | 64 % ignorent qu'un site .gouv existe ; 89 % passent par les applis météo |
| F2 | Le site actuel **n'inspire pas confiance** | 5/6 testeurs le jugent « vieux » ; liens cassés, mobile inadapté |
| F3 | Le besoin n°1 est la **localisation** | 78 % veulent une info à l'échelle ville/quartier ; 71 % réclament un annuaire de lieux frais |
| F4 | Les **vulnérables** sont les plus éloignés du numérique | Le levier, ce sont les **relais** (aidants, CCAS, voisins) |
| F5 | Les gestes sont **connus mais pas appliqués** | 91 % les connaissent, 34 % seulement les appliquent → besoin de contexte/action |
| F6 | L'**auto-diagnostic** suscite un fort intérêt | 58 % le placent dans leur top 3 — pour soi ou pour convaincre un proche |

**Personas porteurs :** Nadia (36, parent urbain), Michel (72, retraité en déni), Sophie (48, auxiliaire de vie / relais), Karim (31, chef de chantier BTP).

---

## 3. Objectifs & indicateurs (KPI)

| Objectif | KPI cible (post-lancement) |
|----------|----------------------------|
| Rendre l'info **trouvable et crédible** | Taux de rebond < 50 % (vs > 70 % aujourd'hui), conformité DSFR + RGAA AA |
| **Faire passer à l'action** | ≥ 30 % des visiteurs complètent l'auto-diagnostic |
| **Personnaliser** la réponse | ≥ 50 % des diagnostics aboutissent à l'affichage de recommandations adaptées |
| **Capter** pour réengager | ≥ 8 % d'inscriptions à une alerte/lettre d'info parmi les diagnostiqués |
| **Outiller les relais** | ≥ 1 fiche réflexe consultée / téléchargée par session « aidant » |

---

## 4. Fonctionnalités

### 4.1 Dans le périmètre du MVP (atelier — 100 % client)

1. **Landing mobile-first DSFR** — hero clair, niveau de message « que faire maintenant », réassurance institutionnelle, accroche vers l'auto-diagnostic. *(F1, F2)*
2. **Auto-diagnostic de vulnérabilité** — questionnaire court (âge, logement, isolement, pathologies, activité/exposition) → **score de risque** calculé **côté client**. *(F6)*
3. **Recommandations personnalisées** — à l'issue du diagnostic, gestes prioritaires adaptés au profil et au contexte (« appartement sous les toits », « travail en extérieur »…). *(F5, F6)*
4. **Gestes de prévention contextualisés** — bloc de fiches actionnables (pictogrammes, langage clair). *(F5)*
5. **Espace relais / aidant** — fiche réflexe + checklist canicule, imprimable/partageable. *(F4)*
6. **Capture d'intérêt** — formulaire e-mail front (alerte locale / lettre d'info), envoi simulé pour la démo. *(KPI réengagement)*

### 4.2 Hors périmètre de l'atelier (mentionné, pas construit)

- Carte de vigilance **temps réel** (API Météo-France) et prévisions hyperlocales.
- **Annuaire géolocalisé** de lieux rafraîchis (données collectivités/ARS).
- Parcours multilingues (anglais, arabe, turc), contenus FALC.
- Espace territoire, matching/logistique, mesure d'audience serveur (Matomo réel).

> Ces briques sont la cible produit complète mais nécessitent API, données et back-end — hors slice atelier.

---

## 5. Parcours principal (slice atelier)

```
Landing (accroche localisée + réassurance)
   └─► Auto-diagnostic (5–7 questions, client)
          └─► Score de risque (faible / modéré / élevé)
                 └─► Recommandations personnalisées + gestes
                        └─► Capture e-mail (alerte locale)  ─┐
                        └─► Accès espace relais / fiche réflexe ┘
```

---

## 6. Exigences transverses (non négociables)

- **Mobile-first** : 72 % des répondants consulteraient sur smartphone.
- **DSFR natif** : markup `fr-*`, CSS et JS du DSFR — récupérés via le **MCP `dsfr`**, jamais inventés.
- **Accessibilité RGAA AA** : contraste, navigation clavier, langage clair, pictogrammes.
- **Qualité technique** : zéro lien cassé, performance, code lisible — la crédibilité en dépend (F2).

---

## 7. Stack technique (étape code)

Landing **client-only, sans React** :

- **Vite** (template vanilla) + **pnpm**.
- **DSFR de base** (markup `fr-*`, CSS/JS DSFR) via le MCP `dsfr`.
- Logique du simulateur d'éligibilité **en JS vanilla** côté client.

```
index.html          # page unique, markup DSFR (fr-*)
src/
  main.js           # point d'entrée JS, logique du simulateur
  style.css         # surcharges légères
public/             # assets statiques
```

```bash
pnpm install   # dépendances
pnpm dev       # serveur de dev (hot-reload)
pnpm build     # build de production → dist/
pnpm preview   # prévisualiser le build
```

---

## 8. Suite

Maquette (Claude Design) → board GitHub Projects (tickets priorisés) → tâches techniques → code (PR) → doc & changelog. La maquette sera déposée dans `maquette/` ; la landing s'alignera dessus.

---

*Spec dérivée de `recherche_utilisateur/` — Document de travail atelier JIA.*
