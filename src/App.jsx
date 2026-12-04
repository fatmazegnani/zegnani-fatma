
import { useState } from 'react';
import './App.css';
import Header from './components/header';
import Navbar from './components/navbar';
import Footer from './components/footer';
import StudentCard from './components/StudentCard';
import StudentForm from './components/StudentForm.jsx';
import studentImage from './assets/catcat.jpg';

function App() {

  const [etudiants, setEtudiants] = useState([
    {
      id: 1,
      prenom: 'Zegnani',
      nom: 'Fatma',
      email: 'fatoumazegnani@gmail.com',
      telephone: '+216 98 765 432',
      filiere: "Génie Logiciel et Systèmes d'Information",
      anneeEtude: '2ème année',
      groupe: 'GLSI 2',
      ville: 'Mahdia',
      image: studentImage,
    },

    {
      id: 2,
      prenom: 'sarra',
      nom: 'Trabelsi',
      email: 'sarra@gmail.com',
      telephone: '+216 00 000 000',
      filiere: "Génie Logiciel et Systèmes d'Information",
      anneeEtude: '2ème année',
      groupe: 'GLSI c 2',
      ville: 'Mahdia',
      image: studentImage,
    },

    {
      id: 3,
      prenom: 'khmayes',
      nom: 'lahmer',
      email: 'lahmer@gmail.com',
      telephone: '+216 00 110 000',
      filiere: "Génie Logiciel et Systèmes d'Information",
      anneeEtude: '2ème année',
      groupe: 'GLSI a 2',
      ville: 'Mahdia',
      image: studentImage,
    },
  ]);

  const [recherche, setRecherche] = useState('');

  const [etudiantAModifier, setEtudiantAModifier] = useState(null);

  const [formKey, setFormKey] = useState(0);

  // Supprimer un étudiant
  function supprimerEtudiant(id) {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.filter((etudiant) => etudiant.id !== id)
    );
  }

  // Ajouter un étudiant
  function ajouterEtudiant(nouvelEtudiant) {
    const etudiantAvecId = {
      ...nouvelEtudiant,
      id: Date.now(),
    };

    setEtudiants((anciensEtudiants) => [
      ...anciensEtudiants,
      etudiantAvecId,
    ]);

    setFormKey((ancienneCle) => ancienneCle + 1);
  }

  // Rechercher un étudiant
  const termeRecherche = recherche.trim().toLocaleLowerCase();

  const etudiantsFiltres = etudiants.filter((etudiant) =>
    [etudiant.nom, etudiant.prenom, etudiant.filiere].some((valeur) =>
      valeur.toLocaleLowerCase().includes(termeRecherche)
    )
  );

  // Choisir un étudiant à modifier
  function modifierEtudiant(etudiant) {
    setEtudiantAModifier(etudiant);
  }

  // Enregistrer les modifications
  function enregistrerModification(etudiantModifie) {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.map((etudiant) =>
        etudiant.id === etudiantModifie.id
          ? { ...etudiantModifie, id: etudiant.id }
          : etudiant
      )
    );

    setEtudiantAModifier(null);
    setFormKey((ancienneCle) => ancienneCle + 1);
  }

  return (
    <>
      <Header />
      <Navbar />

      <main>

        <div className="actions">

          <button
            type="button"
            onClick={() => {
              setEtudiantAModifier(null);
              setFormKey((ancienneCle) => ancienneCle + 1);
            }}
          >
            + Ajouter un étudiant
          </button>

          <label htmlFor="recherche-etudiants">
            Rechercher un étudiant
          </label>

          <input
            id="recherche-etudiants"
            type="search"
            placeholder="Nom, prénom ou filière"
            value={recherche}
            onChange={(event) => setRecherche(event.target.value)}
          />

        </div>

        <div className="container">

          <StudentForm
            key={`${etudiantAModifier ? etudiantAModifier.id : 'nouvel-etudiant'}-${formKey}`}
            onAjouterEtudiant={ajouterEtudiant}
            etudiantAModifier={etudiantAModifier}
            onModifierEtudiant={enregistrerModification}
          />

        </div>

        <section
          className="container"
          id="etudiants"
          aria-label="Étudiants"
        >

          {etudiantsFiltres.length > 0 ? (
            etudiantsFiltres.map((etudiant) => (
              <StudentCard
                key={etudiant.id}
                etudiant={etudiant}
                onModifier={modifierEtudiant}
                onSupprimer={supprimerEtudiant}
              />
            ))
          ) : (
            <p className="empty-state">
              Aucun étudiant trouvé.
            </p>
          )}

        </section>

      </main>

      <Footer />
    </>
  );
}

export default App;
