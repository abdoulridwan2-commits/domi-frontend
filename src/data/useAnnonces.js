import { useEffect, useState } from "react";
import { listerAnnonces } from "../api";

export function useAnnonces(filtres = {}) {
  const cle = JSON.stringify(filtres);
  const [resultat, setResultat] = useState({
    cle: null,
    annonces: [],
    erreur: "",
  });

  useEffect(() => {
    let actif = true;
    listerAnnonces(JSON.parse(cle))
      .then((donnees) => {
        if (actif) setResultat({ cle, annonces: donnees, erreur: "" });
      })
      .catch(() => {
        if (actif)
          setResultat({
            cle,
            annonces: [],
            erreur:
              "Impossible de charger les annonces. Réessaie dans un instant.",
          });
      });
    return () => {
      actif = false;
    };
  }, [cle]);

  return {
    annonces: resultat.annonces,
    chargement: resultat.cle !== cle,
    erreur: resultat.erreur,
  };
}
