import { useState } from 'react'
import './App.css'
import './components/Bouton'
import Bouton from './components/Bouton'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Bouton forme = "rectangle">Acheter</Bouton>
    <Bouton forme = "rond">dfd</Bouton>
    <Bouton forme = "ovale">Acheter</Bouton>
    </>
  )
}

export default App
