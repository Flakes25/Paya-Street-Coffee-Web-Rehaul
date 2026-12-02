import AppButton from "../ui/AppButton";
import PlaceholderArt from "../ui/PlaceholderArt";
import { siteInfo } from "../../data/siteInfo";

export default function HeroSection() {
  return (
    <section className="hero-section py-5">
      <div className="container py-lg-4">
        <div className="row align-items-center g-5">
          <div className="col-lg-6 text-center text-lg-start">
            <p className="eyebrow mb-2">Pampanga, Philippines</p>
            <h1 className="display-3 fw-bold mb-3">{siteInfo.tagline}</h1>
            <p className="lead text-body-secondary mb-4">{siteInfo.shortDescription}</p>
            <div className="d-flex flex-wrap gap-2 justify-content-center justify-content-lg-start">
              <AppButton to="/order" size="lg">
                Order now
              </AppButton>
              <AppButton to="/branches" size="lg" isOutline>
                Find a branch
              </AppButton>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="rounded-4 overflow-hidden shadow">
              <PlaceholderArt kind="cup" tone="green" label="Illustration of a Paya coffee cup" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}