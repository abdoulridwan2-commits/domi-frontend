import { Link, useSearchParams } from "react-router-dom";
import { VILLE } from "../data/annonces";
import { useAnnonces } from "../data/useAnnonces";
import CarteAnnonce from "../components/CarteAnnonce";
import BoutonsCompte from "../components/BoutonsCompte";
import "./Resultats.css";

const OPERATIONS = [
  { valeur: "", label: "Tout" },
  { valeur: "louer", label: "Louer" },
  { valeur: "vendre", label: "Acheter" },
];

const TYPES = ["Maison", "Chambre-salon", "Boutique", "Terrain"];

const PRIX_MAX = [
  { valeur: "", label: "Tous les prix" },
  { valeur: "30000", label: "Jusqu'à 30 000 F" },
  { valeur: "60000", label: "Jusqu'à 60 000 F" },
  { valeur: "100000", label: "Jusqu'à 100 000 F" },
  { valeur: "5000000", label: "Jusqu'à 5 000 000 F" },
];

// ignore les majuscules et les accents (Tomdé = tomde)
const normaliser = (texte) =>
  texte
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

export default function Resultats() {
  const [params, setParams] = useSearchParams();
  const { annonces, chargement, erreur } = useAnnonces();

  const operation = params.get("operation") || "";
  const type = params.get("type") || "";
  const quartier = params.get("quartier") || "";
  const prixMax = params.get("prixMax") || "";

  const changer = (cle, valeur) => {
    const copie = new URLSearchParams(params);
    if (valeur) copie.set(cle, valeur);
    else copie.delete(cle);
    setParams(copie, { replace: true });
  };

  const reinitialiser = () => setParams({}, { replace: true });

  const resultats = annonces.filter((a) => {
    if (operation && a.operation !== operation) return false;
    if (type && a.type !== type) return false;
    if (quartier && !normaliser(a.quartier).includes(normaliser(quartier)))
      return false;
    if (prixMax && a.prix > Number(prixMax)) return false;
    return true;
  });

  const filtresActifs = operation || type || quartier || prixMax;

  return (
    <div className="resultats">
      <header className="resultats-tete">
        <div className="conteneur">
          <div className="topbar">
            <Link to="/" className="logo">
              Domi
              <i />
            </Link>
            <BoutonsCompte
              classePublier="btn btn-orange"
              libellePublier="Publier une annonce"
              surFond
            />
          </div>
          <h1>Annonces à {VILLE}</h1>
        </div>
      </header>

      <div className="conteneur filtres">
        <div className="filtre-ligne">
          <div className="bascule">
            {OPERATIONS.map((o) => (
              <button
                key={o.label}
                type="button"
                className={operation === o.valeur ? "actif" : ""}
                onClick={() => changer("operation", o.valeur)}
              >
                {o.label}
              </button>
            ))}
          </div>

          <input
            type="text"
            aria-label="Quartier"
            placeholder="Quartier"
            value={quartier}
            onChange={(e) => changer("quartier", e.target.value)}
          />

          <select
            aria-label="Prix maximum"
            value={prixMax}
            onChange={(e) => changer("prixMax", e.target.value)}
          >
            {PRIX_MAX.map((p) => (
              <option key={p.label} value={p.valeur}>
                {p.label}
              </option>
            ))}
          </select>
        </div>

        <div className="chips">
          <button
            type="button"
            className={!type ? "chip actif" : "chip"}
            onClick={() => changer("type", "")}
          >
            Tous les biens
          </button>
          {TYPES.map((t) => (
            <button
              key={t}
              type="button"
              className={type === t ? "chip actif" : "chip"}
              onClick={() => changer("type", t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <section className="conteneur liste">
        {chargement ? (
          <div className="vide">
            <p>Chargement des annonces…</p>
          </div>
        ) : erreur ? (
          <div className="vide">
            <h2>Oups</h2>
            <p>{erreur}</p>
          </div>
        ) : (
          <>
            <div className="liste-tete">
              <p>
                {resultats.length} annonce{resultats.length > 1 ? "s" : ""}
              </p>
              {filtresActifs && (
                <button type="button" className="lien" onClick={reinitialiser}>
                  Effacer les filtres
                </button>
              )}
            </div>

            {resultats.length > 0 ? (
              <div className="grille">
                {resultats.map((a) => (
                  <CarteAnnonce key={a.id} annonce={a} />
                ))}
              </div>
            ) : (
              <div className="vide">
                <h2>Aucune annonce trouvée</h2>
                <p>
                  {annonces.length === 0
                    ? "Il n'y a pas encore d'annonce publiée."
                    : "Essaie un autre quartier, un autre prix, ou efface les filtres."}
                </p>
                {annonces.length === 0 ? (
                  <Link to="/publier" className="btn btn-orange">
                    Publier une annonce
                  </Link>
                ) : (
                  <button
                    type="button"
                    className="btn btn-orange"
                    onClick={reinitialiser}
                  >
                    Voir toutes les annonces
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
