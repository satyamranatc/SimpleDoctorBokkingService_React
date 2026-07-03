import React, { useState } from "react";
import { useParams } from "react-router-dom";

export default function BookDoctor({ doctors }) {
  let { id } = useParams();
  id = parseInt(id);
  


  let doctorToShow = doctors.filter((doctor) => doctor.id === id)[0];
  return (
    <div className="book-container">
      <div className="book-card">
        <h1>Book Doctor</h1>

        <h2>{doctorToShow.name}</h2>

        <img src={doctorToShow.avatar} alt={doctorToShow.name} />

        <div className="info">
          <p>
            <strong>Specialization:</strong> {doctorToShow.specialization}
          </p>
          <p>
            <strong>Rating:</strong> ⭐ {doctorToShow.rating}
          </p>
          <p>
            <strong>Consultation Fee:</strong> ₹{doctorToShow.fee}
          </p>
          <p>
            <strong>Availability:</strong> {doctorToShow.availability}
          </p>
          <p>
            <strong>Experience:</strong> {doctorToShow.experience} years
          </p>
        </div>

        <button className="book-btn">Book Appointment</button>
      </div>
    </div>
  );
}
