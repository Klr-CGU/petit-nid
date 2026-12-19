// =========================================================
// CONFIGURATION & DONNÉES PAR DÉFAUT (10 PIÈCES)
// =========================================================
const PIECES = [
  { id: 'cuisine', nom: 'Cuisine', icon: '🍳' },
  { id: 'chambre', nom: 'Chambre', icon: '🛏️' },
  { id: 'salon', nom: 'Salon', icon: '🛋️' },
  { id: 'entree', nom: 'Entrée', icon: '🚪' },
  { id: 'sdb', nom: 'Salle de bain', icon: '🚿' },
  { id: 'wc', nom: 'WC', icon: '🚽' },
  { id: 'bureau', nom: 'Bureau', icon: '💻' },
  { id: 'balcon', nom: 'Balcon', icon: '🌿' },
  { id: 'cave', nom: 'Cave', icon: '🍷' },
  { id: 'garage', nom: 'Garage', icon: '🚗' }
];

const RYTHMES_LABELS = {
  quotidien: '☀️ Quotidien',
  hebdo: '📅 Hebdo',
  mensuel: '🗓️ Mensuel',
  saison: '🍂 Saisonnier'
};

const THEMES = [
  { id: 'rouge',      nom: 'Rouge pastel',     main: '#e5989b', clair: '#fbeeed', fond: '#fdf8f8' },
  { id: 'orange',     nom: 'Orange abricot',   main: '#ebb088', clair: '#fcf0e8', fond: '#fef9f6' },
  { id: 'jaune',      nom: 'Jaune vanille',    main: '#e6cc7a', clair: '#fbf6e4', fond: '#fdfbf4' },
  { id: 'blanc',      nom: 'Blanc crème',      main: '#cfc9be', clair: '#f4f2ed', fond: '#fcfbf9' },
  { id: 'gris',       nom: 'Gris perle',       main: '#adb5bd', clair: '#eef0f2', fond: '#f8f9fa' },
  { id: 'bleu-clair', nom: 'Bleu ciel',        main: '#96c5e3', clair: '#e8f3fa', fond: '#f5fafd' },
  { id: 'bleu-fonce', nom: 'Bleu ardoise',     main: '#89a2cc', clair: '#e6ecf5', fond: '#f5f7fb' },
  { id: 'vert-clair', nom: 'Vert menthe',      main: '#96cfb0', clair: '#e6f5ed', fond: '#f5fbf8' },
  { id: 'vert-fonce', nom: 'Vert sauge',       main: '#82ab96', clair: '#e3efe9', fond: '#f6faf8' },
  { id: 'lilas',      nom: 'Lilas doux',       main: '#b6a6d6', clair: '#f0ecf8', fond: '#f9f7fc' },
  { id: 'marron',     nom: 'Marron glacé',     main: '#bfa393', clair: '#f3ece8', fond: '#faf7f5' }
];


const TACHES_DEFAUT = [
  { id: 't1', piece: 'cuisine', texte: 'Vider / lancer le lave-vaisselle', rythme: 'quotidien', faite: false },
  { id: 't2', piece: 'cuisine', texte: 'Nettoyer le plan de travail et l’évier', rythme: 'quotidien', faite: false },
  { id: 't3', piece: 'cuisine', texte: 'Nettoyer les plaques de cuisson et le frigo', rythme: 'hebdo', faite: false },
  { id: 't4', piece: 'chambre', texte: 'Aérer la pièce 15 minutes et faire le lit', rythme: 'quotidien', faite: false },
  { id: 't5', piece: 'chambre', texte: 'Passer l’aspirateur et dépoussiérer', rythme: 'hebdo', faite: false },
  { id: 't6', piece: 'salon', texte: 'Ranger les coussins / plaids et aérer', rythme: 'quotidien', faite: false },
  { id: 't7', piece: 'salon', texte: 'Aspirer le canapé, tapis et sol', rythme: 'hebdo', faite: false },
  { id: 't8', piece: 'entree', texte: 'Ranger les chaussures et manteaux', rythme: 'hebdo', faite: false },
  { id: 't9', piece: 'sdb', texte: 'Nettoyer le lavabo et le miroir', rythme: 'hebdo', faite: false },
  { id: 't10', piece: 'sdb', texte: 'Nettoyer la douche / baignoire', rythme: 'hebdo', faite: false },
  { id: 't11', piece: 'wc', texte: 'Désinfecter la cuvette et la chasse d’eau', rythme: 'hebdo', faite: false },
  { id: 't12', piece: 'bureau', texte: 'Trier les papiers et dépoussiérer l’écran', rythme: 'hebdo', faite: false },
  { id: 't13', piece: 'balcon', texte: 'Arroser les plantes et balayer', rythme: 'hebdo', faite: false },
  { id: 't14', piece: 'cave', texte: 'Aérer et vérifier le rangement', rythme: 'saison', faite: false },
  { id: 't15', piece: 'garage', texte: 'Balayer le sol et trier les outils', rythme: 'saison', faite: false }
];

