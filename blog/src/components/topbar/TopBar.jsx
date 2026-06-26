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
            <li className='topListItem'>Home</li>
            <li className='topListItem'>Home</li>
            <li className='topListItem'>Home</li>
            <li className='topListItem'>Home</li>
          </ul>
        </div>
        <div className="topright">
          <img className='topImg' src="" alt="" />
          <i className='searchIcon' class="fa-solid fa-magnifying-glass"></i>
        </div>
      </div>
    </div>
  )
}
