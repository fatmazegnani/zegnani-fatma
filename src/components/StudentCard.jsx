import { useState } from 'react';

function StudentCard(props) {
  const [coordonneesVisibles, setCoordonneesVisibles] = useState(false);
  const [modifierVisible, setModifierVisible] = useState(false);
  const [nouveauPrenom, setNouveauPrenom] = useState("");
  function basculerInformations() {
  setCoordonneesVisibles(!coordonneesVisibles);
}

  return (
    <div className="card">
      <img
        src={props.image}
        alt="Photo de l'étudiante"
        width="150"
      />

     <h1>Fiche Étudiant</h1>
     <p>nom : {props.nom}</p>
     <p>prenom : {props.prenom}</p>
     {coordonneesVisibles && (
     <>
        <p>Email : {props.email}</p>
        <p>Téléphone : {props.telephone}</p>
        <p>Filière : {props.filiere}</p>
        <p>Année : {props.anneeEtude}</p>
        <p>Groupe : {props.groupe}</p>
        <p>Ville : {props.ville}</p>
     </>
)}

      <a href={`mailto:${props.email}`}>
        <button>Contacter</button>
      </a>
     <button onClick={basculerInformations}>
      {coordonneesVisibles
      ? "Masquer les informations"
      : "Afficher les informations"}
     </button>
  
<button onClick={() => {
  setNouveauPrenom(props.prenom);
  setModifierVisible(true);
}}>
  Modifier le prénom
</button>
{modifierVisible && (
  <div className="popup">
    <h3>Modifier le prénom</h3>

    <input
      type="text"
      placeholder="Nouveau prénom"
      value={nouveauPrenom}
      onChange={(e) => setNouveauPrenom(e.target.value)}
    />

    <button onClick={() => {
      if (nouveauPrenom.trim() !== "") {
        props.onModifier(nouveauPrenom.trim());
        setNouveauPrenom("");
        setModifierVisible(false);
      }
    }}>
      Valider
    </button>

    <button onClick={() => setModifierVisible(false)}>
      Annuler
    </button>
  </div>
)}
    </div>
  );
}

export default StudentCard;

