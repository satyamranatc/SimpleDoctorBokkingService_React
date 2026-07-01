import React,{useState} from 'react'
import { useParams } from 'react-router-dom'

export default function BookDoctor() {
  let { id } = useParams();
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
    let doctorToShow = doctors.filter(doctor => doctor.id == id)[0];
  return (
    <div>
      <center>
        <h1>Book Doctor</h1>
        <h2>{doctorToShow.name}</h2>
        <img src={doctorToShow.avatar} alt="" />
        <p>{doctorToShow.specialization}</p>
        <p>{doctorToShow.rating}</p>
        <p>{doctorToShow.fee}</p>
        <p>{doctorToShow.availability}</p>
        <p>{doctorToShow.experience}</p>
      </center>
    </div>
  )
}
