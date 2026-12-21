import { useEffect, useState } from "react";
import {
  connexion,
  moi,
  lireToken,
  enregistrerToken,
  effacerToken,
} from "./api";
import { Contexte } from "./auth";

export function AuthProvider({ children }) {
  const [publieur, setPublieur] = useState(null);
  const [chargement, setChargement] = useState(!!lireToken());

  useEffect(() => {
    if (!lireToken()) return;
    moi()
      .then(setPublieur)
      .catch(() => effacerToken())
      .finally(() => setChargement(false));
  }, []);

  const seConnecter = async (telephone, motDePasse) => {
    const r = await connexion(telephone, motDePasse);
    enregistrerToken(r.token);
    setPublieur(r.publieur);
  };

  const seDeconnecter = () => {
    effacerToken();
    setPublieur(null);
  };

  return (
    <Contexte.Provider
      value={{ publieur, chargement, seConnecter, seDeconnecter }}
    >
      {children}
    </Contexte.Provider>
  );
}