const ENTRETIEN_DEFAUT = [
  { id: 'e1', nom: '🛏️ Changer les draps', freqJours: 14, derniereDate: new Date().toISOString().slice(0, 10) },
  { id: 'e2', nom: '🧖 Laver les serviettes de bain', freqJours: 7, derniereDate: new Date().toISOString().slice(0, 10) },
  { id: 'e3', nom: '☕ Détartrer la cafetière / bouilloire', freqJours: 30, derniereDate: new Date().toISOString().slice(0, 10) },
  { id: 'e4', nom: '🧺 Nettoyer le filtre du lave-linge', freqJours: 45, derniereDate: new Date().toISOString().slice(0, 10) }
];

const PRODUITS_DEFAUT = [
  { id: 'p1', nom: 'Vinaigre blanc ménager', achete: false },
  { id: 'p2', nom: 'Éponges / chiffons microfibres', achete: false }
];

const BADGES_DEF = [
  { id: 'b_premier', icon: '🌱', nom: 'Premier pas', desc: 'Cocher sa 1ère tâche' },
  { id: 'b_10', icon: '🧹', nom: 'Oisillon motivé', desc: '10 tâches accomplies' },
  { id: 'b_50', icon: '✨', nom: 'Fée / Elfe du logis', desc: '50 tâches accomplies' },
  { id: 'b_150', icon: '👑', nom: 'Reine / Roi du nid', desc: '150 tâches accomplies' },
  { id: 'b_piece', icon: '🏡', nom: 'Pièce impeccable', desc: 'Finir 100 % d’une pièce' },
  { id: 'b_maison', icon: '🌈', nom: 'Nid tout propre', desc: '100 % de la maison faite' },
  { id: 'b_chrono', icon: '⚡', nom: 'Coup de boost', desc: 'Finir un chrono de 15 min' },
  { id: 'b_entretien', icon: '🧺', nom: 'Soin & Entretien', desc: 'Valider 5 entretiens' }
];


// =========================================================
// ÉTAT LOCAL & SAUVEGARDE
// =========================================================
let taches = JSON.parse(localStorage.getItem('pn_taches')) || TACHES_DEFAUT;
let entretiens = JSON.parse(localStorage.getItem('pn_entretiens')) || ENTRETIEN_DEFAUT;
let produits = JSON.parse(localStorage.getItem('pn_produits')) || PRODUITS_DEFAUT;
let themeId = localStorage.getItem('pn_theme') || 'vert-fonce';
let darkMode = localStorage.getItem('pn_dark') === '1';
let accessMode = localStorage.getItem('pn_access') === '1';
let prenomApp = localStorage.getItem('pn_prenom') || '';
let stats = JSON.parse(localStorage.getItem('pn_stats')) || {
  tachesTotal: 0,
  chronosTotal: 0,
  entretiensTotal: 0,
  debloques: {} // ex: { b_premier: '2026-12-19' }
};


let pieceFiltre = 'toutes';
let rythmeFiltre = 'tous';

function sauverTout() {
  localStorage.setItem('pn_taches', JSON.stringify(taches));
  localStorage.setItem('pn_entretiens', JSON.stringify(entretiens));
  localStorage.setItem('pn_produits', JSON.stringify(produits));
  localStorage.setItem('pn_stats', JSON.stringify(stats));
  verifierBadges();
  rafraichirTout();
}


