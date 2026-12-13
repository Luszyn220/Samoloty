import { useState } from 'react';

export default function Header({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header-container">
        <a href="#hero" className="logo">
          Samoloty
        </a>
        <button
          className={`menu-toggle ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Przełącz menu nawigacji"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
        <nav className={`nav ${menuOpen ? 'active' : ''}`}>
          <ul className="nav-list">
            <li>
              <a href="#konstrukcje" className="nav-link" onClick={handleLinkClick}>
                Konstrukcje
              </a>
            </li>
            <li>
              <a href="#porownanie" className="nav-link" onClick={handleLinkClick}>
                Porównanie
              </a>
            </li>
            <li>
           <a href="#kalkulator" className="nav-link" onClick={handleLinkClick}>
             Kalkulator
           </a>
         </li>
            <li>
              <a href="#quiz" className="nav-link" onClick={handleLinkClick}>
                Quiz
              </a>
            </li>
            <li>
              <a href="#kontakt" className="nav-link" onClick={handleLinkClick}>
                Kontakt
              </a>
            </li>
          </ul>
          <button
            onClick={onToggleTheme}
            className="theme-btn"
            aria-label="Zmień motyw"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </nav>
      </div>
    </header>
  );
}