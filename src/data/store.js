const CLE = "domi_annonces";

function lireLocales() {
  try {
    return JSON.parse(localStorage.getItem(CLE)) || [];
  } catch {
    return [];
  }
}

// uniquement les annonces publiées, les plus récentes d'abord
export function lireAnnonces() {
  return lireLocales();
}

// peut lever une erreur si le navigateur est plein
export function ajouterAnnonce(donnees) {
  const nouvelle = { ...donnees, id: Date.now(), verifie: false };
  localStorage.setItem(CLE, JSON.stringify([nouvelle, ...lireLocales()]));
  return nouvelle;
}

export function supprimerAnnonce(id) {
  const restantes = lireLocales().filter((a) => a.id !== id);
  localStorage.setItem(CLE, JSON.stringify(restantes));
}
