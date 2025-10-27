import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../styles/Dashboard.css';
import { AuthContext } from '../context/AuthContext';

function OwnerMenu({ unreadCount, setUnreadCount }) {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false); 
  const navigate = useNavigate();
  const { logout } = useContext(AuthContext);

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  const handleClick = (path) => {
    setMenuOpen(false);
    navigate(path);
  };

  useEffect(() => {
    if (location.pathname.startsWith('/messages')) {
      setUnreadCount(0);
    }
  }, [location.pathname]);

  return (
    <>
      {/* כפתור פתיחה שמוצג גם כשסגור */}
      <button className="menu-toggle floating" onClick={toggleMenu} aria-label="Toggle menu">
        {menuOpen ? '✕' : '☰'}
      </button>

      {/* תפריט צד */}
      <nav className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        {menuOpen && (
          <div className="dropdown-menu">
            <button onClick={() => handleClick('/owner')}>Home</button>
            <button onClick={() => handleClick('/owner/my-profile')}>My profile</button>
            <button onClick={() => handleClick('/owner/my-parkings')}>My parkings</button>
            <button onClick={() => handleClick('/owner/reservations')}>Reservations</button>
            <button onClick={() => handleClick('/owner/add-parking')}>Add parking</button>
            <button onClick={() => handleClick('/messages')}>
              Messages
              {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
            </button>
            <button onClick={() => { setMenuOpen(false); logout(); }}>Logout</button>
          </div>
        )}
      </nav>

      {/* רקע מטושטש */}
      <div
        className={`menu-overlay ${menuOpen ? 'visible' : ''}`}
        onClick={() => setMenuOpen(false)}
      />
    </>
  );
}

export default OwnerMenu;