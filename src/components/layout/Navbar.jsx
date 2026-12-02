import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import BrandMark from "../ui/BrandMark";
import AppButton from "../ui/AppButton";
import { navLinks } from "../../data/navLinks";
import { siteInfo } from "../../data/siteInfo";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar navbar-expand-lg bg-body sticky-top shadow-sm">
      <div className="container">
        <Link to="/" className="navbar-brand d-flex align-items-center gap-2 fw-bold" onClick={closeMenu}>
          <BrandMark size={34} />
          <span>{siteInfo.brandName}</span>
        </Link>

        <button
          type="button"
          className="navbar-toggler"
          aria-controls="main-navigation"
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
          onClick={() => setIsOpen((previous) => !previous)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div id="main-navigation" className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}>
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center">
            {navLinks.map((link) => (
              <li className="nav-item" key={link.id}>
                <NavLink
                  to={link.path}
                  end={link.path === "/"}
                  className={({ isActive }) => `nav-link ${isActive ? "active fw-bold" : ""}`}
                  onClick={closeMenu}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <AppButton to="/order" className="ms-lg-3 mt-2 mt-lg-0" onClick={closeMenu}>
            Order now
          </AppButton>
        </div>
      </div>
    </nav>
  );
}