// =========================================================
// THÈMES, MODE SOMBRE & NAVIGATION
// =========================================================
function appliquerTheme(id) {
  themeId = id;
  localStorage.setItem('pn_theme', id);
  const t = THEMES.find(x => x.id === id) || THEMES[0];
  document.documentElement.style.setProperty('--theme', t.main);
  document.documentElement.style.setProperty('--theme-clair', t.clair);
  if (!darkMode) {
    document.documentElement.style.setProperty('--theme-fond', t.fond);
  }
  const meta = document.getElementById('meta-theme-color');
  if (meta) meta.setAttribute('content', darkMode ? '#121715' : t.main);

  document.getElementById('palette-themes').innerHTML = THEMES.map(th =>
    `<span class="pastille ${th.id === themeId ? 'actif' : ''}" style="background:${th.main}" onclick="appliquerTheme('${th.id}')"></span>`
  ).join('');
}

function toggleDark() {
  darkMode = !darkMode;
  localStorage.setItem('pn_dark', darkMode ? '1' : '0');
  document.body.classList.toggle('dark', darkMode);
  const btn = document.getElementById('btn-dark');
  btn.innerText = darkMode ? '☀️ Clair' : '🌙 Sombre';
  btn.classList.toggle('actif', darkMode);
  appliquerTheme(themeId);
}

function toggleAccess() {
  accessMode = !accessMode;
  localStorage.setItem('pn_access', accessMode ? '1' : '0');
  document.body.classList.toggle('access', accessMode);
  document.getElementById('btn-access').classList.toggle('actif', accessMode);
}

let enLectureVocale = false;
function toggleLectureVocale() {
  if (!('speechSynthesis' in window)) {
    alert('La lecture vocale n’est pas supportée sur ce navigateur.');
    return;
  }
  const btn = document.getElementById('btn-tts');
  if (enLectureVocale) {
    window.speechSynthesis.cancel();
    enLectureVocale = false;
    btn.innerText = '🔊 Lire';
    btn.classList.remove('actif');
    return;
  }

  const restantes = taches.filter(t => !t.faite);
  const resume = restantes.length
    ? `État de ${prenomApp ? 'Le Petit nid de ' + prenomApp : 'Le Petit nid'}. Il reste ${restantes.length} tâches à faire : ` +
      restantes.slice(0, 10).map(t => {
        const p = PIECES.find(x => x.id === t.piece);
        return `${p ? p.nom + ' : ' : ''}${t.texte}`;
      }).join('. ')
    : `Félicitations ! Toutes les tâches de la maison sont terminées.`;

  const u = new SpeechSynthesisUtterance(resume);
  u.lang = 'fr-FR';
  enLectureVocale = true;
  btn.innerText = '⏹️ Stop';
  btn.classList.add('actif');
  u.onend = u.onerror = () => {
    enLectureVocale = false;
    btn.innerText = '🔊 Lire';
    btn.classList.remove('actif');
  };
  window.speechSynthesis.speak(u);
}

function changerOnglet(tab) {
  document.querySelectorAll('.nav-tab').forEach(b => b.classList.toggle('actif', b.dataset.tab === tab));
  ['bento', 'taches', 'entretien', 'courses'].forEach(p => {
    document.getElementById('pane-' + p).style.display = p === tab ? 'block' : 'none';
  });
}

// =========================================================
// VUE BENTO, CHRONO 15 MIN & ROULETTE TÂCHE RAPIDE
// =========================================================
let chronoInterval = null;
let chronoSec = 900;

function toggleChrono() {
  const btn = document.getElementById('btn-chrono');
  const aff = document.getElementById('chrono-affichage');
  if (chronoInterval) {
    clearInterval(chronoInterval);
    chronoInterval = null;
    chronoSec = 900;
    aff.innerText = '15:00';
    btn.innerText = '▶️ 15 min';
    return;
  }
  btn.innerText = '⏹️ Stop';
  chronoInterval = setInterval(() => {
    chronoSec--;
        if (chronoSec <= 0) {
      toggleChrono();
      aff.innerText = 'Bravo ✨';
      stats.chronosTotal = (stats.chronosTotal || 0) + 1;
      sauverTout();
      return;
    }

    const m = String(Math.floor(chronoSec / 60)).padStart(2, '0');
    const s = String(chronoSec % 60).padStart(2, '0');
    aff.innerText = `${m}:${s}`;
  }, 1000);
}

