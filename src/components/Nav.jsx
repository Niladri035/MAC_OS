import React from 'react'
import './nav.scss'
import DateTime from './DateTime.jsx'

const Nav = () => {
  return (
    <nav>
        <div className="left">
            <img src="./navbar-icon/apple.svg" alt="" srcset="" />

        
        <div className="nav-item">
            <p>Niladri Santra</p>
        </div>
        <div className="nav-item">
            <p>File</p>
        </div>
        <div className="nav-item">
            <p>Window</p>
        </div>
        <div className="nav-item">
            <p>Terminal</p>
        </div>
        </div>
        <div className="right">
            <img src="./navbar-icon/wifi.svg" alt="" srcset="" />


            <div className="nav-item">
            <DateTime/>
        </div>
        </div>
    </nav>
  )
}

export default Nav