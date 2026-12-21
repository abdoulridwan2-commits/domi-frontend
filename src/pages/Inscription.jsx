import { useState } from "react";
import { Link } from "react-router-dom";
import { inscription } from "../api";
import "./Auth.css";

const ROLES = [
  { valeur: "proprietaire", libelle: "Propriétaire" },
  { valeur: "agent", libelle: "Agent immobilier" },
  { valeur: "demarcheur", libelle: "Démarcheur" },
];

function messageErreur(err) {
  const champs = err.champs;
  if (champs && typeof champs === "object" && !champs.detail) {
    const premier = Object.values(champs)[0];
    return Array.isArray(premier) ? premier[0] : err.message;
  }
  return err.message;
}

export default function Inscription() {
  const [form, setForm] = useState({
    nom: "",
    telephone: "",
    role: "demarcheur",
    quartier: "",
    mot_de_passe: "",
  });
  const [piece, setPiece] = useState(null);
  const [erreur, setErreur] = useState("");
  const [envoi, setEnvoi] = useState(false);
  const [termine, setTermine] = useState(false);

  const maj = (champ) => (e) => setForm({ ...form, [champ]: e.target.value });

  const envoyer = async (e) => {
    e.preventDefault();
    setErreur("");
    setEnvoi(true);
    try {
      const donnees = new FormData();
      Object.entries(form).forEach(([k, v]) => donnees.append(k, v));
      if (piece) donnees.append("piece_identite", piece);
      await inscription(donnees);
      setTermine(true);
    } catch (err) {
      setErreur(messageErreur(err));
    } finally {
      setEnvoi(false);
    }
  };

  if (termine) {
    return (
      <main className="auth">
        <div className="auth-carte apparition">
          <h1>Demande envoyée ✅</h1>
          <p className="auth-sous">
            Ton compte est en attente de vérification par l'équipe Domi. Tu
            pourras publier des annonces dès qu'il sera approuvé.
          </p>
          <Link to="/connexion" className="auth-bouton auth-lien">
            Aller à la connexion
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="auth">
      <div className="auth-carte apparition">
        <Link to="/" className="auth-retour">
          ← Retour à l'accueil
        </Link>
        <h1>Devenir publieur</h1>
        <p className="auth-sous">
          Pour garder des annonces fiables, chaque compte est vérifié avant de
          pouvoir publier.
        </p>

        <form onSubmit={envoyer}>
          <label>
            Nom complet
            <input value={form.nom} onChange={maj("nom")} required />
          </label>
          <label>
            Téléphone (WhatsApp)
            <input
              type="tel"
              value={form.telephone}
              onChange={maj("telephone")}
              placeholder="90 00 00 00"
              required
            />
          </label>
          <label>
            Vous êtes
            <select value={form.role} onChange={maj("role")}>
              {ROLES.map((r) => (
                <option key={r.valeur} value={r.valeur}>
                  {r.libelle}
                </option>
              ))}
            </select>
          </label>
          <label>
            Quartier
            <input value={form.quartier} onChange={maj("quartier")} />
          </label>
          <label>
            Mot de passe (8 caractères minimum)
            <input
              type="password"
              value={form.mot_de_passe}
              onChange={maj("mot_de_passe")}
              minLength={8}
              required
            />
          </label>
          <label>
            Pièce d'identité (photo, pour la vérification)
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setPiece(e.target.files[0] || null)}
            />
          </label>

          {erreur && <p className="auth-erreur">{erreur}</p>}

          <button className="auth-bouton" disabled={envoi}>
            {envoi ? "Envoi…" : "Envoyer ma demande"}
          </button>
        </form>

        <p className="auth-bas">
          Déjà un compte ? <Link to="/connexion">Se connecter</Link>
        </p>
      </div>
    </main>
  );
}
