/* ============================================================
   TOUT CE QUI CHANGE D'UNE CÉRÉMONIE À L'AUTRE EST ICI.
   Modifiez le texte entre guillemets, enregistrez, rechargez la page.
   ============================================================ */
window.INVITATION = {
  // true = affiche « Exemple de démonstration » et des invités fictifs.
  // Mettez false pour un vrai client.
  demo: true,

  // Année-mois-jourTheure (heure de Ouagadougou)
  debut: "2027-03-20T08:00:00Z",
  fin: "2027-03-20T14:00:00Z",
  reponseAvant: "avant le 12 mars",

  nom: "Teel-Taaba",
  type: "L'inauguration du marché",
  // Utilisé dans les phrases : « ... à l'inauguration du marché Teel-Taaba »
  evenement: "l'inauguration du marché Teel-Taaba",
  ville: "Ouagadougou",
  ouverture: "c'est vous qui ouvrez le marché.",

  titreMot: "Un toit pour vendre, enfin",
  mot: "Pendant des années, vous avez vendu sous le soleil, et dans la boue dès la première pluie. Le nouveau marché est couvert, éclairé, et l'eau y arrive. Il s'appelle Teel-Taaba, « soutenons-nous » en mooré. Venez l'ouvrir avec nous.",
  organisateur: "La commune et la coopérative des commerçants",

  photos: { accueil: "images/tomates.webp", temoin: "images/panier.webp" },
  descriptions: {
    accueil: "Une vendeuse derrière une bassine de tomates, à son étal",
    temoin: "Une artisane souriante, un panier tressé posé sur la tête"
  },

  // Les parties du marché. Chaque rideau se lève quand on arrive dessus.
  allees: [
    { nom: "Légumes et fruits", nombre: "120 étals", detail: "Sous la grande halle, avec des tables carrelées qui se lavent au jet." },
    { nom: "Pagnes et tissus", nombre: "80 boutiques", detail: "Les tailleurs sont juste à côté, au bout de l'allée." },
    { nom: "Céréales", nombre: "45 magasins", detail: "Des sols surélevés pour garder les sacs au sec." },
    { nom: "Cuisine", nombre: "30 cuisines", detail: "De l'eau, des tables, et des foyers qui fument moins." },
    { nom: "Garderie", nombre: "40 enfants", detail: "Ouverte de 6 h à 18 h, à deux pas des étals." },
    { nom: "Artisans", nombre: "25 ateliers", detail: "Vannerie, cuir et bronze, faits devant vous." }
  ],

  // Quelques mots d'une personne concernée. Mettez temoin: null pour retirer.
  temoin: {
    titre: "« J'aurai ma clé, comme tout le monde »",
    texte: "J'ai tressé mes paniers au bord du goudron pendant onze ans. Le soir, je remportais tout sur la tête. Maintenant j'ai un numéro, une porte et une ampoule.",
    nom: "Rasmata, vannière, atelier 12"
  },

  tenue: "Tenue de ville ou tenue traditionnelle. Le Faso Danfani est à l'honneur.",

  // recherche : ce que Google Maps doit chercher. Vide = pas de bouton Itinéraire.
  // contact : la personne qui guide les invités. Demandez-lui son accord, son
  //   numéro sera visible par tous. Effacez la ligne s'il n'y a personne.
  programme: [
    { heure: "8 h", titre: "L'accueil", lieu: "Entrée nord du marché", detail: "Présentez votre laissez-passer. Les officiels sont placés par le protocole.",
      recherche: "Karpala, Ouagadougou",
      contact: { nom: "Ibrahim", accueil: "vous accueille à l'entrée", numero: "+226 00 00 00 51" } },
    { heure: "9 h", titre: "Les prises de parole", lieu: "Place centrale", detail: "La déléguée des commerçantes parle en premier, puis les autorités de la commune." },
    { heure: "10 h", titre: "Le ruban", lieu: "Grande halle", detail: "Le ruban est coupé, puis la visite commence, allée par allée." },
    { heure: "12 h", titre: "Le repas", lieu: "Allée des restauratrices", detail: "Tô, riz gras, brochettes et bissap, préparés par celles qui y travailleront.",
      contact: { nom: "Aïcha", accueil: "s'occupe des tables", numero: "+226 00 00 00 52" } }
  ],

  lieu: {
    nom: "Le marché Teel-Taaba",
    adresse: "Quartier Karpala, Ouagadougou",
    repere: "Parking gardé derrière l'école. L'entrée des officiels est au nord, celle du public au sud.",
    recherche: "Karpala, Ouagadougou"
  },

  // À qui s'adresser. Trois contacts au plus, avec leur accord.
  contacts: [
    { service: "Protocole et officiels", nom: "Mme Sawadogo", numero: "+226 00 00 00 53" },
    { service: "Presse", nom: "M. Bationo", numero: "+226 00 00 00 54" },
    { service: "Demander un étal", nom: "La coopérative", numero: "+226 00 00 00 55" }
  ],

  // Le laissez-passer. prefixe : deux ou trois lettres. qualites : 6 au plus.
  prefixe: "TT",
  qualites: ["Habitant du quartier", "Commerçant", "Officiel", "Partenaire", "Presse"],

  // Numéro WhatsApp qui reçoit les réponses, sans + ni espace : "22670123456".
  // Vide = WhatsApp demande à qui envoyer (pratique pour la démonstration).
  whatsapp: "",

  // Votre signature en bas de page (nom ou agence). Vide = ligne masquée.
  signature: { texte: "", whatsapp: "" },

  // LISTE EN LIGNE (voir liste-en-ligne/GUIDE.txt). Vides = démonstration.
  listeEnLigne: "",
  tableau: "",

  // Code de la liste de démonstration : ce n'est pas une vraie protection.
  codeListe: "1234"
};
