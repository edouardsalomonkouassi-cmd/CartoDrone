// =========================================================
// CartoDrone — donnees.js
// Les données de l'outil de recommandation, séparées de la logique (script.js).
// Chargé uniquement par pages/recommandation.html, AVANT script.js.
//
// Unités : toutes les quantités d'éléments sont en kilogrammes par hectare (kg/ha) :
//   azote exprimé en N, phosphore en P2O5, potassium en K2O.
// Les deux objets utilisent les MÊMES noms de champs et les MÊMES unités :
// votre script peut ainsi comparer, champ par champ, ce que le sol contient
// et ce dont la culture a besoin.
// =========================================================

// ===== VOTRE SOL : résultats de VOS analyses =====
// TODO : remplacez chaque null par vos résultats (fosse, laboratoire, drone).
// Le laboratoire donne souvent des mg/kg ou des % : la conversion en kg/ha
// fait partie du travail (MATH6). Piste : masse de terre d'un hectare (en t)
// = 10 000 m² × profondeur (m) × densité apparente (t/m³).
// Détaillez votre calcul dans docs/rapport-fosse.md.
const analyseSol = {
  parcelle: null,          // texte : nom ou lieu de la parcelle
  surfaceHa: null,         // nombre : surface mesurée par drone / GPS, en hectares (ha)
  profondeurCm: null,      // nombre : épaisseur de sol analysée, en centimètres (cm)
  densiteApparente: null,  // nombre : densité apparente du sol, en t/m³
  ph: null,                // nombre : pH eau
  azote: null,             // nombre : azote disponible, en kg N/ha
  phosphore: null,         // nombre : phosphore assimilable, en kg P2O5/ha
  potassium: null,         // nombre : potassium échangeable, en kg K2O/ha
  matiereOrganique: null,  // nombre : matière organique, en % (environ carbone organique × 1,72)
  texture: null            // texte : une des textures de la liste ci-dessous
};

// Textures possibles : écrivez-les TOUJOURS avec ces mots exacts, dans
// analyseSol comme dans besoinsCultures, sinon la comparaison échouera.
// "sableuse", "sablo-limoneuse", "limoneuse", "limono-argileuse", "argileuse"

