import './Sidebar.css'

export default function Sidebar() {
  return (
    <div className='sidebar'>
      <div className="sidebarItem">
        <span className="sidebarTitle">Title</span>
        <img src="" alt="" />
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
      </div>
      <div className="sidebarItem">
        <ul className="sidebarList">
        <span className="sidebarTitle">Categories</span>
        <li className="sidebarListItem">Tech news</li>
        <li className="sidebarListItem">Tech news</li>
        <li className="sidebarListItem">Tech news</li>
        <li className="sidebarListItem">Tech news</li>
        <li className="sidebarListItem">Tech news</li>
        <li className="sidebarListItem">Tech news</li>
        </ul>
      </div>

      <div className="sidebarItem">
        <span className="sidebarTitle">Follow us</span>
        <div className="sidebarSocial">
          <i className="sidebarIcons"></i>
          <i className="sidebarIcons"></i>
          <i className="sidebarIcons"></i>
          <i className="sidebarIcons"></i>
        </div>
      </div>
    </div>
  )
}
