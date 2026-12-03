import AppImage from "../ui/AppImage";
import AppButton from "../ui/AppButton";
import { formatTime } from "../../utils/formatters";

export default function BranchCard({ branch }) {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.mapQuery)}`;

  return (
    <article className="card h-100 border-0 shadow-sm card-lift overflow-hidden">
      <AppImage folder="branches" id={branch.id} kind="pin" tone={branch.tone} label={`Paya St. ${branch.name} branch`} />
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start gap-2 mb-1">
          <h3 className="h5 card-title mb-0">{branch.name}</h3>
          {branch.isOriginalShop && <span className="badge text-bg-warning">Original shop</span>}
        </div>
        <p className="text-body-secondary small mb-1">
          {branch.city}, {branch.province}
        </p>
        <p className="small mb-2">{branch.addressLine}</p>
        <p className="small fw-semibold mb-3">
          Open daily, {formatTime(branch.openingTime)} to {formatTime(branch.closingTime)}
        </p>
        <div className="d-flex flex-wrap gap-1 mb-3">
          {branch.features.map((feature) => (
            <span key={feature} className="badge rounded-pill text-bg-light border">
              {feature}
            </span>
          ))}
        </div>
        <AppButton href={mapUrl} size="sm" isOutline className="mt-auto align-self-start">
          Get directions
        </AppButton>
      </div>
    </article>
  );
}