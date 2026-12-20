const BASE = "domi";
const MAGASIN = "videos";

function ouvrir() {
  return new Promise((resolve, reject) => {
    const requete = indexedDB.open(BASE, 1);
    requete.onupgradeneeded = () => requete.result.createObjectStore(MAGASIN);
    requete.onsuccess = () => resolve(requete.result);
    requete.onerror = () => reject(requete.error);
  });
}

async function transaction(mode, action) {
  const db = await ouvrir();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(MAGASIN, mode);
    const requete = action(tx.objectStore(MAGASIN));
    tx.oncomplete = () => resolve(requete.result);
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}

export const enregistrerVideo = (id, fichier) =>
  transaction("readwrite", (magasin) => magasin.put(fichier, id));

export const lireVideo = (id) =>
  transaction("readonly", (magasin) => magasin.get(id));

export const supprimerVideo = (id) =>
  transaction("readwrite", (magasin) => magasin.delete(id));
