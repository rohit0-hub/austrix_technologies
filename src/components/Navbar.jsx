import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logo from '../assets/images/ausatlogo.jpeg';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Work', path: '/work' },
    { name: 'Services', path: '/services' },
    { name: 'Tech Stack', path: '/tech-stack' },
    { name: 'About', path: '/about' },
    { name: 'Careers', path: '/careers' },
  ];

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      zIndex: 1000,
      backgroundColor: 'rgba(250, 250, 248, 0.94)',
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border)',
    }}>
      <div className="container" style={{
        height: '80px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        {/* Logo */}
        <Link to="/" className="logo-container" style={{ textDecoration: 'none' }} onClick={() => setIsOpen(false)}>
          <img
            src={logo}
            alt="Austrix Innovations"
            className="logo-image"
          />
          <div className="logo-text-block">
            <div className="logo-company-name">
              Austrix Innovations
            </div>
            <div className="logo-tagline">
              Brilliance in Every Build
            </div>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="nav-desktop">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              style={({ isActive }) => ({
                color: isActive ? 'var(--primary)' : 'var(--text-body)',
                textDecoration: 'none',
                fontWeight: isActive ? 600 : 500,
                fontSize: '15px',
                transition: 'color 0.2s ease'
              })}
            >
              {link.name}
            </NavLink>
          ))}
          <Link to="/contact" className="btn-primary" style={{ padding: '10px 22px', fontSize: '14px' }}>
            Get Estimate
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="nav-mobile-toggle">
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-dark)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '6px'
            }}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          style={{
            background: 'var(--bg-white)',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
            borderTop: '1px solid var(--border)',
            borderBottom: '1px solid var(--border)',
            position: 'absolute',
            width: '100%',
            left: 0,
            boxShadow: 'var(--shadow-md)'
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              style={{
                color: 'var(--text-dark)',
                textDecoration: 'none',
                fontSize: '1.05rem',
                fontWeight: 600
              }}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            className="btn-primary"
            style={{ width: '100%' }}
            onClick={() => setIsOpen(false)}
          >
            Get Estimate
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
