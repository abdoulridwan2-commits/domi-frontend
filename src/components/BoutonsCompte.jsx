import { Link } from "react-router-dom";
import { useAuth } from "../auth";
import "./BoutonsCompte.css";

export default function BoutonsCompte({
  classePublier = "btn btn-principal",
  libellePublier = "Déposer une annonce",
  surFond = false,
}) {
  const { publieur, seDeconnecter } = useAuth();
  const classeLien = surFond ? "lien-compte sur-fond" : "lien-compte";

  return (
    <div className="compte">
      {publieur ? (
        <button type="button" className={classeLien} onClick={seDeconnecter}>
          Déconnexion
        </button>
      ) : (
        <Link to="/connexion" className={classeLien}>
          Se connecter
        </Link>
      )}
      <Link to="/publier" className={classePublier}>
        {libellePublier}
      </Link>
    </div>
  );
}
