// Liste des postes de la salle : modifie ou ajoute des exercices ici.
const EX = [
 {id:"squat",n:1,name:"Squat",zone:"Jambes",muscles:["Quadriceps","Fessiers","Gainage"],dur:"1:45",lvl:"Débutant",sets:[3,12,"60 s"],
  steps:["Pieds largeur d'épaules, pointes légèrement ouvertes.","Descendre les fesses en arrière, dos droit, regard devant.","Genoux dans l'axe des pieds jusqu'à la parallèle.","Remonter en poussant dans les talons, expirer."],
  err:["Genoux qui rentrent vers l'intérieur","Talons qui décollent","Dos arrondi en bas du mouvement"]},
 {id:"pompes",n:2,name:"Pompes",zone:"Haut du corps",muscles:["Pectoraux","Triceps","Épaules"],dur:"1:30",lvl:"Débutant",sets:[3,10,"60 s"],
  steps:["Mains un peu plus larges que les épaules.","Corps gainé en planche, de la tête aux talons.","Descendre la poitrine près du sol, coudes à 45°.","Pousser pour remonter sans creuser le dos."],
  err:["Bassin qui s'affaisse","Coudes écartés à 90°","Amplitude trop courte"]},
 {id:"rameur",n:3,name:"Rameur",zone:"Cardio",muscles:["Dos","Jambes","Bras"],dur:"2:10",lvl:"Tous niveaux",sets:[1,"10 min","aucun"],
  steps:["Sangler les pieds, saisir la poignée.","Pousser d'abord avec les jambes.","Basculer le buste puis tirer vers le bas des côtes.","Revenir dans l'ordre inverse : bras, buste, jambes."],
  err:["Tirer avec les bras en premier","Dos rond","Cadence trop rapide sans puissance"]},
 {id:"developpe",n:4,name:"Développé couché",zone:"Haut du corps",muscles:["Pectoraux","Triceps"],dur:"2:00",lvl:"Intermédiaire",sets:[4,8,"90 s"],
  steps:["Allongé, yeux sous la barre, pieds au sol.","Omoplates serrées, prise un peu plus large que les épaules.","Descendre la barre au milieu de la poitrine.","Pousser en expirant, sans verrouiller brutalement."],
  err:["Fesses qui décollent du banc","Rebond sur la poitrine","Pas de pareur sur charge lourde"]},
 {id:"fentes",n:5,name:"Fentes",zone:"Jambes",muscles:["Quadriceps","Fessiers","Ischios"],dur:"1:35",lvl:"Débutant",sets:[3,"10 / jambe","45 s"],
  steps:["Debout, faire un grand pas en avant.","Descendre jusqu'à ce que les deux genoux forment 90°.","Genou arrière proche du sol sans le toucher.","Repousser sur la jambe avant pour revenir."],
  err:["Genou avant qui dépasse trop la pointe","Buste penché en avant","Pas trop court"]},
 {id:"gainage",n:6,name:"Gainage",zone:"Abdos",muscles:["Abdominaux","Lombaires"],dur:"1:15",lvl:"Tous niveaux",sets:[3,"30 s","30 s"],
  steps:["Appui sur les avant-bras, coudes sous les épaules.","Corps aligné, fessiers et abdos contractés.","Respirer calmement sans bloquer.","Tenir la position le temps indiqué."],
  err:["Fesses trop hautes","Dos creusé","Respiration bloquée"]},
 {id:"step",n:7,name:"Montées sur step",zone:"Jambes",muscles:["Quadriceps","Fessiers","Mollets"],dur:"1:30",lvl:"Débutant",sets:[3,"12 / jambe","45 s"],
  steps:["Face au step, poser un pied entier sur la marche.","Pousser sur la jambe d'appui pour monter, buste droit.","Ramener l'autre pied sur le step.","Redescendre en contrôlant, d'abord la jambe arrière."],
  err:["Pied à moitié sur le step","Pousser avec la jambe restée au sol","Descente qui tombe sans contrôle"]},
 {id:"souleve",n:8,name:"Soulevé de terre",zone:"Poids libre",muscles:["Ischios","Fessiers","Lombaires"],dur:"2:00",lvl:"Intermédiaire",sets:[4,8,"90 s"],
  steps:["Pieds largeur de hanches, barre au-dessus du milieu des pieds.","Saisir la barre, dos plat, épaules au-dessus de la barre.","Pousser dans le sol et tendre hanches et genoux ensemble.","Redescendre la barre le long des jambes, dos toujours plat."],
  err:["Dos rond","Barre qui s'éloigne des jambes","Charge trop lourde dès le début"]},
 {id:"corde",n:9,name:"Corde à sauter",zone:"Cardio",muscles:["Mollets","Épaules","Cardio"],dur:"1:20",lvl:"Tous niveaux",sets:[5,"1 min","30 s"],
  steps:["Régler la corde : poignées à hauteur des aisselles, pied dessus.","Coudes près du corps, faire tourner avec les poignets.","Petits sauts sur l'avant des pieds.","Garder un rythme régulier et respirer."],
  err:["Sauter trop haut","Tourner avec les bras entiers","Atterrir sur les talons"]},
 {id:"curl",n:10,name:"Curl haltères",zone:"Haut du corps",muscles:["Biceps","Avant-bras"],dur:"1:20",lvl:"Débutant",sets:[3,12,"60 s"],
  steps:["Debout, un haltère dans chaque main, paumes vers l'avant.","Coudes collés au corps.","Monter les haltères en pliant les coudes, expirer.","Redescendre lentement jusqu'en bas."],
  err:["Balancer le buste","Coudes qui avancent","Descente trop rapide"]},
 {id:"elastique",n:11,name:"Tirage élastique",zone:"Haut du corps",muscles:["Dos","Épaules","Biceps"],dur:"1:25",lvl:"Débutant",sets:[3,15,"45 s"],
  steps:["Accrocher l'élastique à hauteur de poitrine.","Reculer jusqu'à ce qu'il soit tendu, bras tendus.","Tirer les poignées vers le ventre en serrant les omoplates.","Revenir lentement sans lâcher la tension."],
  err:["Élastique abîmé ou mal accroché","Épaules qui montent","Retour trop rapide"]},
 {id:"ondulatoire",n:12,name:"Corde ondulatoire",zone:"Cardio",muscles:["Épaules","Bras","Gainage"],dur:"1:30",lvl:"Tous niveaux",sets:[4,"30 s","45 s"],
  steps:["Une extrémité de corde dans chaque main, genoux fléchis.","Dos droit, abdos serrés.","Faire des vagues en alternant les bras rapidement.","Garder les vagues jusqu'au point d'ancrage."],
  err:["Dos rond","Jambes tendues","Mouvement venant seulement des mains"]}
];

