import { useState } from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import FlightTrack from './pages/FlightTrack'
import Navbar from './components/Navbar'

function App() {
  

  return (
    <>
      <Navbar />
      <main className='main-content'>
        <Routes>
          <Route path='/' element={<FlightTrack/>}/>
        </Routes>
      </main>

    </>
  )
}

export default App
