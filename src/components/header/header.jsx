import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./header.css";
import logo from "../../assets/imgs/logo2.png";


function HeaderBlock() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header id="header" className="header">
      <img src={logo} className="logo" alt="logo" />

      <button
        className="burger"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>

      <nav className={`nav ${menuOpen ? "open" : ""}`}>
        <ul className="pages">
          <li className="button">
            <Link to="/" onClick={closeMenu}>
              О художнице
            </Link>
          </li>

          <li className="button">
            <Link to="/education" onClick={closeMenu}>
              Обучение
            </Link>
          </li>

          <li className="button">
            <Link to="/sell" onClick={closeMenu}>
              Продажа работ
            </Link>
          </li>
        </ul>
      </nav>

      <button className="consult">консультация</button>
    </header>
  );
}

export default HeaderBlock;