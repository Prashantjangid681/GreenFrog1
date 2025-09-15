import { useState } from 'react'
import './App.css'
import Page1 from './Components/Page1'
import Navbar from './Components/Navbar'
import GridSection from './Components/GridSection'
import Card from './Components/Card'
import Ratings from './Components/Ratings'
import Card2 from './Components/Card2'
import FAQ from './Components/FAQ'
import Tips from './Components/Tips'
import FinalPAge from './Components/FinalPAge'


function App() {
  const [count, setCount] = useState(0)

  return (
    <div className=''>
      
    <Navbar />
    <Page1 />
    <GridSection />
    <Card />
    <Ratings />
    <Card2 />
    <FAQ />
    <Tips />
    <FinalPAge />

    </div>
  )
}

export default App
