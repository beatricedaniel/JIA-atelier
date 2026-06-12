# Changelog

Toutes les évolutions notables de ce projet sont consignées ici.
Format inspiré de [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/).

## [Non publié]

### Ajouté
- **Socle technique** : projet Vite vanilla + pnpm, intégration du **DSFR de base** (CSS + JS via `@gouvfr/dsfr`). Markup `fr-*` récupéré via le MCP `dsfr`. *(#1)*
- **Landing mobile-first DSFR** : en-tête, hero avec accroche et CTA, encart urgence (15 / 112), bloc « bons gestes » (tuiles), pied de page conforme. *(#2)*
- **Auto-diagnostic de vulnérabilité** : questionnaire de 5 questions, score calculé **100 % côté client**, 3 niveaux de risque (faible / modéré / élevé). *(#3)*
- **Recommandations personnalisées** affichées à l'issue du diagnostic, déclenchées selon le profil et le contexte (logement, âge/santé, isolement, exposition). *(#4)*
- **Espace relais / aidant** : checklist canicule quotidienne + lien de fiche réflexe. *(#5)*
- **Capture e-mail** d'alerte locale avec envoi **simulé** (confirmation côté client, mention RGPD). *(#6)*

### Notes
- Périmètre atelier : **100 % client**, sans API ni back-end. Carte de vigilance temps réel, annuaire géolocalisé, multilinguisme et mesure d'audience restent **hors périmètre**.
- Spec produit complète dans le [README](README.md), dérivée de `recherche_utilisateur/`.