const zones = ["Tous", ...new Set(EX.map(e => e.zone))];
let filter = "Tous";
const app = document.getElementById("app");

function home() {
  const list = EX.filter(e => filter === "Tous" || e.zone === filter);
  app.innerHTML = `
  <div class="banner"><img src="media/banniere.png" alt="IUT GEII Salon – Génie électrique et informatique industrielle"></div>
  <section class="band"><div class="wrap">
    <div class="sec-h"><h2>Les postes de la salle</h2>
      <div class="filters">${zones.map(z => `<button data-z="${z}" aria-pressed="${z === filter}">${z}</button>`).join("")}</div></div>
    <div class="grid">${list.map(e => `<a class="post" href="#exo-${e.id}"><div class="num">${e.n}</div><h3>${e.name}</h3><span>${e.zone}, vidéo de ${e.dur}</span></a>`).join("")}</div>
  </div></section>
  <section class="band" id="comment"><div class="wrap">
    <h2>Comment ça marche</h2>
    <p>Sur chaque machine, il y a une plaque avec un numéro et un QR code. Tu le scannes avec ton téléphone et tu tombes sur la page de l'exercice : la vidéo, les étapes et le nombre de séries à faire.</p>
  </div></section>
  <section class="band" id="reglement"><div class="wrap">
    <h2>Règlement intérieur</h2>
    <ol>
      <li>L'accès à la salle est réservé aux étudiants et personnels de l'IUT autorisés, aux horaires affichés.</li>
      <li>Tenue de sport et chaussures propres réservées à la salle obligatoires.</li>
      <li>Une serviette est obligatoire sur les bancs et les appareils.</li>
      <li>Nettoyer le matériel après chaque utilisation.</li>
      <li>Ranger les haltères, poids, élastiques, cordes et steps à leur place après usage.</li>
      <li>Ne pas laisser tomber les poids au sol.</li>
      <li>Un pareur est obligatoire pour le développé couché avec charge lourde.</li>
      <li>Ne jamais s'entraîner seul dans la salle.</li>
      <li>Signaler tout matériel abîmé ou toute blessure au responsable.</li>
      <li>Respecter les autres : partager les appareils, limiter le bruit, pas de nourriture.</li>
    </ol>
  </div></section>`;
  app.querySelectorAll(".filters button").forEach(b => b.onclick = () => { filter = b.dataset.z; home(); });
}

