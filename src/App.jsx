import React,{useState} from 'react'

import {BrowserRouter, Routes, Route} from "react-router-dom"


import NavBar from "./components/NavBar.jsx";

import Home from "./pages/Home.jsx"
import Doctors from "./pages/Doctors.jsx"
import BookDoctor from "./pages/BookDoctor.jsx"
import Admin from "./pages/Admin.jsx"


export default function App() 
{

    let [doctors, setDoctors] = useState([
    {
      id: 101,
      name: "Dr. Shubham Jain",
      avatar:
        "https://www.fortishealthcare.com/drupal-data/doctors/dr-shubham--jain-2590.jpg",
      specialization: "Cardiologist",
      rating: 4.5,
      fee: 500,
      availability: "Available",
      experience: 8,
    },
    {
      id: 102,
      name: "Dr. Pankaj Kumar",
      avatar:
        "https://800doctor.com/wp-content/uploads/2026/01/dr-png-hero-section-683x1024.webp",
      specialization: "Neuropsychiatrist",
      rating: 4.7,
      fee: 900,
      availability: "Available",
      experience: 12,
    },
  ]);


  return (
    <BrowserRouter>

      <NavBar />


      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doctors" element={<Doctors doctors={doctors} />} />
        <Route path="/book/:id" element={<BookDoctor doctors={doctors} />} />
        <Route path="/admin" element={<Admin doctors = {doctors} setDoctors = {setDoctors} />} />
      </Routes>

    </BrowserRouter>
  )
}
