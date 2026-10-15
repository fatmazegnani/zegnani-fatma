import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'



import StudentCard from './StudentCard';

function App() {
  return(
  <div className='container'>
  <StudentCard />;
  </div>
);
}


export default App;
