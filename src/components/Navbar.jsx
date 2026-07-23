import "../styles/Navbar.css";
import { useState } from "react";
import { FaBars, FaTimes, FaMoon } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", link: "#home" },
    { name: "Education", link: "#education" },
    { name: "Skills", link: "#skills" },
    { name: "Projects", link: "#projects" },
    { name: "Achievements", link: "#achievements" },
    { name: "Contact", link: "#contact" },
  ];

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header className="navbar">
        {/* Logo */}
        <a href="#home" className="logo">
          <span>D</span>arshan.
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <ul className="nav-links">
            {navLinks.map((item) => (
              <li key={item.name}>
                <a href={item.link}>{item.name}</a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Side Icons */}
        <div className="nav-right">
          {/* Theme Button (Functionality later) */}
          <button className="theme-btn">
            <FaMoon />
          </button>

          {/* Hamburger */}
          <button
            className="menu-btn"
            onClick={() => setMenuOpen(true)}
          >
            <FaBars />
          </button>
        </div>
      </header>

      {/* Overlay */}
      <div
        className={
          menuOpen ? "menu-overlay active" : "menu-overlay"
        }
        onClick={closeMenu}
      ></div>

      {/* Mobile Menu */}
      <div
        className={
          menuOpen ? "mobile-menu active" : "mobile-menu"
        }
      >
        <div className="mobile-top">

          <div className="logo">
            <span>D</span>arshan.
          </div>

          <button
            className="close-btn"
            onClick={closeMenu}
          >
            <FaTimes />
          </button>

        </div>

        <ul>
          {navLinks.map((item) => (
            <li key={item.name}>
              <a
                href={item.link}
                onClick={closeMenu}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default Navbar;