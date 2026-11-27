
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Work", "#work"],
    ["Expertise", "#expertise"],
    ["About", "#about"],
    ["Contact", "#contact"],
  ];

  return (
    <nav className="navbar">
      <a href="#home" className="nav-logo">
        IL<span>.</span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? "CLOSE" : "MENU"}
      </button>

      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        {links.map(([label, href]) => (
          <a key={label} href={href} onClick={() => setMenuOpen(false)}>
            {label}
          </a>
        ))}
      </div>

      <div className="nav-availability">
        <span className="status-dot" />
        Available for opportunities
      </div>
    </nav>
  );
}
