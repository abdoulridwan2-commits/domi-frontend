import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { VILLE } from "../data/annonces";
import { useAnnonces } from "../data/useAnnonces";
import CarteAnnonce from "../components/CarteAnnonce";
import BoutonsCompte from "../components/BoutonsCompte";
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
  const { annonces, chargement, erreur } = useAnnonces();

  const [operation, setOperation] = useState("louer");
  const [quartier, setQuartier] = useState("");

  const rechercher = (e) => {
    e.preventDefault();

    const params = new URLSearchParams({ operation });

    if (quartier.trim()) {
      params.set("quartier", quartier.trim());
    }

    navigate(`/annonces?${params}`);
  };

  const nombre = (type) => annonces.filter((a) => a.type === type).length;

  return (
    <div className="accueil">
      {/* Navigation principale */}
      <header className="navigation">
        <div className="conteneur navigation-interieur">
          <Link to="/" className="logo">
            Domi<span>.</span>
          </Link>

          <nav className="navigation-liens" aria-label="Navigation principale">
            <Link to="/">Accueil</Link>
            <Link to="/annonces">Annonces</Link>
            <a href="#types">Catégories</a>
            <a href="#comment-ca-marche">Comment ça marche</a>
          </nav>

          <BoutonsCompte />
        </div>
      </header>

      {/* Section principale */}
      <section className="hero">
        <div className="conteneur hero-interieur">
          <div className="hero-contenu">
            <span className="pastille">
              <Icone nom="pin" taille={15} />
              Votre immobilier à {VILLE}
            </span>

            <h1>
              Trouvez le bon bien immobilier à <span>{VILLE}.</span>
            </h1>

            <p className="hero-description">
              Découvrez des maisons, chambres-salons, boutiques et terrains à
              louer ou à vendre. Trouvez votre prochain chez-vous en toute
              simplicité.
            </p>

            <div className="hero-actions">
              <Link to="/annonces" className="btn btn-principal">
                Explorer les annonces
                <Icone nom="fleche" taille={17} />
              </Link>

              <span className="hero-note">
                <Icone nom="verifie" taille={17} />
                Des annonces à découvrir à {VILLE}
              </span>
            </div>

            <div className="hero-statistiques">
              <div>
                <strong>{annonces.length}</strong>
                <span>Annonces disponibles</span>
              </div>
              <div>
                <strong>4</strong>
                <span>Types de biens</span>
              </div>
            </div>
          </div>

          <div className="hero-visuel">
            <img
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85"
              alt="Belle maison moderne avec jardin"
            />

            <div className="hero-image-badge">
              <span className="hero-image-icone">
                <Icone nom="verifie" taille={20} />
              </span>
              <div>
                <strong>Votre prochain chez-vous</strong>
                <span>Commencez votre recherche</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recherche immobilière */}
      <form className="recherche conteneur" onSubmit={rechercher}>
        <div className="recherche-entete">
          <strong>Que recherchez-vous ?</strong>
          <span>Quelques critères pour commencer</span>
        </div>

        <div className="recherche-champs">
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

          <div className="recherche-quartier">
            <Icone nom="pin" taille={19} />
            <input
              type="text"
              aria-label="Quartier"
              placeholder="Quartier, ex. Tomdé, Kpéwa"
              value={quartier}
              onChange={(e) => setQuartier(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-principal">
            <Icone nom="recherche" taille={18} />
            Rechercher
          </button>
        </div>
      </form>

      {/* Catégories */}
      <section className="conteneur section" id="types">
        <div className="section-tete">
          <div>
            <h2>Explorez par catégorie</h2>
            <p>Découvrez les différents types de biens disponibles.</p>
          </div>
        </div>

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

      {/* Annonces à la une */}
      <section className="conteneur section" id="annonces">
        <div className="section-tete">
          <div>
            <h2>Les annonces à la une</h2>
            <p>Découvrez les biens immobiliers disponibles.</p>
          </div>

          <Link to="/annonces" className="voir-tout">
            Voir toutes les annonces
            <Icone nom="fleche" taille={16} />
          </Link>
        </div>

        {chargement ? (
          <div className="vide-accueil">
            <p>Chargement des annonces…</p>
          </div>
        ) : erreur ? (
          <div className="vide-accueil">
            <h3>Oups</h3>
            <p>{erreur}</p>
          </div>
        ) : annonces.length > 0 ? (
          <div className="grille">
            {annonces.slice(0, 8).map((a) => (
              <CarteAnnonce key={a.id} annonce={a} />
            ))}
          </div>
        ) : (
          <div className="vide-accueil">
            <h3>Aucune annonce pour le moment</h3>
            <p>Les premières annonces arrivent bientôt à {VILLE}.</p>
            <Link to="/publier" className="btn btn-principal">
              Publier une annonce
            </Link>
          </div>
        )}
      </section>

      {/* Fonctionnement */}
      <section className="conteneur section" id="comment-ca-marche">
        <div className="section-titre">
          <h2>Comment ça marche ?</h2>
          <p>Trois étapes pour trouver votre prochain chez-vous.</p>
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

      {/* Avantages */}
      <section className="conteneur section">
        <div className="section-titre">
          <h2>Pourquoi choisir Domi ?</h2>
          <p>
            Une plateforme pensée pour faciliter votre recherche immobilière.
          </p>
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

      {/* Appel à l'action */}
      <section className="conteneur section">
        <div className="cta">
          <div>
            <h2>Vous avez un bien à proposer ?</h2>
            <p>
              Publiez votre annonce sur Domi et faites découvrir votre bien aux
              personnes qui recherchent un logement ou un espace à {VILLE}.
            </p>
          </div>

          <Link to="/publier" className="btn btn-cta">
            Déposer une annonce
            <Icone nom="fleche" taille={17} />
          </Link>
        </div>
      </section>
    </div>
  );
}
