const BASE = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const CLE_TOKEN = "domi_token";

export const lireToken = () => localStorage.getItem(CLE_TOKEN);
export const enregistrerToken = (t) => localStorage.setItem(CLE_TOKEN, t);
export const effacerToken = () => localStorage.removeItem(CLE_TOKEN);

async function requete(chemin, options = {}) {
  const headers = { ...(options.headers || {}) };
  const token = lireToken();
  if (token) headers.Authorization = `Token ${token}`;

  const reponse = await fetch(`${BASE}${chemin}`, { ...options, headers });
  let donnees = null;
  try {
    donnees = await reponse.json();
  } catch {
    /* réponse vide (ex. suppression) */
  }
  if (!reponse.ok) {
    const erreur = new Error(
      donnees?.detail || "Une erreur est survenue. Réessaie.",
    );
    erreur.champs = donnees;
    erreur.statut = reponse.status;
    throw erreur;
  }
  return donnees;
}

// Adapte une annonce de l'API au format utilisé par les composants
const adapter = (a) => ({
  ...a,
  verifie: a.publieur?.verifie ?? false,
  titreFoncier: a.titre_foncier,
});

export const inscription = (formData) =>
  requete("/api/comptes/inscription/", { method: "POST", body: formData });

export const connexion = (telephone, mot_de_passe) =>
  requete("/api/comptes/connexion/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ telephone, mot_de_passe }),
  });

export const moi = () => requete("/api/comptes/moi/");

export const listerAnnonces = async (filtres = {}) => {
  const params = new URLSearchParams(
    Object.entries(filtres).filter(([, v]) => v),
  );
  const donnees = await requete(`/api/annonces/?${params}`);
  return donnees.map(adapter);
};

export const lireAnnonce = async (id) =>
  adapter(await requete(`/api/annonces/${id}/`));

export const creerAnnonce = (formData) =>
  requete("/api/annonces/", { method: "POST", body: formData });

export const supprimerAnnonce = (id) =>
  requete(`/api/annonces/${id}/`, { method: "DELETE" });
