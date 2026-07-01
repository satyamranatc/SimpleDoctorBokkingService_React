import React from 'react'

import {BrowserRouter, Routes, Route} from "react-router-dom"


import NavBar from "./components/NavBar.jsx";
import Home from "./Home.jsx"
import Doctors from "./Doctors.jsx"
import BookDoctor from "./BookDoctor.jsx"
import About from "./About.jsx"

export default function App() 
{
  return (
    <BrowserRouter>

      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/book/:id" element={<BookDoctor />} />
        <Route path="/about" element={<About />} />
      </Routes>

    </BrowserRouter>
  )
}
