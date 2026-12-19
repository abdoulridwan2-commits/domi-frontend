import { Link } from "react-router-dom";
import { formatPrix } from "../data/annonces";
import "./CarteAnnonce.css";

export default function CarteAnnonce({ annonce }) {
  const photo = annonce.photos[0];

  return (
    <Link to={`/annonces/${annonce.id}`} className="carte">
      <div className="carte-photo">
        {photo ? (
          <img src={photo} alt={annonce.titre} />
        ) : (
          <div className="carte-vide">Pas de photo</div>
        )}
        {annonce.verifie && <span className="badge-verifie">Vérifié</span>}
        <span className="carte-prix">{formatPrix(annonce)}</span>
      </div>
      <div className="carte-infos">
        <h3>{annonce.titre}</h3>
        <p>
          {annonce.quartier}, {annonce.ville}
        </p>
      </div>
    </Link>
  );
}
