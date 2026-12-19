import { annonces as annoncesDeTest } from "./annonces";

const CLE = "domi_annonces";

function lireLocales() {
  try {
    return JSON.parse(localStorage.getItem(CLE)) || [];
  } catch {
    return [];
  }
}

// les annonces publiées d'abord, puis celles de test
export function lireAnnonces() {
  return [...lireLocales(), ...annoncesDeTest];
}

// peut lever une erreur si le navigateur est plein
export function ajouterAnnonce(donnees) {
  const nouvelle = { ...donnees, id: Date.now(), verifie: false };
  localStorage.setItem(CLE, JSON.stringify([nouvelle, ...lireLocales()]));
  return nouvelle;
}
