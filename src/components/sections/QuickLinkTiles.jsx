import { Link } from "react-router-dom";
import PlaceholderArt from "../ui/PlaceholderArt";
import SectionHeading from "../ui/SectionHeading";
import { quickLinks } from "../../data/quickLinks";

export default function QuickLinkTiles() {
  return (
    <section className="container py-5">
      <SectionHeading eyebrow="Explore" title="More than just coffee" />
      <div className="row g-3 g-md-4">
        {quickLinks.map((link) => (
          <div className="col-6 col-lg-3" key={link.id}>
            <Link to={link.path} className="card h-100 border-0 shadow-sm card-lift overflow-hidden text-decoration-none">
              <PlaceholderArt kind={link.artKind} tone={link.tone} label={`${link.label} illustration`} />
              <div className="card-body">
                <h3 className="h6 card-title text-body mb-1">{link.label}</h3>
                <p className="card-text small text-body-secondary mb-0">{link.description}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}