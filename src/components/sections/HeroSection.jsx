import AppButton from "../ui/AppButton";
import AppImage from "../ui/AppImage";
import GlassPanel from "../ui/GlassPanel";
import { siteInfo } from "../../data/siteInfo";
import { branches } from "../../data/branches";
import { formatTime } from "../../utils/formatters";

const earliestOpening = formatTime(branches.map((branch) => branch.openingTime).sort()[0]);

export default function HeroSection() {
  return (
    <section className="hero-section py-5">
      <div className="container py-lg-4">
        <div className="row align-items-center g-5">
          <div className="col-lg-6 text-center text-lg-start fade-up">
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

          <div className="col-lg-6 fade-up fade-up-delay">
            <div className="position-relative">
              <div className="rounded-4 overflow-hidden shadow">
                <AppImage folder="site" id="hero" kind="cup" tone="green" label="A Paya St. Coffee drink" />
              </div>
              <GlassPanel className="position-absolute bottom-0 start-0 m-3 px-3 py-2 small float-slow">
                <strong>{branches.length} branches</strong> across Pampanga
              </GlassPanel>
              <GlassPanel className="position-absolute top-0 end-0 m-3 px-3 py-2 small float-slow">
                Open daily from <strong>{earliestOpening}</strong>
              </GlassPanel>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}