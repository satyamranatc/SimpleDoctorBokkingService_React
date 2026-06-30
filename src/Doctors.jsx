import React, { useState } from "react";
import {Link} from "react-router-dom"

export default function Doctors() {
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
    <div>
      <center>
        <h1>Doctors</h1>
      </center>

      <div className="doctorContainer">
        {doctors.map((doctor) => {
          return (
            <div className="doctorCard">
              <img src={doctor.avatar} alt="" />
              <div className="doctorCardInfo">
                <h2>{doctor.name}</h2>

                <p className="specialization">{doctor.specialization}</p>

                <p className="rating">⭐ {doctor.rating}</p>

                <p className="fee">₹ {doctor.fee}</p>

                <p className="available">{doctor.availability}</p>

                <p className="experience">
                  {doctor.experience} Years Experience
                </p>

                <Link to = {`/book/${doctor.id}`} ><button className="bookBtn">Book Appointment</button></Link>

              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
