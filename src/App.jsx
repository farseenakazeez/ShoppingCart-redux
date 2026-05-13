import { useState } from 'react'
import './App.css'
import   AllRoutes from "./Routes/AllRoutes.jsx"
import {Header} from "./Components/Header.jsx"

function App() {
  

  return (
    <>
    <div className='App'>
      <Header/>
      <AllRoutes/>


    </div>
     
       
    </>
  )
}

export default App;