function piocherTacheRapide() {
  const restantes = taches.filter(t => !t.faite);
  const el = document.getElementById('roulette-texte');
  if (!restantes.length) {
    el.innerText = '🎉 Tout est déjà fait !';
    return;
  }
  const choix = restantes[Math.floor(Math.random() * restantes.length)];
  const p = PIECES.find(x => x.id === choix.piece);
  el.innerText = `${p ? p.icon : '✨'} ${choix.texte}`;
}

function ouvrirPieceDepuisBento(pieceId) {
  pieceFiltre = pieceId;
  changerOnglet('taches');
  rafraichirTout();
}

// =========================================================
// GESTION DES TÂCHES, ENTRETIEN & PRODUITS
// =========================================================
function filtrerPiece(id) { pieceFiltre = id; rafraichirTout(); }
function filtrerRythme(r) { rythmeFiltre = r; rafraichirTout(); }

function toggleTache(id) {
  const t = taches.find(x => x.id === id);
  if (t) {
    t.faite = !t.faite;
    if (t.faite) stats.tachesTotal = (stats.tachesTotal || 0) + 1;
  }
  sauverTout();
}


function ajouterTache() {
  const inp = document.getElementById('input-nouvelle-tache');
  const txt = inp.value.trim();
  if (!txt) return;
  taches.unshift({
    id: 't' + Date.now(),
    piece: document.getElementById('select-piece-ajout').value,
    texte: txt,
    rythme: document.getElementById('select-rythme-ajout').value,
    faite: false
  });
  inp.value = '';
  sauverTout();
}

function supprimerTache(id) {
  taches = taches.filter(t => t.id !== id);
  sauverTout();
}

function ouvrirEditTache(id) {
  const t = taches.find(x => x.id === id);
  if (!t) return;

  document.getElementById('edit-tache-id').value = t.id;
  document.getElementById('edit-tache-texte').value = t.texte;

  const selPiece = document.getElementById('edit-tache-piece');
  selPiece.innerHTML = PIECES.map(p => `<option value="${p.id}">${p.icon} ${p.nom}</option>`).join('');
  selPiece.value = t.piece;

  document.getElementById('edit-tache-rythme').value = t.rythme;
  document.getElementById('modal-edit-tache').classList.add('ouvert');
}

function sauverEditTache() {
  const id = document.getElementById('edit-tache-id').value;
  const texte = document.getElementById('edit-tache-texte').value.trim();
  if (!texte) return;

  const t = taches.find(x => x.id === id);
  if (t) {
    t.texte = texte;
    t.piece = document.getElementById('edit-tache-piece').value;
    t.rythme = document.getElementById('edit-tache-rythme').value;
    sauverTout();
  }
  fermerModales();
}

function modifierFreqEntretien(id) {
  const e = entretiens.find(x => x.id === id);
  if (!e) return;
  const saisie = prompt(`Nouvelle fréquence (en jours) pour "${e.nom}" :`, e.freqJours);
  if (saisie === null) return;
  const jours = parseInt(saisie, 10);
  if (jours && jours >= 1) {
    e.freqJours = jours;
    sauverTout();
  }
}


function reinitialiserCoches() {
  document.getElementById('menu-profil').style.display = 'none';
  if (confirm('Décocher toutes les tâches pour démarrer un nouveau cycle ?')) {
    taches.forEach(t => t.faite = false);
    sauverTout();
  }
}

function marquerEntretienFait(id) {
  const e = entretiens.find(x => x.id === id);
  if (e) e.derniereDate = new Date().toISOString().slice(0, 10);
  sauverTout();
}

function ajouterEntretien() {
  const inp = document.getElementById('input-nouvel-entretien');
  const freq = parseInt(document.getElementById('input-freq-entretien').value, 10) || 14;
  const nom = inp.value.trim();
  if (!nom) return;
  entretiens.unshift({
    id: 'e' + Date.now(),
    nom: '✨ ' + nom,
    freqJours: freq,
    derniereDate: new Date().toISOString().slice(0, 10)
  });
  inp.value = '';
  sauverTout();
}

