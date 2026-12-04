
import { useState } from 'react';

function StudentCard({ etudiant, onSupprimer, onModifier }) {

  const [coordonneesVisibles, setCoordonneesVisibles] = useState(false);

  function basculerInformations() {
    setCoordonneesVisibles(!coordonneesVisibles);
  }

  return (
    <article className="StudentCard">

      <div className="card">

        <img
          src={etudiant.image}
          alt="Photo de l'étudiant"
          width="150"
        />

        <h1>Fiche Étudiant</h1>

        <p>Nom : {etudiant.nom}</p>
        <p>Prénom : {etudiant.prenom}</p>

        {coordonneesVisibles && (
          <>
            <p>Email : {etudiant.email}</p>
            <p>Téléphone : {etudiant.telephone}</p>
            <p>Filière : {etudiant.filiere}</p>
            <p>Année d'étude : {etudiant.anneeEtude}</p>
            <p>Groupe : {etudiant.groupe}</p>
            <p>Ville : {etudiant.ville}</p>
          </>
        )}

        <a href={`mailto:${etudiant.email}`}>
          <button type="button">Contacter</button>
        </a>

        <button type="button" onClick={basculerInformations}>
          {coordonneesVisibles
            ? "Masquer les informations"
            : "Afficher les informations"}
        </button>

        <button type="button" onClick={() => onModifier(etudiant)}>
          Modifier
        </button>

      </div>

      <button
        className="btn-supprimer"
        type="button"
        onClick={() => onSupprimer(etudiant.id)}
        aria-label={`Supprimer ${etudiant.prenom} ${etudiant.nom}`}
      >
        Supprimer
      </button>

    </article>
  );
}

export default StudentCard;
