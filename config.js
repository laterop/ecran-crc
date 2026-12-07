// Repo GitHub qui stocke data.json
// Renseigné en dur pour que l admin marche partout (GitHub Pages, Vercel, en local)
window.CRC_CONFIG = {
  GITHUB_OWNER: "laterop",
  GITHUB_REPO: "ecran-crc",
  BRANCH: "main"
};
(function(){
  const c = window.CRC_CONFIG, h = location.hostname;
  if(!c.GITHUB_OWNER && h.endsWith(".github.io")) c.GITHUB_OWNER = h.split(".")[0];
  if(!c.GITHUB_REPO && h.endsWith(".github.io")) c.GITHUB_REPO = location.pathname.split("/").filter(Boolean)[0] || (c.GITHUB_OWNER + ".github.io");
})();

// Valeurs par défaut si data.json est vide ou injoignable
window.CRC_DEFAULTS = {
  titre: "Infos CRC",
  sous_titre: "Aujourd'hui",
  style: "led",
  disposition: "auto",
  cadre: true,
  horloge: true,
  entete: true,
  taille: 100,
  resolution: "auto",
  res_w: 435,
  res_h: 430,
  reload: null,
  ville: "Montpellier",
  lat: 43.6108,
  lon: 3.8767,
  ouverture: "08:30",
  fermeture: "18:30",
  blocs: { meteo: true, previsions: true, fete: true, anniv: true, rebours: true, objectif: false, semaine: true,
           feries: true, vacances: true, soleil: true, citation: true, histoire: true, messages: true, images: true, gif: true, funfacts: true },
  ordre: ["meteo","previsions","fete","anniv","rebours","objectif","semaine","feries","vacances","soleil","citation","histoire","messages","images","gif"],
  images: [],
  gif_source: "liste",
  gif_titre: "GIF du jour",
  giphy_cle: "",
  gif_themes: ["weekend","monday","coffee","wednesday","almost friday","friday","weekend"],
  gifs: [],
  lignes: 5,
  anniversaires: [],
  anniv_avance: 3,
  rebours: [
    { titre: "Noël", date: "2026-12-25", afficher: 60, couleur: "rouge" }
  ],
  objectif: { titre: "Objectif QS", valeur: 0, cible: 90, unite: " %" },
  citations_perso: [],
  messages: [
    { badge: "Info", texte: "Bienvenue sur l'écran du CRC", couleur: "ambre", actif: true },
    { badge: "Info", texte: "Pensez à faire une pause toutes les heures", couleur: "vert", actif: true }
  ],
  funfacts_perso: [],
  vitesse: 60,
  rotation: 10
};
