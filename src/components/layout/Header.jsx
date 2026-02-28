import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Search, 
  Menu, 
  X, 
  ChevronDown, 
  User, 
  LogOut, 
  FileText, 
  Settings 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { categories } from '../../data/mockData';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const { user, isAuthenticated, isWriter, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
    navigate('/');
  };

  return (
    <header className="header">
      <div className="header-container container">
        {/* Logo */}
        <Link to="/" className="header-logo">
          <span className="logo-text">Inquiro</span>
          <span className="logo-tagline">Africa's Investigative Lens</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="header-nav">
          {/* Categories Dropdown */}
          <div 
            className="nav-dropdown"
            onMouseEnter={() => setIsCategoriesOpen(true)}
            onMouseLeave={() => setIsCategoriesOpen(false)}
          >
            <button className="nav-link">
              Categories <ChevronDown size={16} />
            </button>
            {isCategoriesOpen && (
              <div className="dropdown-menu">
                {categories.map(category => (
                  <Link 
                    key={category.id}
                    to={`/category/${category.slug}`}
                    className="dropdown-item"
                    onClick={() => setIsCategoriesOpen(false)}
                  >
                    <span className="dropdown-item-name">{category.name}</span>
                    <span className="dropdown-item-count">{category.count}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link to="/category/politics" className="nav-link">Politics</Link>
          <Link to="/category/business-economy" className="nav-link">Business</Link>
          <Link to="/category/education-youth" className="nav-link">Education</Link>
        </nav>

        {/* Right Side Actions */}
        <div className="header-actions">
          {/* Search */}
          <button 
            className="header-icon-btn"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            aria-label="Search"
          >
            <Search size={20} />
          </button>

          {/* User Menu / Auth */}
          {isAuthenticated ? (
            <div className="user-menu-wrapper">
              <button 
                className="user-avatar-btn"
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              >
                <img 
                  src={user.avatar} 
                  alt={user.name}
                  className="user-avatar"
                />
              </button>
              {isUserMenuOpen && (
                <div className="user-dropdown">
                  <div className="user-dropdown-header">
                    <img src={user.avatar} alt={user.name} className="user-dropdown-avatar" />
                    <div>
                      <p className="user-dropdown-name">{user.name}</p>
                      <p className="user-dropdown-role">{user.role}</p>
                    </div>
                  </div>
                  <div className="user-dropdown-divider" />
                  {isWriter && (
                    <Link 
                      to="/writer/dashboard" 
                      className="user-dropdown-item"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      <FileText size={16} />
                      Writer Dashboard
                    </Link>
                  )}
                  {isAdmin && (
                    <Link 
                      to="/admin/dashboard" 
                      className="user-dropdown-item"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      <Settings size={16} />
                      Admin Dashboard
                    </Link>
                  )}
                  <Link 
                    to="/profile" 
                    className="user-dropdown-item"
                    onClick={() => setIsUserMenuOpen(false)}
                  >
                    <User size={16} />
                    Profile
                  </Link>
                  <button 
                    className="user-dropdown-item logout"
                    onClick={handleLogout}
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn btn-outline btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Search Overlay */}
      {isSearchOpen && (
        <div className="search-overlay">
          <div className="container">
            <form onSubmit={handleSearch} className="search-form">
              <Search size={20} className="search-icon" />
              <input
                type="text"
                placeholder="Search articles, topics, writers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
                className="search-input"
              />
              <button type="button" onClick={() => setIsSearchOpen(false)} className="search-close">
                <X size={20} />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="mobile-menu">
          <nav className="mobile-nav">
            <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <div className="mobile-nav-section">
              <span className="mobile-nav-title">Categories</span>
              {categories.map(category => (
                <Link 
                  key={category.id}
                  to={`/category/${category.slug}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {category.name}
                </Link>
              ))}
            </div>
            {!isAuthenticated && (
              <div className="mobile-auth">
                <Link to="/login" className="btn btn-outline" onClick={() => setIsMenuOpen(false)}>
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary" onClick={() => setIsMenuOpen(false)}>
                  Register
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
