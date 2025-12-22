import { useState } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'
import { Routes, Route } from 'react-router-dom'


import Header from './components/header/header.jsx'
import Footer from './components/footer/footer.jsx'
import About from './pages/about.jsx'
import Education from './pages/education.jsx'
import Sell from './pages/sell.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>    
    <Header />
      <Routes>
        <Route path="/" element={<About />} />
        <Route path="/education" element={<Education />} />
        <Route path="/sell" element={<Sell />} />
      </Routes>
    <Footer />
    </>

  )
}

export default App
