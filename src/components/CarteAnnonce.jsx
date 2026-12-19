import { Link } from "react-router-dom";
import { formatPrix } from "../data/annonces";
import Icone from "./Icone";
import "./CarteAnnonce.css";

const ICONE_TYPE = {
  Maison: "maison",
  "Chambre-salon": "lit",
  Boutique: "boutique",
  Terrain: "terrain",
};

export default function CarteAnnonce({ annonce }) {
  const photo = annonce.photos[0];

  const details = [];
  if (annonce.chambres)
    details.push({ icone: "lit", texte: `${annonce.chambres} ch.` });
  if (annonce.douches)
    details.push({
      icone: "douche",
      texte: `${annonce.douches} douche${annonce.douches > 1 ? "s" : ""}`,
    });
  if (annonce.superficie)
    details.push({ icone: "terrain", texte: `${annonce.superficie} m²` });

  return (
    <Link to={`/annonces/${annonce.id}`} className="carte apparition">
      <div className="carte-photo">
        {photo ? (
          <img src={photo} alt={annonce.titre} loading="lazy" />
        ) : (
          <div className="carte-vide">
            <Icone nom={ICONE_TYPE[annonce.type] || "maison"} taille={44} />
          </div>
        )}

        <span className="carte-operation">
          {annonce.operation === "louer" ? "À louer" : "À vendre"}
        </span>

        {annonce.verifie && (
          <span className="badge-verifie">
            <Icone nom="verifie" taille={14} />
            Vérifié
          </span>
        )}

        {annonce.video && (
          <span className="badge-video">
            <Icone nom="video" taille={14} />
            Vidéo
          </span>
        )}

        <span className="carte-prix">{formatPrix(annonce)}</span>
      </div>

      <div className="carte-infos">
        <h3>{annonce.titre}</h3>
        <p className="carte-lieu">
          <Icone nom="pin" taille={14} />
          {annonce.quartier}, {annonce.ville}
        </p>
        {details.length > 0 && (
          <ul className="carte-details">
            {details.map((d) => (
              <li key={d.texte}>
                <Icone nom={d.icone} taille={15} />
                {d.texte}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Link>
  );
}
