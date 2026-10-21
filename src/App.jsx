import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Header from './components/header';
import Navbar from './components/navbar';
import Footer from './components/footer';



import StudentCard from './components/StudentCard';
import studentImage from './assets/catcat.jpg';

const etudiants = [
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
]

function App() {
  return (
    <>
      <Header />
      <Navbar /> 

    <div className="container">
    {etudiants.map((etudiant) => (
    <StudentCard
      key={etudiant.email}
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
</div>
    <Footer />
    </>
  );
}
export default App;
