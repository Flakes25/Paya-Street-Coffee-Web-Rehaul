import { Link } from "react-router-dom";
import AppImage from "../ui/AppImage";
import SectionHeading from "../ui/SectionHeading";
import { quickLinks } from "../../data/quickLinks";
import { getArtTone } from "../../utils/artTones";
import { getImageUrl } from "../../utils/imageLookup";

function QuickLinkTile({ link }) {
  const imageUrl = getImageUrl("quick-links", link.id);
  const palette = getArtTone(link.tone);

  // No photo yet: keep the simple illustration card.
  if (!imageUrl) {
    return (
      <Link to={link.path} className="card h-100 border-0 shadow-sm card-lift overflow-hidden text-decoration-none">
        <AppImage folder="quick-links" id={link.id} kind={link.artKind} tone={link.tone} label={link.label} />
        <div className="card-body">
          <h3 className="h6 card-title text-body mb-1">{link.label}</h3>
          <p className="card-text small text-body-secondary mb-0">{link.description}</p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={link.path}
      className="quick-tile card h-100 border-0 shadow-sm text-decoration-none"
      style={{ "--tile-bg": palette.background }}
    >
      <div className="quick-tile-media">
        <img src={imageUrl} alt="" className="quick-tile-image" loading="lazy" />
      </div>
      <div className="card-body pt-2">
        <h3 className="h6 card-title text-body mb-1">{link.label}</h3>
        <p className="card-text small text-body-secondary mb-0">{link.description}</p>
      </div>
    </Link>
  );
}

export default function QuickLinkTiles() {
  return (
    <section className="container py-5">
      <SectionHeading eyebrow="Explore" title="More than just coffee" />
      <div className="row g-3 g-md-4">
        {quickLinks.map((link) => (
          <div className="col-6 col-lg-3 quick-tile-col" key={link.id}>
            <QuickLinkTile link={link} />
          </div>
        ))}
      </div>
    </section>
  );
}