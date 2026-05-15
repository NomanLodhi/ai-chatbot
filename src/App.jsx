import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Cards from './components/Cards'
import Inputfield from './components/Inputfield'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
{/* <Cards/> */}
<Inputfield/>
    </>
  )
}

export default App
