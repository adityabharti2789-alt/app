import { Link, useLocation } from 'react-router-dom';
import { Cpu, LogIn, LogOut } from 'lucide-react';

export default function Navbar({ isLoggedIn, onLogout }) {
  const location = useLocation();

  return (
    <nav className="navbar glass">
      <Link to="/" className="nav-brand">
        <Cpu size={28} color="var(--primary-color)" />
        ElectroTech
      </Link>
      
      <div className="nav-links">
        <Link 
          to="/" 
          className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
        >
          Products
        </Link>
        
        {isLoggedIn ? (
          <button onClick={onLogout} className="btn btn-outline">
            <LogOut size={18} />
            Logout
          </button>
        ) : (
          <Link to="/login" className="btn btn-primary">
            <LogIn size={18} />
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}
