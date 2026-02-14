import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logo from '../assets/images/ausatlogo.jpeg';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Tech Stack', path: '/tech-stack' },
    { name: 'Careers', path: '/careers' },
  ];

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      zIndex: 1000,
      backgroundColor: 'var(--bg-white)',
      borderBottom: '1px solid var(--border)',
      boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
    }}>
      <div className="container" style={{
        height: '80px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        {/* Logo */}
        <Link to="/" className="logo-container" style={{ textDecoration: 'none' }}>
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
        <div style={{ display: 'none', gap: '32px', alignItems: 'center' }}>
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              style={({ isActive }) => ({
                color: isActive ? 'var(--primary)' : 'var(--text-body)',
                textDecoration: 'none',
                fontWeight: 500,
                fontSize: '15px',
                transition: 'color 0.2s ease'
              })}
            >
              {link.name}
            </NavLink>
          ))}
          <Link to="/contact" className="btn-primary">Get Started</Link>
        </div>

        {/* Mobile Toggle */}
        <div style={{ display: 'block' }}>
          <button
            onClick={() => setIsOpen(!isOpen)}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-dark)',
              cursor: 'pointer'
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
            gap: '24px',
            borderTop: '1px solid var(--border)',
            borderBottom: '1px solid var(--border)',
            position: 'absolute',
            width: '100%',
            left: 0,
            boxShadow: '0 10px 30px rgba(0,0,0,0.05)'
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
                fontSize: '1.1rem',
                fontWeight: 600
              }}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/contact" className="btn-primary" style={{ textAlign: 'center' }} onClick={() => setIsOpen(false)}>Get Started</Link>
        </div>
      )}

      {/* Media query */}
      <style>{`
        @media (min-width: 900px) {
          nav div:nth-child(2) { display: flex !important; }
          nav div:nth-child(3) { display: none !important; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
