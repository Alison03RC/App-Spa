import React from "react";
import { Link } from "react-router-dom";

function Navbar({ current }) {
  return (
    <nav id="navbar">
      <div className="container">
        <h1 className="logo">
          <Link to="/">SPA Zahara</Link>
        </h1>
        <ul>
          <li>
            <Link className={current === "inicio" ? "current" : ""} to="/">
              Inicio
            </Link>
          </li>
          <li>
            <Link
              className={current === "empresa" ? "current" : ""}
              to="/empresa"
            >
              Empresa
            </Link>
          </li>
          <li>
            <Link
              className={current === "contacto" ? "current" : ""}
              to="/contacto"
            >
              Contacto
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
