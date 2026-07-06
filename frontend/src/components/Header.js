import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <header className="site-nav">
      <div className="site-nav-inner">
        <div className="site-brand">JnanaVriksha</div>
        <nav className="site-links">
          <Link to="/">Home</Link>
          <Link to="/portal">Portal</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/departments">Departments</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <div className="site-actions">
          <Link className="site-ghost" to="/login">Login</Link>
          <Link className="site-register" to="/register">Register</Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
