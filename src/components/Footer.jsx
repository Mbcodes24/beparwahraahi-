import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./Footer.css";

// Use the same logo source and links as your Navbar
const LOGO = "/logo.png";
const INSTAGRAM = "https://instagram.com/";

export default function Footer() {
  return (
    <footer className="br-footer">
      <div className="br-grid">
        <div className="br-brand">
          <Link to="/" className="br-logo">
            <img src= "/images/logo.png" alt="" width="42" height="42" />
            <span>BEPARWAH<em>RAAHI</em></span>
          </Link>
          <p><strong>Travel Freely. Explore Fearlessly.</strong></p>
          <p>New roads. Unknown faces. Unforgettable stories.</p>
          <p className="br-red">Anjaan Raaste, Apne Log.</p>
        </div>

        <nav>
          <h3>EXPLORE</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/community">Our Community</Link>
          <Link to="/contact">Contact Us</Link>
        </nav>

        <div>
          <h3>LET'S CONNECT</h3>
          <p>Have a journey in mind?</p>
          <Link to="/contact">Get in Touch <ArrowUpRight size={15} /></Link>
          <a href="https://www.instagram.com/beparwahraahii?knvt=MzFlazZ1cmdpbGhq
                  target="_blank target="_blank" rel="noreferrer">
            Instagram <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="br-cta">
          <h4>The world is waiting. <span className="br-red">Are you in?</span></h4>
          <Link to="/contact">Let's Travel <ArrowRight size={16} /></Link>
        </div>
      </div>

      <div className="br-bottom">
        <span>© {new Date().getFullYear()} BEPARWAH RAAHI. All rights reserved.</span>
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          Back to top <ArrowUpRight size={14} />
        </button>
      </div>
    </footer>
  );
}