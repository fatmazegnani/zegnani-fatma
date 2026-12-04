import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { StudentContext } from '../context/StudentContext';

function Etudiants() {
  const [recherche, setRecherche] = useState('');

  const { etudiants } = useContext(StudentContext);

  const etudiantsFiltres = etudiants.filter((etudiant) =>
    (etudiant.nom + ' ' + etudiant.prenom)
      .toLowerCase()
      .includes(recherche.toLowerCase())
  );

  return (
    <div>
      <h1>Liste des étudiants</h1>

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
        </div>
      ))}
    </div>
  );
}

export default Etudiants;