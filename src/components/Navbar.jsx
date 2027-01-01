
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import "./Navbar.css";

const navigation = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Our Community", path: "/community" },
  { name: "Contact Us", path: "/contact" },
  { name: "Raahi Wall", path: "/raahi-wall" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-container">

        
{/* Brand Logo */}
<Link to="/" className="navbar-logo" onClick={closeMenu}>
  <img
    src="/images/logo.png"
    alt="BEPARWAH RAAHI Logo"
    className="navbar-logo-image"
  />

  <span className="logo-name">
    BEPARWAH
    <span>RAAHI</span>
  </span>
</Link>


        {/* Desktop Navigation */}
        <nav className={`navbar-links ${menuOpen ? "active" : ""}`}>
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive ? "nav-link active-link" : "nav-link"
              }
            >
              {item.name}
            </NavLink>
          ))}

          <Link
            to="/contact"
            className="mobile-travel-btn"
            onClick={closeMenu}
          >
            Let's Travel <ArrowUpRight size={18} />
          </Link>
        </nav>

        {/* Desktop CTA */}
        <Link to="/contact" className="navbar-cta">
          Let's Travel
          <ArrowUpRight size={18} />
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>
    </header>
  );
}