// ===== BESOINS DES CULTURES : un objet par culture =====
// ⚠ Les valeurs du maïs sont INDICATIVES (un ordre de grandeur, pas une référence).
// Vérifiez-les avec votre formateur d'agronomie, indiquez votre source,
// puis passez aVerifier à false. La validité des informations est évaluée.
const besoinsCultures = [
  {
    id: "1",                      // texte : identifiant unique, minuscules, sans accent ni espace
    nom: "Maïs",                     // texte : nom affiché
    nomScientifique: "Zea mays",     // texte
    rendementVise: 4,                // nombre : rendement visé, en tonnes de grain par hectare (t/ha)
    phMin: 5.5,                      // nombre : pH minimal toléré
    phMax: 7.5,                      // nombre : pH maximal toléré
    azote: 100,                      // nombre : besoin en azote, en kg N/ha
    phosphore: 40,                   // nombre : besoin en phosphore, en kg P2O5/ha
    potassium: 70,                   // nombre : besoin en potassium, en kg K2O/ha
    matiereOrganiqueMin: 2,          // nombre : matière organique minimale, en %
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"], // textures favorables
    aVerifier: true,                 // booléen : passez à false une fois les valeurs vérifiées
    source: "À compléter (fiche technique, cours AG4…)" // texte : d'où viennent ces valeurs
  },
  {
    id: "2",                      // texte : identifiant unique, minuscules, sans accent ni espace
    nom: "Tomate",                     // texte : nom affiché
    nomScientifique: "Solanum lycopersicum",     // texte
    rendementVise: 25,                // nombre : rendement visé, en tonnes de grain par hectare (t/ha)
    phMin: 5.5,                      // nombre : pH minimal toléré
    phMax: 7.0,                      // nombre : pH maximal toléré
    azote: 120,                      // nombre : besoin en azote, en kg N/ha
    phosphore: 90,                   // nombre : besoin en phosphore, en kg P2O5/ha
    potassium: 180,                   // nombre : besoin en potassium, en kg K2O/ha
    matiereOrganiqueMin: 2.5,          // nombre : matière organique minimale, en %
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"], // textures favorables
    aVerifier: false,                 // booléen : passez à false une fois les valeurs vérifiées
    source: "Fiche technioqeu CNRA : Bien cultuver la tomate en Côte d'Ivoire (fondio et al)"  },
   {
    id: "3",                      // texte : identifiant unique, minuscules, sans accent ni espace
    nom: "Manioc",                     // texte : nom affiché
    nomScientifique: "Manihot esculenta",     // texte
    rendementVise: 25,                // nombre : rendement visé, en tonnes de grain par hectare (t/ha)
    phMin: 5.5,                      // nombre : pH minimal toléré
    phMax: 6.5,                      // nombre : pH maximal toléré
    azote: 80,                      // nombre : besoin en azote, en kg N/ha
    phosphore: 50,                   // nombre : besoin en phosphore, en kg P2O5/ha
    potassium: 100,                   // nombre : besoin en potassium, en kg K2O/ha
    matiereOrganiqueMin: 2,          // nombre : matière organique minimale, en %
    textures: ["sablo-limoneuse", "limoneuse", "limono-argileuse"], // textures favorables
    aVerifier: false,                 // booléen : passez à false une fois les valeurs vérifiées
    source: "Fiche technique CNRA : Bien cultiver le manioc en Côte d'Ivoire (N'Zué & Zohouri)" // texte : d'où viennent ces valeurs
  },
   {
    id: "4",                      // texte : identifiant unique, minuscules, sans accent ni espace
    nom: "Riz",                     // texte : nom affiché
    nomScientifique: "Oryza sativa",     // texte
    rendementVise: 5.5,                // nombre : rendement visé, en tonnes de grain par hectare (t/ha)
    phMin: 5.5,                      // nombre : pH minimal toléré
    phMax: 7.0,                      // nombre : pH maximal toléré
    azote: 100,                      // nombre : besoin en azote, en kg N/ha
    phosphore: 30,                   // nombre : besoin en phosphore, en kg P2O5/ha
    potassium: 30,                   // nombre : besoin en potassium, en kg K2O/ha
    matiereOrganiqueMin: 2.0,          // nombre : matière organique minimale, en %
    textures: ["argileuse", "argilo-limoneuse", "limono-argileuse"], // textures favorables
    aVerifier: false,                 // booléen : passez à false une fois les valeurs vérifiées
    source: "CNRA / ANADER - Réferentiel riziculrure irrigué (Périmetre de Yamoussoukro)" // texte : d'où viennent ces valeurs
  },
   {
    id: "5",                      // texte : identifiant unique, minuscules, sans accent ni espace
    nom: "Igname",                     // texte : nom affiché
    nomScientifique: "Dioscorea spp",     // texte
    rendementVise: 15,                // nombre : rendement visé, en tonnes de grain par hectare (t/ha)
    phMin: 5.5,                      // nombre : pH minimal toléré
    phMax: 6.5,                      // nombre : pH maximal toléré
    azote: 80,                      // nombre : besoin en azote, en kg N/ha
    phosphore: 30,                   // nombre : besoin en phosphore, en kg P2O5/ha
    potassium: 90,                   // nombre : besoin en potassium, en kg K2O/ha
    matiereOrganiqueMin: 2.0,          // nombre : matière organique minimale, en %
    textures: ["sablo-limoneuse", "limoneuse", "sablo-limoneuse"], // textures favorables
    aVerifier: false,                 // booléen : passez à false une fois les valeurs vérifiées
    source: "À compléter (fiche technique, cours AG4…)" // texte : d'où viennent ces valeurs
  }

  // TODO : ajoutez vos cultures ici, avec exactement les mêmes champs et les mêmes unités.
  // N'oubliez pas la virgule entre deux objets du tableau.
];
