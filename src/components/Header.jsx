import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="bg-gray-900 text-white p-4">
      <nav className="flex gap-6" >
        
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/work">Work</Link></li>
          <li><Link to="/resume">Resume</Link></li>
    
      </nav>
    </header>
  )
}

export default Header