function supprimerEntretien(id) {
  entretiens = entretiens.filter(e => e.id !== id);
  sauverTout();
}

function toggleProduit(id) {
  const p = produits.find(x => x.id === id);
  if (p) p.achete = !p.achete;
  sauverTout();
}

function ajouterProduit() {
  const inp = document.getElementById('input-produit');
  const nom = inp.value.trim();
  if (!nom) return;
  produits.unshift({ id: 'p' + Date.now(), nom, achete: false });
  inp.value = '';
  sauverTout();
}

function supprimerProduit(id) {
  produits = produits.filter(p => p.id !== id);
  sauverTout();
}

// =========================================================
// RENDU GLOBAL
// =========================================================

function verifierBadges() {
  const auj = new Date().toISOString().slice(0, 10);
  if (!stats.debloques) stats.debloques = {};

  const unePiece100 = PIECES.some(p => {
    const tp = taches.filter(t => t.piece === p.id);
    return tp.length > 0 && tp.every(t => t.faite);
  });
  const maison100 = taches.length > 0 && taches.every(t => t.faite);

  const conditions = {
    b_premier: (stats.tachesTotal || 0) >= 1,
    b_10: (stats.tachesTotal || 0) >= 10,
    b_50: (stats.tachesTotal || 0) >= 50,
    b_150: (stats.tachesTotal || 0) >= 150,
    b_piece: unePiece100,
    b_maison: maison100,
    b_chrono: (stats.chronosTotal || 0) >= 1,
    b_entretien: (stats.entretiensTotal || 0) >= 5
  };

  let nouveauBadge = null;
  BADGES_DEF.forEach(b => {
    if (conditions[b.id] && !stats.debloques[b.id]) {
      stats.debloques[b.id] = auj;
      nouveauBadge = b;
    }
  });

  if (nouveauBadge) {
    localStorage.setItem('pn_stats', JSON.stringify(stats));
    afficherToastBadge(nouveauBadge);
  }
}

function afficherToastBadge(badge) {
  const toast = document.getElementById('badge-toast');
  if (!toast) return;
  toast.innerText = `🎉 Trophée débloqué : ${badge.icon} ${badge.nom} !`;
  toast.classList.add('visible');
  setTimeout(() => toast.classList.remove('visible'), 3600);
}

function ouvrirModalBadges() {
  const nbDebloques = Object.keys(stats.debloques || {}).length;
  document.getElementById('modal-badges-count').innerText = `${nbDebloques} / ${BADGES_DEF.length}`;

  document.getElementById('grille-badges').innerHTML = BADGES_DEF.map(b => {
    const dateObtention = stats.debloques ? stats.debloques[b.id] : null;
    return `<div class="badge-card ${dateObtention ? 'debloque' : 'verrouille'}">
      <div class="badge-icon">${b.icon}</div>
      <div class="badge-name">${b.nom}</div>
      <div class="badge-desc">${b.desc}</div>
      <div class="badge-date">${dateObtention ? '✓ Le ' + dateObtention.split('-').reverse().join('/') : '🔒 Verrouillé'}</div>
    </div>`;
  }).join('');

  document.getElementById('modal-badges').classList.add('ouvert');
}


