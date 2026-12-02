import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, Sun, Moon, User, Settings, LogOut } from 'lucide-react';
import './Header.css';

function Header({ darkMode, setDarkMode, globalSearch, setGlobalSearch }) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const menuRef = useRef(null);

  // Close profile dropdown when clicking anywhere outside menuRef
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Update search text and jump to /applications if typing from another page
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setGlobalSearch(value);

    if (value.trim() !== '' && location.pathname !== '/applications') {
      navigate('/applications');
    }
  };

  return (
    <header className="top-header">
      {/* Global Search Bar */}
      <div className="header-search">
        <Search size={18} className="search-icon" />
        <input
          id="global-search"
          name="globalSearch"
          type="text"
          placeholder="Search applications..."
          value={globalSearch}
          onChange={handleSearchChange}
        />
      </div>

      {/* Right Actions: Theme Toggle & Avatar Dropdown */}
      <div className="header-actions">
        <button
          className="theme-toggle"
          onClick={() => setDarkMode(!darkMode)}
          title="Toggle Dark Mode"
        >
          <Sun size={16} className={!darkMode ? 'active-sun' : 'muted-icon'} />
          <Moon size={16} className={darkMode ? 'active-moon' : 'muted-icon'} />
        </button>

        {/* Attach menuRef here so clicks on the button OR inside the dropdown count as "inside" */}
        <div className="profile-menu-container" ref={menuRef}>
          <button
            className="user-avatar"
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            title="Account menu"
          >
            U
          </button>

          {isProfileOpen && (
            <div className="profile-dropdown">
              <div className="dropdown-user-info">
                <p className="dropdown-name">User Account</p>
                <p className="dropdown-email">user@example.com</p>
              </div>
              <hr className="dropdown-divider" />
              <button
                className="dropdown-item"
                onClick={() => {
                  setIsProfileOpen(false);
                  navigate('/settings');
                }}
              >
                <User size={15} />
                <span>My Profile</span>
              </button>
              <button
                className="dropdown-item"
                onClick={() => {
                  setIsProfileOpen(false);
                  navigate('/settings');
                }}
              >
                <Settings size={15} />
                <span>Settings</span>
              </button>
              <hr className="dropdown-divider" />
              <button
                className="dropdown-item logout-item"
                onClick={() => setIsProfileOpen(false)}
              >
                <LogOut size={15} />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
