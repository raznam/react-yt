import React from "react"
import Card from './components/card'
import Navbar from "./components/navbar"

/*
const App =()=>{
  return(
    <div>
    <div className="card">
      <h1>Md Sahil</h1>
      <p>This is a paragrph</p>
    </div>
    </div>
  )
}
*/

const App =()=>{
  return(
    <div>
      <Navbar/>
      <Card />
    </div>
  )
}

export default App
