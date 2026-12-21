import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth";
import "./Auth.css";

export default function Connexion() {
  const { seConnecter } = useAuth();
  const navigate = useNavigate();
  const [telephone, setTelephone] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [erreur, setErreur] = useState("");
  const [envoi, setEnvoi] = useState(false);

  const envoyer = async (e) => {
    e.preventDefault();
    setErreur("");
    setEnvoi(true);
    try {
      await seConnecter(telephone, motDePasse);
      navigate("/publier");
    } catch (err) {
      setErreur(err.message);
    } finally {
      setEnvoi(false);
    }
  };

  return (
    <main className="auth">
      <div className="auth-carte apparition">
        <Link to="/" className="auth-retour">
          ← Retour à l'accueil
        </Link>
        <h1>Connexion</h1>
        <p className="auth-sous">
          Réservé aux propriétaires, agents et démarcheurs vérifiés.
        </p>

        <form onSubmit={envoyer}>
          <label>
            Téléphone
            <input
              type="tel"
              value={telephone}
              onChange={(e) => setTelephone(e.target.value)}
              placeholder="90 00 00 00"
              required
            />
          </label>
          <label>
            Mot de passe
            <input
              type="password"
              value={motDePasse}
              onChange={(e) => setMotDePasse(e.target.value)}
              required
            />
          </label>

          {erreur && <p className="auth-erreur">{erreur}</p>}

          <button className="auth-bouton" disabled={envoi}>
            {envoi ? "Connexion…" : "Se connecter"}
          </button>
        </form>

        <p className="auth-bas">
          Pas encore de compte ? <Link to="/inscription">Créer un compte</Link>
        </p>
      </div>
    </main>
  );
}