function rafraichirTout() {
  const titreFormate = prenomApp ? `Le P'tit nid de ${prenomApp}` : `Le P'tit nid`;
  document.getElementById('titre-app').innerText = `🏡 ${titreFormate} ✏️`;
  document.title = titreFormate;


  // 1. Bento Héros & 10 Pièces
  const total = taches.length;
  const faites = taches.filter(t => t.faite).length;
  const pctGlobal = total ? Math.round((faites / total) * 100) : 0;
  document.getElementById('bento-pct').innerText = pctGlobal + ' %';
  document.getElementById('bento-sub').innerText = `${faites} sur ${total} tâches réalisées`;
  document.getElementById('bento-bar').style.width = pctGlobal + '%';
  const debloquesIds = Object.keys(stats.debloques || {});
  const elResume = document.getElementById('bento-badges-resume');
  const elIcons = document.getElementById('bento-badges-icons');
  if (elResume && elIcons) {
    elResume.innerText = `${debloquesIds.length} / ${BADGES_DEF.length} débloqués (${stats.tachesTotal || 0} tâches au total)`;
    const derniers = BADGES_DEF.filter(b => debloquesIds.includes(b.id)).slice(-4);
    elIcons.innerText = derniers.length ? derniers.map(b => b.icon).join(' ') : '🔒';
  }

  document.getElementById('grille-pieces').innerHTML = PIECES.map(p => {
    const tp = taches.filter(t => t.piece === p.id);
    const fp = tp.filter(t => t.faite).length;
    const pct = tp.length ? Math.round((fp / tp.length) * 100) : 0;
    const toutFait = tp.length > 0 && fp === tp.length;
    return `<div class="room-card ${toutFait ? 'done' : ''}" onclick="ouvrirPieceDepuisBento('${p.id}')">
      <div class="room-head">
        <span class="room-icon">${p.icon}</span>
        <span class="room-badge">${fp}/${tp.length}</span>
      </div>
      <div class="room-name">${p.nom}</div>
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
    </div>`;
  }).join('');

  // 2. Filtres & Liste des tâches
  document.getElementById('filtre-pieces').innerHTML =
    `<button type="button" class="chip ${pieceFiltre === 'toutes' ? 'actif' : ''}" onclick="filtrerPiece('toutes')">Toutes (${PIECES.length})</button>` +
    PIECES.map(p => `<button type="button" class="chip ${pieceFiltre === p.id ? 'actif' : ''}" onclick="filtrerPiece('${p.id}')">${p.icon} ${p.nom}</button>`).join('');

  document.querySelectorAll('#filtre-rythmes .chip').forEach(c => c.classList.toggle('actif', c.dataset.r === rythmeFiltre));

  const selAjout = document.getElementById('select-piece-ajout');
  if (!selAjout.options.length) {
    selAjout.innerHTML = PIECES.map(p => `<option value="${p.id}">${p.icon} ${p.nom}</option>`).join('');
  }
  if (pieceFiltre !== 'toutes') selAjout.value = pieceFiltre;

  const filtrees = taches.filter(t =>
    (pieceFiltre === 'toutes' || t.piece === pieceFiltre) &&
    (rythmeFiltre === 'tous' || t.rythme === rythmeFiltre)
  );

 document.getElementById('liste-taches').innerHTML = filtrees.length ? filtrees.map(t => {
    const p = PIECES.find(x => x.id === t.piece);
    return `<div class="task-item ${t.faite ? 'faite' : ''}">
      <div class="task-left" onclick="toggleTache('${t.id}')">
        <div class="task-check">${t.faite ? '✓' : ''}</div>
        <div>
          <div class="task-title" style="font-weight:600; font-size:0.9rem;">${t.texte.replace(/</g, '&lt;')}</div>
          <div class="task-meta">${p ? p.icon + ' ' + p.nom : ''} • ${RYTHMES_LABELS[t.rythme] || ''}</div>
        </div>
      </div>
      <div style="display:flex; gap:4px; align-items:center;">
        <button type="button" class="btn-del" onclick="ouvrirEditTache('${t.id}')" title="Modifier">✏️</button>
        <button type="button" class="btn-del" onclick="supprimerTache('${t.id}')" title="Supprimer">✕</button>
      </div>
    </div>`;
  }).join('') : `<div style="text-align:center; color:var(--texte-sec); padding:20px;">Aucune tâche pour ce filtre.</div>`;
  
  // 3. Suivi entretien (calcul des jours écoulés)
const auj = new Date();
  document.getElementById('liste-entretien').innerHTML = entretiens.map(e => {
    const d = new Date(e.derniereDate + 'T12:00:00');
    const jours = Math.max(0, Math.floor((auj - d) / 86400000));
    const retard = jours >= e.freqJours;
    return `<div class="care-card">
      <div>
        <div style="font-weight:700; font-size:0.92rem;">${e.nom.replace(/</g, '&lt;')}</div>
        <span class="care-days ${retard ? 'alerte' : ''}">
          ${jours === 0 ? "Fait aujourd'hui ✨" : `Il y a ${jours} j`} (conseillé : ${e.freqJours} j)
        </span>
      </div>
      <div style="display:flex; gap:6px; align-items:center;">
        <button type="button" class="btn-primary" style="padding:6px 10px; font-size:0.78rem;" onclick="marquerEntretienFait('${e.id}')">✓ Fait</button>
        <button type="button" class="btn-del" onclick="modifierFreqEntretien('${e.id}')" title="Modifier la fréquence">✏️</button>
        <button type="button" class="btn-del" onclick="supprimerEntretien('${e.id}')">✕</button>
      </div>
    </div>`;
  }).join('');

  // 4. Produits ménagers
  document.getElementById('liste-produits').innerHTML = produits.length ? produits.map(pr =>
    `<div class="task-item ${pr.achete ? 'faite' : ''}">
      <div class="task-left" onclick="toggleProduit('${pr.id}')">
        <div class="task-check">${pr.achete ? '✓' : ''}</div>
        <div class="task-title" style="font-weight:600; font-size:0.9rem;">${pr.nom.replace(/</g, '&lt;')}</div>
      </div>
      <button type="button" class="btn-del" onclick="supprimerProduit('${pr.id}')">✕</button>
    </div>`
  ).join('') : `<div style="text-align:center; color:var(--texte-sec); padding:20px;">Aucun produit à racheter.</div>`;
}

