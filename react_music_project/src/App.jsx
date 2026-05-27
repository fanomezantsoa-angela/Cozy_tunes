import { useState } from 'react'
import './App.css'
import Navlink from './Components/Navlink'

function App() {



  return (

    <div className="div_container">
      <div>

        <svg width="60" height="60" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">

          <circle cx="100" cy="100" r="90" fill="#fbba72ff" />


          <path d="M100 40
           C140 40, 160 80, 120 110
           C90 130, 110 160, 140 150"
            stroke="#ca5310ff"
            stroke-width="12"
            fill="none"
            stroke-linecap="round" />

          <path d="M80 70 L80 130
           A15 15 0 1 0 95 130
           L95 85 L130 75 L130 115
           A15 15 0 1 0 145 115
           L145 60 Z"
            fill="#8f250cff" />


          <circle cx="150" cy="55" r="10" fill="#691e06ff" />
        </svg>

      </div>

      <section className='link_container'>

        <Navlink to="/">Home</Navlink>
        <Navlink to="/about">Playlist</Navlink>
        <Navlink to="/contact">Contact</Navlink>
<Navlink to="/contact">Favorite</Navlink>

      </section>

      <div className='sign_up_button'>

        Sign up
      </div>


    </div>

  )
}

export default App
