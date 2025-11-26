import { useState } from 'react'
import './App.css'
import Header from './components/Header.jsx'
import Mapa from './components/mapa.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

    <Header />
    <Mapa/>
      
    </>
  )
}

export default App