// =========================================================
// PROFIL, MODALES & EXPORT / IMPORT JSON
// =========================================================
function toggleMenuProfil() {
  const m = document.getElementById('menu-profil');
  m.style.display = m.style.display === 'block' ? 'none' : 'block';
}

function ouvrirModalTitre() {
  document.getElementById('menu-profil').style.display = 'none';
  document.getElementById('input-nom-app').value = prenomApp;
  document.getElementById('modal-titre').classList.add('ouvert');
}

function ouvrirAPropos() {
  document.getElementById('menu-profil').style.display = 'none';
  document.getElementById('modal-apropos').classList.add('ouvert');
}

function fermerModales() {
  document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('ouvert'));
}

function sauverNomApp() {
  prenomApp = document.getElementById('input-nom-app').value.trim();
  localStorage.setItem('pn_prenom', prenomApp);
  rafraichirTout();
  fermerModales();
}

function exporterJSON() {
  document.getElementById('menu-profil').style.display = 'none';
  const blob = new Blob([JSON.stringify({ taches, entretiens, produits, prenomApp, stats }, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `petit_nid_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
}

function importerJSON(e) {
  const f = e.target.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = ev => {
    try {
      const data = JSON.parse(ev.target.result);
      if (Array.isArray(data.taches)) taches = data.taches;
      if (Array.isArray(data.entretiens)) entretiens = data.entretiens;
      if (Array.isArray(data.produits)) produits = data.produits;
      if (data.prenomApp !== undefined) { prenomApp = data.prenomApp; localStorage.setItem('pn_prenom', prenomApp); }
      if (data.stats && typeof data.stats === 'object') stats = data.stats;
      sauverTout();
      alert('Sauvegarde restaurée avec succès !');
    } catch {
      alert('Fichier invalide.');
    }
  };
  r.readAsText(f);
  e.target.value = '';
}

// =========================================================
// INITIALISATION
// =========================================================
if (darkMode) { document.body.classList.add('dark'); const b = document.getElementById('btn-dark'); b.innerText = '☀️ Clair'; b.classList.add('actif'); }
if (accessMode) { document.body.classList.add('access'); document.getElementById('btn-access').classList.add('actif'); }
appliquerTheme(themeId);
rafraichirTout();

// =========================================================
// GESTION DE L'ÉCRAN DE DÉMARRAGE (SPLASH SCREEN)
// =========================================================
const splashEl = document.getElementById('splash-screen');
if (splashEl) {
  const splashTitle = splashEl.querySelector('.splash-title');
  if (splashTitle && prenomApp) {
    splashTitle.innerText = `Le P'tit nid de ${prenomApp}`;
  }
  setTimeout(() => {
    splashEl.classList.add('cache');
  }, 1300);
}


if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

