export const VILLE = "Kara";

export const annonces = [
  {
    id: 1,
    titre: "Maison 4 pièces avec cour",
    type: "Maison",
    operation: "louer",
    quartier: "Tomdé",
    ville: VILLE,
    prix: 60000,
    chambres: 3,
    douches: 2,
    description:
      "Maison propre et carrelée, avec cour fermée et accès facile à la route. Eau et électricité disponibles. Visite possible tous les jours.",
    photos: [],
    verifie: true,
    publieur: { nom: "Kodjo M.", role: "Démarcheur", telephone: "22890000000" },
  },
  {
    id: 2,
    titre: "Chambre-salon moderne",
    type: "Chambre-salon",
    operation: "louer",
    quartier: "Kpéwa",
    ville: VILLE,
    prix: 20000,
    chambres: 1,
    douches: 1,
    description:
      "Chambre-salon moderne avec douche interne, dans une cour calme.",
    photos: [],
    verifie: false,
    publieur: { nom: "Ama K.", role: "Propriétaire", telephone: "22890000001" },
  },
  {
    id: 3,
    titre: "Boutique sur grande route",
    type: "Boutique",
    operation: "louer",
    quartier: "Kara-Sud",
    ville: VILLE,
    prix: 40000,
    description:
      "Boutique bien placée sur la grande route, avec forte circulation.",
    photos: [],
    verifie: true,
    publieur: {
      nom: "Yao A.",
      role: "Agent immobilier",
      telephone: "22890000002",
    },
  },
  {
    id: 4,
    titre: "Terrain 600 m², titre foncier",
    type: "Terrain",
    operation: "vendre",
    quartier: "Dongoyo",
    ville: VILLE,
    prix: 3500000,
    superficie: 600,
    titreFoncier: "oui",
    description: "Terrain plat et bien situé, titre foncier disponible.",
    photos: [],
    verifie: true,
    publieur: {
      nom: "Yao A.",
      role: "Agent immobilier",
      telephone: "22890000002",
    },
  },
];

export const formatPrix = (annonce) =>
  `${annonce.prix.toLocaleString("fr-FR")} F${annonce.operation === "louer" ? " / mois" : ""}`;
