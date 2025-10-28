import { useState } from 'react'
import './App.css'
import CompA from './CompA'

function App() {


  //Usestate syntax
  const [comp,setComp] = useState(true)

  const handleSubmit = ()=>{
    setComp(!comp)
  }

  return (
    <div>

    <button onClick={handleSubmit} > {comp ? "Mounting" : "UnMounting" } </button>
    {comp && <CompA  /> }

    

    </div>
    
  )
}


export default App
