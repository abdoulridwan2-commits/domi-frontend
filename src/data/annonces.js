export const VILLE = "Kara";

export const formatPrix = (annonce) =>
  `${annonce.prix.toLocaleString("fr-FR")} F${annonce.operation === "louer" ? " / mois" : ""}`;
