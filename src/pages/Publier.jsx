import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { VILLE } from "../data/annonces";
import { creerAnnonce } from "../api";
import { useAuth } from "../auth";
import "./Auth.css";
import "./Publier.css";

const TYPES = ["Maison", "Chambre-salon", "Boutique", "Terrain"];
const MAX_PHOTOS = 8;
const MAX_VIDEO_MO = 50;

// réduit la photo avant l'envoi (plus rapide sur mobile)
function reduireImage(fichier, max = 1600) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(fichier);
    const img = new Image();
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("image illisible"));
    };
    img.onload = () => {
      URL.revokeObjectURL(url);
      const ratio = Math.min(1, max / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * ratio);
      canvas.height = Math.round(img.height * ratio);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.toBlob(
        (blob) =>
          blob
            ? resolve(new File([blob], "photo.jpg", { type: "image/jpeg" }))
            : reject(new Error("image illisible")),
        "image/jpeg",
        0.8,
      );
    };
    img.src = url;
  });
}

// extrait un message lisible d'une erreur de l'API
function messageErreur(err) {
  const champs = err.champs;
  if (champs && typeof champs === "object" && !champs.detail) {
    const premier = Object.values(champs)[0];
    return Array.isArray(premier) ? premier[0] : String(premier);
  }
  return err.message;
}

