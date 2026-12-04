import StudentForm from '../components/StudentForm';

import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { StudentContext } from '../context/StudentContext';

function Etudiants() {
  const [recherche, setRecherche] = useState('');
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);
const [etudiantAModifier, setEtudiantAModifier] = useState(null);

  const {
  etudiants,
  loading,
  error,
  ajouterEtudiant,
  modifierEtudiant,
  supprimerEtudiant,
} = useContext(StudentContext);
function fermerFormulaire() {
  setAfficherFormulaire(false);
  setEtudiantAModifier(null);
}
async function handleAjouter(nouvelEtudiant) {
  try {
    await ajouterEtudiant(nouvelEtudiant);
    fermerFormulaire();
  } catch (err) {
    console.error(err.message);
  }
}
async function handleModifier(etudiantModifie) {
  try {
    await modifierEtudiant(etudiantAModifier.id, etudiantModifie);
    fermerFormulaire();
  } catch (err) {
    console.error(err.message);
  }
}
async function handleSupprimer(id) {
  try {
    await supprimerEtudiant(id);
  } catch (err) {
    console.error(err.message);
  }
}
  if (loading) {
  return <p>Chargement des étudiants...</p>;
}

if (error) {
  return <p>Erreur : {error}</p>;
}
  const etudiantsFiltres = etudiants.filter((etudiant) =>
    (etudiant.nom + ' ' + etudiant.prenom)
      .toLowerCase()
      .includes(recherche.toLowerCase())
  );

  return (
    <div>
      <h1>Liste des étudiants</h1>
      <button onClick={() => {
      setEtudiantAModifier(null);
     setAfficherFormulaire(true);
    }}>
      Ajouter un étudiant
     </button>
     {afficherFormulaire && (
  <StudentForm
    onAjouterEtudiant={handleAjouter}
    etudiantAModifier={etudiantAModifier}
    onModifierEtudiant={handleModifier}
  />
  
)}

      <input
        type="text"
        placeholder="Rechercher un étudiant"
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      {etudiantsFiltres.map((etudiant) => (
        <div key={etudiant.id}>
          <h3>{etudiant.prenom} {etudiant.nom}</h3>
          <p>{etudiant.email}</p>

          <Link to={`/etudiants/${etudiant.id}`}>
            Voir les détails
          </Link>
          <button onClick={() => {
  setEtudiantAModifier(etudiant);
  setAfficherFormulaire(true);
}}>
  Modifier
</button>

<button onClick={() => handleSupprimer(etudiant.id)}>
  Supprimer
</button>
        </div>
      ))}
    </div>
  );
}

export default Etudiants;