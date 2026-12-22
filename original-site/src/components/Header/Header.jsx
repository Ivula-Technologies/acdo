"use client"

import { useState } from "react"
import "./Header.css"

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <a href="/" className="logo">
            <img src="images/logo.jpg" alt="ACDO West Kenya Logo" className="logo-image" />
          </a>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            <a href="#about" className="nav-link">
              About
            </a>
            <a href="#focus-areas" className="nav-link">
              Focus Areas
            </a>
            <a href="#team" className="nav-link">
              Our Team
            </a>
            <a href="#contact" className="nav-link">
              Contact
            </a>
            <a href="#donate" className="donate-btn">
              Donate
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Toggle menu">
            {isMenuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="mobile-nav">
            <a href="#about" className="nav-link" onClick={toggleMenu}>
              About
            </a>
            <a href="#focus-areas" className="nav-link" onClick={toggleMenu}>
              Focus Areas
            </a>
            <a href="#team" className="nav-link" onClick={toggleMenu}>
              Our Team
            </a>
            <a href="#contact" className="nav-link" onClick={toggleMenu}>
              Contact
            </a>
            <a href="#donate" className="donate-btn" onClick={toggleMenu}>
              Donate
            </a>
          </nav>
        )}
      </div>
    </header>
  )
}

export default Header
