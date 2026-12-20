import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { VILLE } from "../data/annonces";
import { ajouterAnnonce } from "../data/store";
import { enregistrerVideo } from "../data/videos";
import "./Publier.css";

const TYPES = ["Maison", "Chambre-salon", "Boutique", "Terrain"];
const ROLES = ["Propriétaire", "Agent immobilier", "Démarcheur"];
const MAX_PHOTOS = 5;
const MAX_VIDEO_MO = 50;

// réduit la photo pour ne pas remplir le stockage du navigateur
function reduireImage(fichier, max = 1000) {
  return new Promise((resolve, reject) => {
    const lecteur = new FileReader();
    lecteur.onerror = reject;
    lecteur.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const ratio = Math.min(1, max / Math.max(img.width, img.height));
        const largeur = Math.round(img.width * ratio);
        const hauteur = Math.round(img.height * ratio);
        const canvas = document.createElement("canvas");
        canvas.width = largeur;
        canvas.height = hauteur;
        canvas.getContext("2d").drawImage(img, 0, 0, largeur, hauteur);
        resolve(canvas.toDataURL("image/jpeg", 0.7));
      };
      img.src = lecteur.result;
    };
    lecteur.readAsDataURL(fichier);
  });
}

export default function Publier() {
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
    nom: "",
    role: "Propriétaire",
    telephone: "",
  });
  const [photos, setPhotos] = useState([]);
  const [video, setVideo] = useState(null);
  const [apercuVideo, setApercuVideo] = useState("");
  const [erreur, setErreur] = useState("");
  const [chargement, setChargement] = useState(false);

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
    setChargement(true);
    try {
      const nouvelles = await Promise.all(fichiers.map((f) => reduireImage(f)));
      setPhotos((p) => [...p, ...nouvelles]);
    } catch {
      setErreur("Une photo n'a pas pu être lue. Essaie avec une autre image.");
    }
    setChargement(false);
  };

  const retirerPhoto = (index) =>
    setPhotos((p) => p.filter((_, i) => i !== index));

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
    const chiffres = form.telephone.replace(/\D/g, "");

    if (photos.length === 0)
      return setErreur("Ajoute au moins une photo du bien.");
    if (!prix || prix <= 0) return setErreur("Indique un prix valide.");
    if (chiffres.length < 8)
      return setErreur("Indique un numéro de téléphone valide.");

    const telephone = chiffres.length === 8 ? `228${chiffres}` : chiffres;

    const donnees = {
      titre: form.titre.trim(),
      type: form.type,
      operation: form.operation,
      quartier: form.quartier.trim(),
      ville: VILLE,
      prix,
      description: form.description.trim(),
      photos,
      video: Boolean(video),
      publieur: { nom: form.nom.trim(), role: form.role, telephone },
    };

    if (aDesPieces) {
      if (form.chambres) donnees.chambres = Number(form.chambres);
      if (form.douches) donnees.douches = Number(form.douches);
    }
    if (estTerrain) {
      if (form.superficie) donnees.superficie = Number(form.superficie);
      if (form.titreFoncier) donnees.titreFoncier = form.titreFoncier;
    }

    try {
      const nouvelle = ajouterAnnonce(donnees);
      if (video) {
        try {
          await enregistrerVideo(nouvelle.id, video);
        } catch {
          // l'annonce est publiée même si la vidéo n'a pas pu être enregistrée
        }
      }
      navigate(`/annonces/${nouvelle.id}`);
    } catch {
      setErreur(
        "Espace plein dans le navigateur. Retire une photo et réessaie.",
      );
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
            {photos.map((src, i) => (
              <div key={i} className="photo-apercu">
                <img src={src} alt={`Photo ${i + 1}`} />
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
                <span>{chargement ? "Chargement…" : "+ Ajouter"}</span>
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

        <div className="bloc">
          <h2>Tes coordonnées</h2>
          <div className="ligne">
            <label className="champ">
              <span>Nom</span>
              <input
                required
                placeholder="Ex. Kodjo M."
                value={form.nom}
                onChange={(e) => maj("nom", e.target.value)}
              />
            </label>
            <label className="champ">
              <span>Tu es</span>
              <select
                value={form.role}
                onChange={(e) => maj("role", e.target.value)}
              >
                {ROLES.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </label>
          </div>
          <label className="champ">
            <span>Téléphone / WhatsApp</span>
            <input
              required
              inputMode="tel"
              placeholder="Ex. 90 00 00 00"
              value={form.telephone}
              onChange={(e) => maj("telephone", e.target.value)}
            />
          </label>
        </div>

        {erreur && <p className="erreur">{erreur}</p>}

        <button
          type="submit"
          className="btn btn-orange envoyer"
          disabled={chargement}
        >
          Publier l'annonce
        </button>
      </form>
    </div>
  );
}