function Formulaire() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    operation: "louer",
    type: "Maison",
    titre: "",
    quartier: "",
    prix: "",
    chambres: "",
    douches: "",
    superficie: "",
    titreFoncier: "",
    description: "",
  });
  const [photos, setPhotos] = useState([]); // { fichier, apercu }
  const [video, setVideo] = useState(null);
  const [apercuVideo, setApercuVideo] = useState("");
  const [erreur, setErreur] = useState("");
  const [preparation, setPreparation] = useState(false);
  const [envoi, setEnvoi] = useState(false);

  const maj = (cle, valeur) => setForm((f) => ({ ...f, [cle]: valeur }));

  const estTerrain = form.type === "Terrain";
  const aDesPieces = form.type === "Maison" || form.type === "Chambre-salon";

  const ajouterPhotos = async (e) => {
    const fichiers = Array.from(e.target.files).slice(
      0,
      MAX_PHOTOS - photos.length,
    );
    e.target.value = "";
    if (fichiers.length === 0) return;
    setErreur("");
    setPreparation(true);
    try {
      const reduites = await Promise.all(fichiers.map((f) => reduireImage(f)));
      setPhotos((p) => [
        ...p,
        ...reduites.map((fichier) => ({
          fichier,
          apercu: URL.createObjectURL(fichier),
        })),
      ]);
    } catch {
      setErreur("Une photo n'a pas pu être lue. Essaie avec une autre image.");
    }
    setPreparation(false);
  };

  const retirerPhoto = (index) => {
    URL.revokeObjectURL(photos[index].apercu);
    setPhotos((p) => p.filter((_, i) => i !== index));
  };

  const choisirVideo = (e) => {
    const fichier = e.target.files[0];
    e.target.value = "";
    if (!fichier) return;
    if (!fichier.type.startsWith("video/"))
      return setErreur("Ce fichier n'est pas une vidéo.");
    if (fichier.size > MAX_VIDEO_MO * 1024 * 1024)
      return setErreur(
        `La vidéo dépasse ${MAX_VIDEO_MO} Mo. Choisis une vidéo plus courte.`,
      );
    setErreur("");
    setVideo(fichier);
    setApercuVideo(URL.createObjectURL(fichier));
  };

  const retirerVideo = () => {
    URL.revokeObjectURL(apercuVideo);
    setVideo(null);
    setApercuVideo("");
  };

  const envoyer = async (e) => {
    e.preventDefault();
    setErreur("");

    const prix = Number(form.prix.replace(/\s/g, ""));

    if (photos.length === 0)
      return setErreur("Ajoute au moins une photo du bien.");
    if (!prix || prix <= 0) return setErreur("Indique un prix valide.");

    const donnees = new FormData();
    donnees.append("titre", form.titre.trim());
    donnees.append("type", form.type);
    donnees.append("operation", form.operation);
    donnees.append("quartier", form.quartier.trim());
    donnees.append("prix", String(prix));
    donnees.append("description", form.description.trim());

    if (aDesPieces) {
      if (form.chambres) donnees.append("chambres", form.chambres);
      if (form.douches) donnees.append("douches", form.douches);
    }
    if (estTerrain) {
      if (form.superficie) donnees.append("superficie", form.superficie);
      if (form.titreFoncier) donnees.append("titre_foncier", form.titreFoncier);
    }

    photos.forEach((p) => donnees.append("photos", p.fichier));
    if (video) donnees.append("video", video);

    setEnvoi(true);
    try {
      const nouvelle = await creerAnnonce(donnees);
      navigate(`/annonces/${nouvelle.id}`);
    } catch (err) {
      setErreur(messageErreur(err));
      setEnvoi(false);
    }
  };

  return (
    <div className="publier">
      <header className="publier-tete">
        <div className="conteneur">
          <div className="topbar">
            <Link to="/" className="logo">
              Domi
              <i />
            </Link>
            <Link to="/annonces" className="btn btn-orange">
              Voir les annonces
            </Link>
          </div>
          <h1>Publier une annonce</h1>
          <p>Ajoute ton bien en quelques minutes avec de vraies photos.</p>
        </div>
      </header>

      <form className="conteneur formulaire" onSubmit={envoyer}>
        <div className="bascule">
          <button
            type="button"
            className={form.operation === "louer" ? "actif" : ""}
            onClick={() => maj("operation", "louer")}
          >
            Je loue
          </button>
          <button
            type="button"
            className={form.operation === "vendre" ? "actif" : ""}
            onClick={() => maj("operation", "vendre")}
          >
            Je vends
          </button>
        </div>

        <div className="bloc">
          <h2>Photos</h2>
          <div className="photos">
            {photos.map((p, i) => (
              <div key={p.apercu} className="photo-apercu">
                <img src={p.apercu} alt={`Photo ${i + 1}`} />
                <button
                  type="button"
                  aria-label={`Retirer la photo ${i + 1}`}
                  onClick={() => retirerPhoto(i)}
                >
                  ×
                </button>
              </div>
            ))}
            {photos.length < MAX_PHOTOS && (
              <label className="photo-ajout">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={ajouterPhotos}
                />
                <span>{preparation ? "Chargement…" : "+ Ajouter"}</span>
              </label>
            )}
          </div>
          <small>
            {photos.length} / {MAX_PHOTOS} photos. La première sera la photo
            principale.
          </small>
        </div>

        <div className="bloc">
          <h2>
            Vidéo <span className="facultatif">(facultatif)</span>
          </h2>
          {apercuVideo ? (
            <div className="video-apercu">
              <video src={apercuVideo} controls playsInline />
              <button type="button" className="lien" onClick={retirerVideo}>
                Retirer la vidéo
              </button>
            </div>
          ) : (
            <label className="video-ajout">
              <input type="file" accept="video/*" onChange={choisirVideo} />
              <span>+ Ajouter une vidéo du bien</span>
            </label>
          )}
          <small>
            Une vidéo, {MAX_VIDEO_MO} Mo maximum. Une courte visite filmée
            rassure les visiteurs.
          </small>
        </div>

        <div className="bloc">
          <h2>Le bien</h2>

          <div className="chips">
            {TYPES.map((t) => (
              <button
                key={t}
                type="button"
                className={form.type === t ? "chip actif" : "chip"}
                onClick={() => maj("type", t)}
              >
                {t}
              </button>
            ))}
          </div>

          <label className="champ">
            <span>Titre de l'annonce</span>
            <input
              required
              placeholder="Ex. Maison 3 chambres avec cour"
              value={form.titre}
              onChange={(e) => maj("titre", e.target.value)}
            />
          </label>

          <div className="ligne">
            <label className="champ">
              <span>Quartier à {VILLE}</span>
              <input
                required
                placeholder="Ex. Tomdé"
                value={form.quartier}
                onChange={(e) => maj("quartier", e.target.value)}
              />
            </label>
            <label className="champ">
              <span>
                Prix (FCFA){form.operation === "louer" ? " par mois" : ""}
              </span>
              <input
                required
                inputMode="numeric"
                placeholder="Ex. 45000"
                value={form.prix}
                onChange={(e) => maj("prix", e.target.value)}
              />
            </label>
          </div>

          {aDesPieces && (
            <div className="ligne">
              <label className="champ">
                <span>Chambres</span>
                <input
                  type="number"
                  min="1"
                  value={form.chambres}
                  onChange={(e) => maj("chambres", e.target.value)}
                />
              </label>
              <label className="champ">
                <span>Douches</span>
                <input
                  type="number"
                  min="0"
                  value={form.douches}
                  onChange={(e) => maj("douches", e.target.value)}
                />
              </label>
            </div>
          )}

          {estTerrain && (
            <div className="ligne">
              <label className="champ">
                <span>Superficie (m²)</span>
                <input
                  type="number"
                  min="1"
                  value={form.superficie}
                  onChange={(e) => maj("superficie", e.target.value)}
                />
              </label>
              <label className="champ">
                <span>Titre foncier</span>
                <select
                  value={form.titreFoncier}
                  onChange={(e) => maj("titreFoncier", e.target.value)}
                >
                  <option value="">Choisir</option>
                  <option value="oui">Oui</option>
                  <option value="non">Non</option>
                  <option value="en cours">En cours</option>
                </select>
              </label>
            </div>
          )}

          <label className="champ">
            <span>Description</span>
            <textarea
              rows="4"
              placeholder="Eau, électricité, conditions de visite…"
              value={form.description}
              onChange={(e) => maj("description", e.target.value)}
            />
          </label>
        </div>

        {erreur && <p className="erreur">{erreur}</p>}

        <button
          type="submit"
          className="btn btn-orange envoyer"
          disabled={preparation || envoi}
        >
          {envoi ? "Envoi en cours…" : "Publier l'annonce"}
        </button>
        {envoi && video && (
          <small>
            La vidéo peut prendre un moment à envoyer, ne ferme pas la page.
          </small>
        )}
      </form>
    </div>
  );
}

