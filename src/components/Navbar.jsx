import { useState } from "react";

// List of nav links — used with map() so we don't repeat <a> tags by hand
const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

function Navbar() {
  // Tracks whether the mobile menu is open or closed
  const [menuOpen, setMenuOpen] = useState(false);

  // Scrolls smoothly to a section and closes the mobile menu
  const handleLinkClick = (id) => (event) => {
    event.preventDefault();
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        <a href="#home" className="navbar-logo" onClick={handleLinkClick("home")}>
          Simi<span>.</span>
        </a>

        {/* Hamburger button - only visible on mobile via CSS */}
        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={menuOpen ? "navbar-links open" : "navbar-links"}>
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} onClick={handleLinkClick(link.id)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

export default Navbar;
