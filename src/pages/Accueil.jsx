import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { VILLE } from "../data/annonces";
import { lireAnnonces } from "../data/store";
import CarteAnnonce from "../components/CarteAnnonce";
import Icone from "../components/Icone";
import "./Accueil.css";

const TYPES = [
  { nom: "Maison", icone: "maison" },
  { nom: "Chambre-salon", icone: "lit" },
  { nom: "Boutique", icone: "boutique" },
  { nom: "Terrain", icone: "terrain" },
];

const ETAPES = [
  {
    titre: "Cherche",
    texte:
      "Filtre par quartier, type de bien et prix pour trouver ce qui te convient.",
  },
  {
    titre: "Contacte",
    texte:
      "Écris au publieur sur WhatsApp ou appelle-le directement, sans intermédiaire.",
  },
  {
    titre: "Visite",
    texte:
      "Rencontre le propriétaire, visite le bien et conclus en toute confiance.",
  },
];

const RAISONS = [
  {
    icone: "verifie",
    titre: "Publieurs vérifiés",
    texte:
      "Chaque professionnel est contrôlé avant de pouvoir publier. Moins d'arnaques, plus de sérieux.",
  },
  {
    icone: "camera",
    titre: "Photos et vidéos réelles",
    texte:
      "Vois le bien tel qu'il est avant de te déplacer, sans mauvaise surprise.",
  },
  {
    icone: "chat",
    titre: "Contact direct",
    texte:
      "Un clic pour écrire sur WhatsApp ou appeler. Pas de formulaire interminable.",
  },
];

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

  const nombre = (type) => annonces.filter((a) => a.type === type).length;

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

          <span className="pastille">
            <Icone nom="pin" taille={14} />
            Immobilier à {VILLE}
          </span>
          <h1>Trouve ton chez-toi à {VILLE}</h1>
          <p>
            Maisons, chambres-salons, boutiques et terrains à louer ou à vendre,
            publiés par des professionnels vérifiés.
          </p>

          <ul className="points">
            <li>
              <Icone nom="verifie" taille={16} />
              Annonces vérifiées
            </li>
            <li>
              <Icone nom="camera" taille={16} />
              Photos et vidéos réelles
            </li>
            <li>
              <Icone nom="chat" taille={16} />
              Contact direct
            </li>
          </ul>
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
          <Icone nom="recherche" taille={18} />
          Rechercher
        </button>
      </form>

      <section className="conteneur section">
        <div className="categories">
          {TYPES.map((t) => (
            <Link
              key={t.nom}
              to={`/annonces?type=${encodeURIComponent(t.nom)}`}
              className="categorie"
            >
              <span className="categorie-icone">
                <Icone nom={t.icone} taille={24} />
              </span>
              <strong>{t.nom}</strong>
              <span>
                {nombre(t.nom)} annonce{nombre(t.nom) > 1 ? "s" : ""}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="conteneur section">
        <div className="section-tete">
          <h2>À la une</h2>
          <Link to="/annonces" className="voir-tout">
            Voir tout
            <Icone nom="fleche" taille={16} />
          </Link>
        </div>

        {annonces.length > 0 ? (
          <div className="grille">
            {annonces.slice(0, 8).map((a) => (
              <CarteAnnonce key={a.id} annonce={a} />
            ))}
          </div>
        ) : (
          <div className="vide-accueil">
            <h3>Aucune annonce pour le moment</h3>
            <p>Les premières annonces arrivent bientôt à {VILLE}.</p>
            <Link to="/publier" className="btn btn-orange">
              Publier une annonce
            </Link>
          </div>
        )}
      </section>

      <section className="conteneur section">
        <div className="section-titre">
          <h2>Comment ça marche</h2>
          <p>Trois étapes pour trouver ton prochain chez-toi.</p>
        </div>
        <div className="etapes">
          {ETAPES.map((e, i) => (
            <div key={e.titre} className="etape">
              <span className="etape-numero">{i + 1}</span>
              <h3>{e.titre}</h3>
              <p>{e.texte}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="conteneur section">
        <div className="section-titre">
          <h2>Pourquoi Domi</h2>
          <p>Une plateforme pensée pour la confiance.</p>
        </div>
        <div className="raisons">
          {RAISONS.map((r) => (
            <div key={r.titre} className="raison">
              <span className="raison-icone">
                <Icone nom={r.icone} taille={24} />
              </span>
              <h3>{r.titre}</h3>
              <p>{r.texte}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="conteneur section">
        <div className="cta">
          <div>
            <h2>Propriétaire, agent ou démarcheur ?</h2>
            <p>
              Crée ton compte professionnel, fais vérifier ton identité et
              publie tes biens avec photos et vidéos.
            </p>
          </div>
          <Link to="/publier" className="btn btn-orange">
            Publier une annonce
          </Link>
        </div>
      </section>
    </div>
  );
}
