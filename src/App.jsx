import { useState } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'
import { Routes, Route } from 'react-router-dom'


import Header from './components/header/header.jsx'
import Footer from './components/footer/footer.jsx'
import Block from './components/infobox/infobox.jsx'
import About from './pages/about.jsx'
import Education from './pages/education.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>    
    <Header />
      <Routes>
        <Route path="/" element={<About />} />
      </Routes>
      <Routes>
        <Route path="/" element={<Education />} />
      </Routes>
    <Footer />
    </>

  )
}

export default App
