import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { VILLE } from "../data/annonces";
import { lireAnnonces } from "../data/store";
import CarteAnnonce from "../components/CarteAnnonce";
import "./Accueil.css";

const TYPES = ["Maison", "Chambre-salon", "Boutique", "Terrain"];

export default function Accueil() {
  const navigate = useNavigate();
  const annonces = lireAnnonces();
  const [operation, setOperation] = useState("louer");
  const [quartier, setQuartier] = useState("");

  const rechercher = (e) => {
    e.preventDefault();
    const params = new URLSearchParams({ operation });
    if (quartier.trim()) params.set("quartier", quartier.trim());
    navigate(`/annonces?${params}`);
  };

  return (
    <div className="accueil">
      <header className="hero">
        <div className="conteneur">
          <div className="topbar">
            <span className="logo">
              Domi
              <i />
            </span>
            <Link to="/publier" className="btn btn-orange">
              Publier une annonce
            </Link>
          </div>
          <h1>Trouve ton chez-toi à {VILLE}</h1>
          <p>
            Maisons, chambres-salons, boutiques et terrains à louer ou à vendre.
          </p>
        </div>
      </header>

      <form className="recherche conteneur" onSubmit={rechercher}>
        <div className="bascule">
          <button
            type="button"
            className={operation === "louer" ? "actif" : ""}
            onClick={() => setOperation("louer")}
          >
            Louer
          </button>
          <button
            type="button"
            className={operation === "vendre" ? "actif" : ""}
            onClick={() => setOperation("vendre")}
          >
            Acheter
          </button>
        </div>
        <input
          type="text"
          aria-label="Quartier"
          placeholder="Quartier, ex. Tomdé, Kpéwa"
          value={quartier}
          onChange={(e) => setQuartier(e.target.value)}
        />
        <button type="submit" className="btn btn-orange">
          Rechercher
        </button>
      </form>

      <section className="conteneur section">
        <div className="types">
          {TYPES.map((t) => (
            <Link
              key={t}
              to={`/annonces?type=${encodeURIComponent(t)}`}
              className="type"
            >
              {t}
            </Link>
          ))}
        </div>
      </section>

      <section className="conteneur section">
        <div className="section-tete">
          <h2>À la une</h2>
          <Link to="/annonces">Voir tout</Link>
        </div>

        {annonces.length > 0 ? (
          <div className="grille">
            {annonces.map((a) => (
              <CarteAnnonce key={a.id} annonce={a} />
            ))}
          </div>
        ) : (
          <div className="vide-accueil">
            <h3>Aucune annonce pour le moment</h3>
            <p>Sois le premier à publier un bien à {VILLE}.</p>
            <Link to="/publier" className="btn btn-orange">
              Publier une annonce
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
