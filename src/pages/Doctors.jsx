import React, { useState } from "react";
import {Link} from "react-router-dom"

export default function Doctors({ doctors }) {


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
