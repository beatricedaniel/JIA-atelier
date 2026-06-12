// Point d'entrée JS de la landing « Fortes Chaleurs & Canicules ».
// 100 % côté client : aucune donnée n'est envoyée à un serveur.

// DSFR : le CSS et le JS s'initialisent seuls une fois importés.
import '@gouvfr/dsfr/dist/dsfr.min.css'
import '@gouvfr/dsfr/dist/utility/utility.min.css'
import '@gouvfr/dsfr/dist/dsfr.module.min.js'

import './style.css'

// --- Auto-diagnostic de vulnérabilité ------------------------------------
// Chaque réponse porte un score (attribut value). On additionne, puis on
// classe le résultat en 3 niveaux. Les seuils sont volontairement simples et
// explicites — c'est un outil de prise de conscience, pas un avis médical.

const CHAMPS = ['age', 'logement', 'sante', 'isolement', 'activite']

const NIVEAUX = [
  {
    seuil: 4,
    cle: 'faible',
    titre: 'Vulnérabilité faible',
    couleur: 'fr-callout--green-emeraude',
    icone: 'fr-icon-success-line',
    message:
      "Votre exposition au risque chaleur paraît limitée. Restez vigilant·e malgré tout : la chaleur peut surprendre. Gardez les bons réflexes et pensez aux personnes plus fragiles autour de vous.",
  },
  {
    seuil: 8,
    cle: 'modere',
    titre: 'Vulnérabilité modérée',
    couleur: 'fr-callout--brown-caramel',
    icone: 'fr-icon-warning-line',
    message:
      "Plusieurs facteurs augmentent votre risque. En période de forte chaleur, appliquez les gestes de prévention sans attendre et surveillez les signaux d'alerte (fatigue, maux de tête, vertiges).",
  },
  {
    seuil: Infinity,
    cle: 'eleve',
    titre: 'Vulnérabilité élevée',
    couleur: 'fr-callout--brown-opera',
    icone: 'fr-icon-alarm-warning-line',
    message:
      "Vous cumulez des facteurs de risque importants. En cas de forte chaleur, soyez particulièrement prudent·e, faites-vous accompagner et n'hésitez pas à demander de l'aide. Au moindre signe inquiétant, appelez le 15.",
  },
]

// Recommandations contextuelles déclenchées selon les réponses.
const REGLES_RECO = [
  {
    test: (r) => r.logement >= 2,
    texte:
      'Votre logement chauffe : fermez volets et fenêtres en journée, aérez la nuit, et identifiez une pièce ou un lieu public frais (bibliothèque, centre commercial) où vous réfugier l\'après-midi.',
  },
  {
    test: (r) => r.age >= 2 || r.sante >= 2,
    texte:
      'Buvez régulièrement même sans soif et mouillez-vous la peau plusieurs fois par jour. Si vous prenez un traitement, demandez à votre médecin ou pharmacien s\'il doit être adapté en cas de forte chaleur.',
  },
  {
    test: (r) => r.isolement >= 2,
    texte:
      'Ne restez pas isolé·e : convenez d\'un appel ou d\'une visite quotidienne avec un proche ou un voisin, et inscrivez-vous au registre canicule de votre mairie (CCAS).',
  },
  {
    test: (r) => r.activite >= 2,
    texte:
      'Limitez les efforts et l\'exposition au soleil entre 11h et 17h. En extérieur ou au travail, faites des pauses à l\'ombre, hydratez-vous toutes les 15-20 minutes et connaissez vos droits (obligations de l\'employeur en cas de forte chaleur).',
  },
]

function calculerScore(reponses) {
  return CHAMPS.reduce((total, champ) => total + (reponses[champ] || 0), 0)
}

function niveauPour(score) {
  return NIVEAUX.find((n) => score <= n.seuil)
}

function recommandations(reponses) {
  const recos = REGLES_RECO.filter((regle) => regle.test(reponses)).map((r) => r.texte)
  // Toujours au moins un conseil universel.
  if (recos.length === 0) {
    recos.push(
      'Gardez les réflexes de base : hydratation régulière, logement frais, pas d\'effort aux heures les plus chaudes, et attention aux proches vulnérables.'
    )
  }
  return recos
}

function escapeHtml(str) {
  const div = document.createElement('div')
  div.textContent = str
  return div.innerHTML
}

function afficherResultat(reponses) {
  const score = calculerScore(reponses)
  const niveau = niveauPour(score)
  const recos = recommandations(reponses)

  const conteneur = document.getElementById('diagnostic-resultat')
  conteneur.className = `fr-mt-4w fr-callout ${niveau.icone} ${niveau.couleur}`
  conteneur.innerHTML = `
    <h3 class="fr-callout__title">${escapeHtml(niveau.titre)}</h3>
    <p class="fr-callout__text">${escapeHtml(niveau.message)}</p>
    <h4 class="fr-h6 fr-mt-2w">Vos recommandations prioritaires</h4>
    <ul>
      ${recos.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}
    </ul>
    <p class="fr-text--sm fr-mt-2w"><em>Cet auto-diagnostic est un outil de sensibilisation et ne remplace pas un avis médical.</em></p>
  `
  conteneur.hidden = false
  conteneur.focus()
}

function initDiagnostic() {
  const form = document.getElementById('diagnostic-form')
  if (!form) return
  const erreur = document.getElementById('diagnostic-error')

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    const data = new FormData(form)
    const manquantes = CHAMPS.filter((champ) => data.get(champ) === null)

    if (manquantes.length > 0) {
      erreur.innerHTML =
        '<p class="fr-message fr-message--error">Merci de répondre à toutes les questions pour obtenir votre résultat.</p>'
      return
    }
    erreur.innerHTML = ''

    const reponses = {}
    CHAMPS.forEach((champ) => {
      reponses[champ] = Number(data.get(champ))
    })
    afficherResultat(reponses)
  })

  form.addEventListener('reset', () => {
    erreur.innerHTML = ''
    const conteneur = document.getElementById('diagnostic-resultat')
    conteneur.hidden = true
    conteneur.innerHTML = ''
  })
}

// --- Capture e-mail (alerte locale) — envoi simulé pour la démo ----------
function initAlerte() {
  const form = document.getElementById('alerte-form')
  if (!form) return
  const messages = document.getElementById('alerte-email-messages')

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    const email = document.getElementById('alerte-email').value.trim()
    if (!email) return

    // Démo : pas d'envoi réel. On confirme côté client.
    form.innerHTML =
      '<div class="fr-alert fr-alert--success"><p>Votre demande d\'alerte a bien été enregistrée. Vous serez prévenu·e en cas de vigilance chaleur près de chez vous.</p></div>'
    if (messages) messages.innerHTML = ''
  })
}

initDiagnostic()
initAlerte()
