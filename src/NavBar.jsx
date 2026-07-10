import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">
            Houseboat App
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavAltMarkup"
            aria-controls="navbarNavAltMarkup"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
            <div className="navbar-nav">
              <Link className="nav-link" to="/add">
                Add Houseboat
              </Link>

              <Link className="nav-link" to="/search">
                Search Houseboat
              </Link>

              <Link className="nav-link" to="/delete">
                Delete Houseboat
              </Link>

              <Link className="nav-link" to="/view">
                View Houseboat
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </div>
  )
}

export default NavBar