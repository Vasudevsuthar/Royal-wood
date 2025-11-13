import { useState, useEffect } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import "./Header.css";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isContactInView, setIsContactInView] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (path) => {
    if (location.pathname === path) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleContactClick = () => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const contactSection = document.getElementById("contact");
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
    }
    
    closeMenu();
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      if (location.pathname === "/") {
        const contactSection = document.getElementById("contact");
        if (contactSection) {
          const rect = contactSection.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setIsContactInView(true);
          } else {
            setIsContactInView(false);
          }
        }
      } else {
        setIsContactInView(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [location.pathname]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    document.body.style.overflow = isMenuOpen ? "auto" : "hidden";
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    document.body.style.overflow = "auto";
  };

  return (
    <>
      <header className={`header ${isScrolled ? "scrolled" : ""}`}>
        <div className="header-container">
          <Link to="/" className="header-logo" onClick={closeMenu}>
            Raj Furnitures
          </Link>

          <nav className="header-nav">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `nav-link ${isActive && !isContactInView ? "active" : ""}`
              }
              onClick={() => handleNavClick("/")}
            >
              About us
            </NavLink>
           <NavLink
              to="/projects"
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
              onClick={() => handleNavClick("/projects")}
            >
              Projects
            </NavLink>
            <NavLink
              to="/services"
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
              onClick={() => handleNavClick("/services")}
            >
              Services and Prices
            </NavLink>
            <NavLink
              to="/reviews"
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
              onClick={() => handleNavClick("/reviews")}
            >
              Reviews
            </NavLink>
            <button 
              className={`nav-link contact-btn ${isContactInView ? "active" : ""}`} 
              onClick={handleContactClick}
            >
              Contact
            </button>
            <NavLink
              to="/design"
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
              onClick={() => handleNavClick("/design")}
            >
              Inside design system
            </NavLink>
          </nav>

          <button
            className={`mobile-menu-btn ${isMenuOpen ? "open" : ""}`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span className="menu-icon-line"></span>
            <span className="menu-icon-line"></span>
            <span className="menu-icon-line"></span>
          </button>
        </div>
      </header>

      <div className={`mobile-menu-overlay ${isMenuOpen ? "open" : ""}`}>
        <nav className="mobile-nav">
          <Link 
            to="/" 
            className={`mobile-nav-link ${location.pathname === "/" && !isContactInView ? "active" : ""}`} 
            onClick={closeMenu}
          >
            About us
          </Link>
          <Link to="/projects" className="mobile-nav-link" onClick={closeMenu}>
            Projects
          </Link>
          <Link to="/services" className="mobile-nav-link" onClick={closeMenu}>
            Services and Prices
          </Link>
          <Link to="/reviews" className="mobile-nav-link" onClick={closeMenu}>
            Reviews
          </Link>
          <button 
            className={`mobile-nav-link contact-btn ${isContactInView ? "active" : ""}`} 
            onClick={handleContactClick}
          >
            Contact
          </button>
          <Link to="/design" className="mobile-nav-link" onClick={closeMenu}>
            Inside design system
          </Link>
        </nav>
      </div>
    </>
  );
};

export default Header;