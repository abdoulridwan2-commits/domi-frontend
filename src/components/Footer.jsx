import { Link } from "react-router-dom";
import { VILLE } from "../data/annonces";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="conteneur footer-corps">
        {/* Présentation de Domi */}
        <div className="footer-marque">
          <span className="logo">
            Domi
            <i />
          </span>

          <p>
            La plateforme immobilière de confiance à {VILLE} : maisons,
            boutiques et terrains, publiés par des professionnels vérifiés.
          </p>
        </div>

        {/* Liens pour explorer les annonces */}
        <nav className="footer-liens" aria-label="Explorer">
          <strong>Explorer</strong>
          <Link to="/annonces">Toutes les annonces</Link>
          <Link to="/annonces?operation=louer">À louer</Link>
          <Link to="/annonces?operation=vendre">À vendre</Link>
        </nav>

        {/* Espace des professionnels */}
        <nav className="footer-liens" aria-label="Professionnels">
          <strong>Professionnels</strong>
          <Link to="/publier">Publier une annonce</Link>
        </nav>
      </div>

      {/* Copyright */}
      <div className="conteneur footer-bas">© 2026 Domi · Fait au Togo</div>
    </footer>
  );
}
