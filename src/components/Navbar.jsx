import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate('/');
  };

  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="brand" onClick={close}>
          <span className="brand-mark">{'</>'}</span> React Blog
        </NavLink>

        <button
          className="menu-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          ☰
        </button>

        <nav className={`nav-links ${open ? 'open' : ''}`}>
          <NavLink to="/" end onClick={close}>Home</NavLink>
          <NavLink to="/posts" onClick={close}>Blog Posts</NavLink>
          {isAuthenticated && <NavLink to="/profile" onClick={close}>My Account</NavLink>}

          {isAuthenticated ? (
            <div className="nav-user">
              <span className="user-chip" title={`Logged in as ${user.username}`}>
                <span className="avatar">{user.username[0].toUpperCase()}</span>
                {user.username}
              </span>
              <button className="btn-nav btn-logout" onClick={handleLogout}>Logout</button>
            </div>
          ) : (
            <NavLink to="/login" className="btn-nav btn-login" onClick={close}>Login</NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
