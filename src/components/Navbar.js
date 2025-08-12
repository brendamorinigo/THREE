import React from "react";
import { Link, NavLink } from "react-router-dom";
import NewCategory from "./LinkCategorias"; // path de newcategory
import CartWidgets from "./CartWidgets";

const LINKS = [
  { name: "Coleccion", url: "/categoria/Coleccion", id: 1 },
  { name: "Cortantes", url: "/categoria/Cortante", id: 2 },
  { name: "Adornos",   url: "/categoria/Adornos",   id: 3 },
];

function NavBar() {
  return (
    <nav
      className="navbar navbar-expand-sm navbar-dark bg-dark"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold" to="/">
          THREE
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav me-auto mb-2 mb-sm-0">
            <li className="nav-item">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  "nav-link" + (isActive ? " active fw-semibold" : "")
                }
              >
                INICIO
              </NavLink>
            </li>

            {LINKS.map((link) => (
              <li className="nav-item" key={link.id}>
                <NewCategory name={link.name} link={link.url} />
              </li>
            ))}
          </ul>
          <div className="d-flex ms-auto">
            <CartWidgets />
          </div>
        </div>
      </div>
    </nav>
  );
}

export default React.memo(NavBar);