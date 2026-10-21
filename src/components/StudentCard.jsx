

function StudentCard(props) {
  return (
    <div className="card">
      <img
        src={props.image}
        alt="Photo de l'étudiante"
        width="150"
      />

      <h1>Fiche Étudiant</h1>

      <p>
        Nom & Prénom : {props.prenom} {props.nom}
      </p>

      <p>Email : {props.email}</p>

      <p>Téléphone : {props.telephone}</p>

      <p>Filière : {props.filiere}</p>

      <p>Année : {props.anneeEtude}</p>

      <p>Groupe : {props.groupe}</p>

      <p>Ville : {props.ville}</p>

      <a href={`mailto:${props.email}`}>
        <button>Contacter</button>
      </a>
      
    </div>
  );
}

export default StudentCard;

