import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Home from "./pages/home.jsx"
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Login from './pages/login.jsx'
import Connexion from './pages/connexion.jsx'
import Dashbord from './pages/dashboard.jsx'
import Alerts from './pages/alerts.jsx'
import Historique from './pages/historique.jsx'
import Diagnostic from './pages/diagnostic.jsx'
import Parcelles from './pages/parcelles.jsx'
import Dashboard from './pages/dashboard.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
      <Router>
        <Routes>
          <Route path='/' element={<Home/>}></Route>
          <Route path='login' element={<Login/>}></Route>
          <Route path='connexion' element={<Connexion/>}></Route>
          <Route path='alerts' element={<Alerts/>}></Route>
          <Route path='historique' element={<Historique/>}></Route>
          <Route path='diagnostic' element={<Diagnostic/>}></Route>
          <Route path='parcelles' element={<Parcelles/>}></Route>
          <Route path='dashboard' element={<Dashboard/>}></Route>
        </Routes>
      </Router>
    </>
  )
}

export default App
