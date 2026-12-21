import { useEffect, useState } from "react";
import { listerAnnonces } from "../api";

export function useAnnonces(filtres = {}) {
  const [annonces, setAnnonces] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");

  const cle = JSON.stringify(filtres);

  useEffect(() => {
    let actif = true;
    setChargement(true);
    listerAnnonces(JSON.parse(cle))
      .then((donnees) => {
        if (!actif) return;
        setAnnonces(donnees);
        setErreur("");
      })
      .catch(() => {
        if (actif)
          setErreur(
            "Impossible de charger les annonces. Réessaie dans un instant.",
          );
      })
      .finally(() => {
        if (actif) setChargement(false);
      });
    return () => {
      actif = false;
    };
  }, [cle]);

  return { annonces, chargement, erreur };
}
