
import { useState } from 'react';

function StudentForm({
  onAjouterEtudiant,
  etudiantAModifier,
  onModifierEtudiant,
}) {

  const [formData, setFormData] = useState({
    nom: etudiantAModifier?.nom || "",
    prenom: etudiantAModifier?.prenom || "",
    email: etudiantAModifier?.email || "",
    telephone: etudiantAModifier?.telephone || "",
    filiere: etudiantAModifier?.filiere || "",
    anneeEtude: etudiantAModifier?.anneeEtude || "",
    groupe: etudiantAModifier?.groupe || "",
    ville: etudiantAModifier?.ville || "",
    image: etudiantAModifier?.image || "",
  });

  const [erreurs, setErreurs] = useState({});

  // Modifier les valeurs des champs
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Vérifier les champs
  function validerFormulaire() {
    const nouvellesErreurs = {};

    if (!formData.nom.trim()) {
      nouvellesErreurs.nom = "Le nom est obligatoire";
    }

    if (!formData.prenom.trim()) {
      nouvellesErreurs.prenom = "Le prénom est obligatoire";
    }

    if (!formData.email.trim()) {
      nouvellesErreurs.email = "L'email est obligatoire";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nouvellesErreurs.email = "Format d'email invalide";
    }

    if (!formData.telephone.trim()) {
      nouvellesErreurs.telephone = "Le téléphone est obligatoire";
    }

    if (!formData.filiere.trim()) {
      nouvellesErreurs.filiere = "La filière est obligatoire";
    }

    if (!formData.anneeEtude.trim()) {
      nouvellesErreurs.anneeEtude = "L'année d'étude est obligatoire";
    }

    if (!formData.groupe.trim()) {
      nouvellesErreurs.groupe = "Le groupe est obligatoire";
    }

    if (!formData.ville.trim()) {
      nouvellesErreurs.ville = "La ville est obligatoire";
    }

    setErreurs(nouvellesErreurs);

    return Object.keys(nouvellesErreurs).length === 0;
  }

  // Ajouter ou modifier un étudiant
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validerFormulaire()) {
      return;
    }

    if (etudiantAModifier) {
      onModifierEtudiant({
        ...etudiantAModifier,
        ...formData,
      });
    } else {
      onAjouterEtudiant(formData);
    }
  };

  return (
    <div className="form-container">

      <h2>
        {etudiantAModifier ? "Modifier l'étudiant" : "Ajouter un étudiant"}
      </h2>

      <form onSubmit={handleSubmit}>

        <div className="form-group">
          <label>Nom :</label>
          <input
            type="text"
            name="nom"
            value={formData.nom}
            onChange={handleChange}
          />
          {erreurs.nom && <p className="error-msg">{erreurs.nom}</p>}
        </div>

        <div className="form-group">
          <label>Prénom :</label>
          <input
            type="text"
            name="prenom"
            value={formData.prenom}
            onChange={handleChange}
          />
          {erreurs.prenom && <p className="error-msg">{erreurs.prenom}</p>}
        </div>

        <div className="form-group">
          <label>Email :</label>
          <input
            type="text"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          {erreurs.email && <p className="error-msg">{erreurs.email}</p>}
        </div>

        <div className="form-group">
          <label>Téléphone :</label>
          <input
            type="text"
            name="telephone"
            value={formData.telephone}
            onChange={handleChange}
          />
          {erreurs.telephone && <p className="error-msg">{erreurs.telephone}</p>}
        </div>

        <div className="form-group">
          <label>Filière :</label>
          <select
            name="filiere"
            value={formData.filiere}
            onChange={handleChange}
          >
            <option value="">Choisir une filière</option>
            <option value="Génie Logiciel et Systèmes d'Information">
              Génie Logiciel et Systèmes d'Information
            </option>
            <option value="Génie Civil">Génie Civil</option>
            <option value="RSI">RSI</option>
            <option value="DSI">DSI</option>
          </select>
          {erreurs.filiere && <p className="error-msg">{erreurs.filiere}</p>}
        </div>

        <div className="form-group">
          <label>Année d'étude :</label>
          <input
            type="text"
            name="anneeEtude"
            value={formData.anneeEtude}
            onChange={handleChange}
          />
          {erreurs.anneeEtude && <p className="error-msg">{erreurs.anneeEtude}</p>}
        </div>

        <div className="form-group">
          <label>Groupe :</label>
          <input
            type="text"
            name="groupe"
            value={formData.groupe}
            onChange={handleChange}
          />
          {erreurs.groupe && <p className="error-msg">{erreurs.groupe}</p>}
        </div>

        <div className="form-group">
          <label>Ville :</label>
          <input
            type="text"
            name="ville"
            value={formData.ville}
            onChange={handleChange}
          />
          {erreurs.ville && <p className="error-msg">{erreurs.ville}</p>}
        </div>

        <div className="form-group">
          <label>Image :</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const fichier = e.target.files[0];

              if (fichier) {
                setFormData((ancienFormData) => ({
                  ...ancienFormData,
                  image: URL.createObjectURL(fichier)
                }));
              }
            }}
          />
        </div>

        <button type="submit" className="btn-submit">
          {etudiantAModifier ? "Modifier" : "Ajouter"}
        </button>

      </form>
    </div>
  );
}

export default StudentForm;
