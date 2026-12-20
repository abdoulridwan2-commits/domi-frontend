import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { formatPrix } from "../data/annonces";
import { lireAnnonces, supprimerAnnonce } from "../data/store";
import { lireVideo, supprimerVideo } from "../data/videos";
import "./Annonce.css";

export default function Annonce() {
  const { id } = useParams();
  const navigate = useNavigate();
  const annonce = lireAnnonces().find((a) => a.id === Number(id));
  const [indexPhoto, setIndexPhoto] = useState(0);
  const [urlVideo, setUrlVideo] = useState(null);

  useEffect(() => {
    let actif = true;
    let url;
    if (annonce?.video) {
      lireVideo(annonce.id)
        .then((fichier) => {
          if (actif && fichier) {
            url = URL.createObjectURL(fichier);
            setUrlVideo(url);
          }
        })
        .catch(() => {});
    }
    return () => {
      actif = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [annonce?.id, annonce?.video]);

  if (!annonce) {
    return (
      <div className="conteneur annonce-introuvable">
        <h1>Annonce introuvable</h1>
        <p>Cette annonce n'existe pas ou a été retirée.</p>
        <Link to="/annonces" className="btn btn-orange">
          Voir les annonces
        </Link>
      </div>
    );
  }

  const { publieur } = annonce;
  const photo = annonce.photos[indexPhoto];

  const supprimer = async () => {
    if (
      window.confirm("Supprimer cette annonce ? Cette action est définitive.")
    ) {
      supprimerAnnonce(annonce.id);
      try {
        await supprimerVideo(annonce.id);
      } catch {
        // rien à supprimer
      }
      navigate("/annonces");
    }
  };

  const message = `Bonjour, je suis intéressé(e) par votre annonce sur Domi : ${annonce.titre} (${annonce.quartier}, ${annonce.ville}).`;
  const lienWhatsapp = `https://wa.me/${publieur.telephone}?text=${encodeURIComponent(message)}`;
  const lienAppel = `tel:+${publieur.telephone}`;

  const caracteristiques = [];
  if (annonce.chambres)
    caracteristiques.push({
      valeur: annonce.chambres,
      label: annonce.chambres > 1 ? "chambres" : "chambre",
    });
  if (annonce.douches)
    caracteristiques.push({
      valeur: annonce.douches,
      label: annonce.douches > 1 ? "douches" : "douche",
    });
  if (annonce.superficie)
    caracteristiques.push({
      valeur: `${annonce.superficie} m²`,
      label: "superficie",
    });
  if (annonce.titreFoncier)
    caracteristiques.push({
      valeur:
        annonce.titreFoncier === "oui"
          ? "Oui"
          : annonce.titreFoncier === "non"
            ? "Non"
            : "En cours",
      label: "titre foncier",
    });

  const initiales = publieur.nom
    .split(" ")
    .map((mot) => mot[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="annonce">
      <div className="conteneur annonce-nav">
        <Link to="/annonces" className="retour">
          ← Retour aux annonces
        </Link>
        <Link to="/" className="logo logo-sombre">
          Domi
          <i />
        </Link>
      </div>

      <div className="conteneur annonce-corps">
        <div className="annonce-galerie">
          <div className="annonce-photo">
            {photo ? (
              <img src={photo} alt={annonce.titre} />
            ) : (
              <div className="annonce-vide">Pas de photo</div>
            )}
            {annonce.photos.length > 1 && (
              <span className="compteur">
                {indexPhoto + 1} / {annonce.photos.length}
              </span>
            )}
          </div>

          {annonce.photos.length > 1 && (
            <div className="miniatures">
              {annonce.photos.map((src, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Photo ${i + 1}`}
                  className={i === indexPhoto ? "actif" : ""}
                  onClick={() => setIndexPhoto(i)}
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          )}

          {urlVideo && (
            <div className="annonce-video">
              <h2>Vidéo du bien</h2>
              <video src={urlVideo} controls playsInline preload="metadata" />
            </div>
          )}
        </div>

        <div className="annonce-infos">
          <div className="etiquettes">
            {annonce.verifie && (
              <span className="etiquette verifie">Vérifié</span>
            )}
            <span className="etiquette">
              {annonce.operation === "louer" ? "À louer" : "À vendre"}
            </span>
            <span className="etiquette">{annonce.type}</span>
          </div>

          <h1>{annonce.titre}</h1>
          <p className="lieu">
            {annonce.quartier}, {annonce.ville}
          </p>
          <p className="prix">{formatPrix(annonce)}</p>

          {caracteristiques.length > 0 && (
            <div className="caracteristiques">
              {caracteristiques.map((c) => (
                <div key={c.label} className="caracteristique">
                  <strong>{c.valeur}</strong>
                  <span>{c.label}</span>
                </div>
              ))}
            </div>
          )}

          <h2>Description</h2>
          <p className="description">{annonce.description}</p>

          <div className="publieur">
            <span className="avatar">{initiales}</span>
            <div>
              <strong>{publieur.nom}</strong>
              <span>
                {publieur.role}
                {annonce.verifie ? " · identité vérifiée" : ""}
              </span>
            </div>
          </div>

          <div className="contact">
            <a
              href={lienWhatsapp}
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp"
            >
              Écrire sur WhatsApp
            </a>
            <a href={lienAppel} className="btn btn-orange">
              Appeler
            </a>
          </div>

          <button type="button" className="btn-supprimer" onClick={supprimer}>
            Supprimer cette annonce
          </button>
        </div>
      </div>
    </div>
  );
}
