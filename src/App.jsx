import { Routes, Route } from 'react-router-dom';

import Header from './components/header';
import Navbar from './components/navbar';
import Footer from './components/footer';
import { StudentProvider } from './context/StudentProvider';
import Home from './pages/Home';
import Etudiants from './pages/Etudiants';
import DetailEtudiant from './pages/DetailEtudiant';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

import './App.css';

function App() {
  return (
     <StudentProvider>
    <>
      <Header />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/etudiants" element={<Etudiants />} />
        <Route path="/etudiants/:id" element={<DetailEtudiant />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </>
    </StudentProvider>
  );
}

export default App;