
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Header from './components/header';
import Navbar from './components/navbar';
import Footer from './components/footer';

import { useState } from 'react';


import StudentCard from './components/StudentCard';
import studentImage from './assets/catcat.jpg';



function App() {
const [filiereFiltre, setFiliereFiltre] = useState("Toutes");
const [etudiants,setEtudiants]=useState([
{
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
])


function supprimerEtudiant(email) {
  setEtudiants(etudiants.filter((etudiant) => etudiant.email !== email));
}
function modifierEtudiant(email, nouveauPrenom) {
  setEtudiants(etudiants.map((etudiant) =>
    etudiant.email === email
      ? { ...etudiant, prenom: nouveauPrenom }
      : etudiant
  ));
}
  function ajouterEtudiant() {
    const nouvelEtudiant= {
      nom: "bensalem",
      prenom: 'yassin',
      email: 'yassinbsalem@gmail.com',
      telephone: '+216 00 110 987',
      filiere: "Génie Logiciel et Systèmes d'Information",
      anneeEtude: '2ème année',
      groupe: 'GLSI a 1',
      ville: 'Mahdia',
      //image: studentImage,

    };
    setEtudiants([...etudiants, nouvelEtudiant]);}

  return (
    <>
      <Header />
      <Navbar /> 
    <select
  value={filiereFiltre}
  onChange={(e) => setFiliereFiltre(e.target.value)}
>
  <option value="Toutes">Toutes les filières</option>
  <option value="Génie Logiciel et Systèmes d'Information">
    Génie Logiciel et Systèmes d'Information
  </option>
</select>
    <div className="container">
    {etudiants
  .filter((etudiant) =>
    filiereFiltre === "Toutes" || etudiant.filiere === filiereFiltre
  )
  .map((etudiant) => (
    <StudentCard
      key={etudiant.email}
      onSupprimer={() => supprimerEtudiant(etudiant.email)}
      onModifier={(nouveauPrenom) => modifierEtudiant(etudiant.email, nouveauPrenom)}
      prenom={etudiant.prenom}
      nom={etudiant.nom}
      email={etudiant.email}
      telephone={etudiant.telephone}
      filiere={etudiant.filiere}
      anneeEtude={etudiant.anneeEtude}
      groupe={etudiant.groupe}
      ville={etudiant.ville}
      image={etudiant.image}
    />
  ))}
  <div className='action'>
      <button onClick={ajouterEtudiant}>+ ajouter un etudiant</button>
   </div>
  
</div>


    <Footer />
    </>
    
  );
}

export default App;
