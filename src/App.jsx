import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Accueil from "./pages/Accueil";
import Resultats from "./pages/Resultats";
import Annonce from "./pages/Annonce";
import Publier from "./pages/Publier";
import Connexion from "./pages/Connexion";
import Inscription from "./pages/Inscription";
import Footer from "./components/Footer";

function RetourEnHaut() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <RetourEnHaut />
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/annonces" element={<Resultats />} />
        <Route path="/annonces/:id" element={<Annonce />} />
        <Route path="/publier" element={<Publier />} />
        <Route path="/connexion" element={<Connexion />} />
        <Route path="/inscription" element={<Inscription />} />
      </Routes>
      <Footer />
    </>
  );
}
