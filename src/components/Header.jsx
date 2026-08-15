import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import './Header.css';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="header container">
      <a href="#" className="logo">
        Juiceland
      </a>

      <nav className={`nav-menu ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
        <a href="#customer" onClick={() => setIsMobileMenuOpen(false)}>Customer</a>
        <a href="#how-it-works" onClick={() => setIsMobileMenuOpen(false)}>How it Work</a>
        <a href="#testimonials" onClick={() => setIsMobileMenuOpen(false)}>Testimonials</a>
        <a href="#pricing" onClick={() => setIsMobileMenuOpen(false)}>Pricing</a>
        <a href="#faq" onClick={() => setIsMobileMenuOpen(false)}>FAQ</a>
      </nav>

      <div className="header-right">
        <div className="header-badge">
          <span>+42 Types of Juice & Tea</span>
        </div>
        
        <button 
          className="mobile-menu-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}