function exo(e) {
  app.innerHTML = `<section class="band"><div class="wrap">
    <a class="back" href="#">Retour aux postes</a>
    <div class="ex-h"><div class="num">${e.n}</div><div><h1>${e.name}</h1>
      <div class="tags"><span>${e.zone}</span><span>${e.lvl}</span>${e.muscles.map(m => `<span>${m}</span>`).join("")}</div></div></div>
    <div class="player" id="pl">
      <svg class="scene" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice">
        <rect width="640" height="360" fill="#222"/><rect y="270" width="640" height="90" fill="#2e2e2e"/>
        <rect x="40" y="40" width="10" height="230" fill="#333"/><rect x="590" y="40" width="10" height="230" fill="#333"/>
        <g class="fig-a" stroke="#f2f2f2" stroke-width="12" stroke-linecap="round" fill="none">
          <circle cx="320" cy="108" r="20" fill="#f2f2f2" stroke="none"/>
          <path d="M320 132 L320 200 M320 150 L280 175 M320 150 L360 175 M320 200 L295 270 M320 200 L345 270"/>
        </g>
        <text x="24" y="34" fill="#fff" font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="22">POSTE ${e.n} : ${e.name.toUpperCase()}</text>
      </svg>
      <button class="play" aria-label="Lire la vidéo"><svg width="28" height="28" viewBox="0 0 24 24"><path d="M7 4l14 8-14 8z" fill="#fff"/></svg></button>
      <div class="bar"><span>0:00</span><div class="track"><i></i></div><span>${e.dur}</span></div>
    </div>
    <div class="sheet">
      <div class="box"><h2>Exécution</h2><ol>${e.steps.map(s => `<li>${s}</li>`).join("")}</ol></div>
      <div style="display:grid;gap:24px">
        <div class="box"><h2>Programme conseillé</h2><div class="prog">
          <div><b>${e.sets[0]}</b><small>séries</small></div><div><b>${e.sets[1]}</b><small>répétitions</small></div><div><b>${e.sets[2]}</b><small>repos</small></div></div></div>
        <div class="box"><h2>Erreurs à éviter</h2><ul class="warn">${e.err.map(s => `<li>${s}</li>`).join("")}</ul></div>
      </div>
    </div>
  </div></section>`;
  const pl = document.getElementById("pl");
  pl.querySelector(".play").onclick = () => pl.classList.add("playing");
}

function route() {
  const h = location.hash.slice(1);
  const e = EX.find(x => "exo-" + x.id === h);
  if (e) { exo(e); scrollTo(0, 0); } else home();
  if (h === "comment" || h === "reglement") document.getElementById(h)?.scrollIntoView();
}

addEventListener("hashchange", route);
route();
