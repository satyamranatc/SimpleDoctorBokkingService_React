import React from 'react'
import { Link } from 'react-router-dom'

export default function NavBar() {
  return (
    <nav>
        <h2>React Project</h2>
        <ul>
            <li><Link to = {"/"}>Home</Link></li>
            <li><Link to = {"/doctors"}>Doctors</Link></li>
            <li><Link to = {"/admin"}>Admin</Link></li>
        </ul>
    </nav>
  )
}
