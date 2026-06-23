import React from 'react' 
import './topbar.css'

export default function topbar() {
  return (
    <div>
      <div className='top'>
        <div className="topleft">
          <h1>logo</h1>
        </div>
        <div className="topcenter">
          <ul className="topleft">
            <li>Home</li>
            <li>Home</li>
            <li>Home</li>
            <li>Home</li>
          </ul>
        </div>
        <div className="topright">
          <img className='topImg' src="" alt="" />
          <i class="fa fa-search" aria-hidden="true"></i>
        </div>
      </div>
    </div>
  )
}