export default function Publier() {
  const { publieur, chargement } = useAuth();

  if (chargement) {
    return (
      <main className="auth">
        <div className="auth-carte">
          <p className="auth-sous">Chargement…</p>
        </div>
      </main>
    );
  }

  if (!publieur) {
    return (
      <main className="auth">
        <div className="auth-carte apparition">
          <Link to="/" className="auth-retour">
            ← Retour à l'accueil
          </Link>
          <h1>Publier une annonce</h1>
          <p className="auth-sous">
            Pour garantir des annonces fiables, seuls les publieurs vérifiés
            peuvent déposer un bien. Connecte-toi ou crée ton compte.
          </p>
          <Link to="/connexion" className="auth-bouton auth-lien">
            Se connecter
          </Link>
          <p className="auth-bas">
            Pas encore de compte ?{" "}
            <Link to="/inscription">Créer un compte</Link>
          </p>
        </div>
      </main>
    );
  }

  if (publieur.statut !== "approuve") {
    const suspendu = publieur.statut === "suspendu";
    return (
      <main className="auth">
        <div className="auth-carte apparition">
          <Link to="/" className="auth-retour">
            ← Retour à l'accueil
          </Link>
          <h1>{suspendu ? "Compte suspendu" : "Compte en attente"}</h1>
          <p className="auth-sous">
            {suspendu
              ? "Ton compte est suspendu. Contacte l'équipe Domi pour en savoir plus."
              : "Ton compte est en cours de vérification par l'équipe Domi. Tu pourras publier dès qu'il sera approuvé."}
          </p>
          {!suspendu && (
            <button
              type="button"
              className="auth-bouton"
              onClick={() => window.location.reload()}
            >
              Actualiser mon statut
            </button>
          )}
        </div>
      </main>
    );
  }

  return <Formulaire />;
}
