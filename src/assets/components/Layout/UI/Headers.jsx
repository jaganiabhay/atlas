import React from 'react'
import { NavLink } from 'react-router-dom'

const Headers = () => {
  return (
    <header>
        <div className="container">
            <div classname="grid navbar-grid">
              <div className="Logo">
                <NavLink to="/">
                <h1>WorldAtlas</h1>
                </NavLink>


                <nav>
                  <ul>
                    <li>
                      <NavLink to="/">Home</NavLink>
                    </li>
                    <li>
                      <NavLink to="/about">About</NavLink>
                    </li>
                    <li>
                      <NavLink to="/country">Country</NavLink>
                    </li>
                    <li>
                      <NavLink to="/contact">Contact</NavLink>
                    </li>
                    <li>
                      <NavLink to="/">Home</NavLink>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
        </div>
    </header>
  )
}

export default Headers
