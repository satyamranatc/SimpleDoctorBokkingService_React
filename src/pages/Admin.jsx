import React from "react";

export default function Admin({doctors, setDoctors}) {

  function handleSubmit(e) 
  {
    e.preventDefault();
    let data = {

      name: e.target[0].value,
      avatar: e.target[1].value,
      specialization: e.target[2].value,
      rating: e.target[3].value,
      fee: e.target[4].value,
      availability: e.target[5].value,
      experience: e.target[6].value,
    };
      console.log(data)

    data.id = doctors.length + 1 + 100;
      setDoctors([...doctors,data]);
    }
  

  return (
    <div>
      <center>
        <h1>Admin Pannel</h1>
      </center>

      <div id="AdminForm">
        <form onSubmit = {handleSubmit} >
          <div>
            <p>Type The Name of Doctor: </p>
            <input type="text" placeholder="Dr. Shubham Jain" />
          </div>

          <div>
            <p>Type The Avatar of Doctor: </p>
            <input
              type="text"
              placeholder="https://www.fortishealthcare.com/drupal-data/doctors/dr-shubham--jain-2590.jpg"
            />
          </div>

          <div>
            <p>Type The Specialization of Doctor: </p>
            <input type="text" placeholder="Cardiologist" />
          </div>

          <div>
            <p>Type The Rating of Doctor: </p>
            <input type="text" placeholder="4.5" />
          </div>

          <div>
            <p>Type The Fee of Doctor: </p>
            <input type="text" placeholder="500" />
          </div>

          <div>
            <p>Type The Availability of Doctor: </p>
            <select>
              <option>Available</option>
              <option>Not Available</option>
            </select>
          </div>

          <div>
            <p>Type The Experience of Doctor: </p>
            <input type="text" placeholder="8" />
          </div>

          <button>Submit</button>
        </form>
      </div>
    </div>
  );
}
