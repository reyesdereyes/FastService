import React from 'react';

const Header = () => {
  return (
    <>
      <nav className="navbar navbar-expand-md navbar-light bg-white shadow sticky-top">
        <div className="container-fluid">
          
          <a className="navbar-brand d-flex align-items-center me-auto" href="#">
            <svg style={{ width: '2rem', height: '2rem', color: '#198754' }} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.828 0l-4.243-4.243m10.121-6.121a5 5 0 00-7.071 0l-1.414 1.414m12.728 0l-1.414-1.414a5 5 0 00-7.071 0m0 0l-4.243-4.243a1.998 1.998 0 00-2.828 0l-4.243 4.243"/>
            </svg>
            <span className="ms-2 fw-bold text-dark fs-5">GeoApp</span>
          </a>

          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNav" 
            aria-controls="navbarNav" 
            aria-expanded="false" 
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto mb-2 mb-md-0 d-flex align-items-center">
              
              <li className="nav-item me-md-4">
                <a className="nav-link text-secondary fw-semibold" href="#">Mapa Principal</a>
              </li>
              
              <li className="nav-item me-md-4">
                <a className="nav-link text-secondary fw-semibold" href="#">Acerca de OSM</a>
              </li>
              
              <li className="nav-item">
                <button className="btn btn-success shadow-sm d-flex align-items-center my-2 my-md-0">
                  <svg style={{ width: '1.25rem', height: '1.25rem', marginRight: '0.25rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v2a3 3 0 11-6 0v-2m6 0H9"></path>
                  </svg>
                  Alertas
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Header;