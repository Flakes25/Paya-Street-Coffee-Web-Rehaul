import { Link } from "react-router-dom";
import BrandMark from "../ui/BrandMark";
import { navLinks } from "../../data/navLinks";
import { branches } from "../../data/branches";
import { siteInfo, socialLinks } from "../../data/siteInfo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-light pt-5 pb-3 mt-5">
      <div className="container">
        <div className="row g-4">
          <div className="col-12 col-md-6 col-lg-4">
            <div className="d-flex align-items-center gap-2 mb-3">
              <BrandMark size={40} />
              <span className="h5 mb-0">{siteInfo.brandName}</span>
            </div>
            <p className="text-light-emphasis small">{siteInfo.shortDescription}</p>
            <ul className="list-inline mb-0">
              {socialLinks.map((social) => (
                <li className="list-inline-item" key={social.id}>
                  <a
                    href={social.url}
                    className="link-light link-underline-opacity-0 link-underline-opacity-100-hover"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-6 col-lg-2">
            <h2 className="h6 text-uppercase">Explore</h2>
            <ul className="list-unstyled small mb-0">
              {navLinks.map((link) => (
                <li key={link.id} className="mb-1">
                  <Link to={link.path} className="link-light link-underline-opacity-0 link-underline-opacity-100-hover">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-6 col-lg-3">
            <h2 className="h6 text-uppercase">Branches</h2>
            <ul className="list-unstyled small mb-0">
              {branches.map((branch) => (
                <li key={branch.id} className="mb-1">
                  {branch.name}, {branch.city}
                </li>
              ))}
            </ul>
          </div>

          <div className="col-12 col-lg-3">
            <h2 className="h6 text-uppercase">Say hello</h2>
            <p className="small mb-1">{siteInfo.contactEmail}</p>
            <p className="small mb-0">{siteInfo.contactPhone}</p>
          </div>
        </div>

        <hr className="border-secondary my-4" />
        <p className="small text-center text-light-emphasis mb-0">
          &copy; {currentYear} {siteInfo.brandName}. Rehaul concept for a school project.
        </p>
      </div>
    </footer>
  );
}