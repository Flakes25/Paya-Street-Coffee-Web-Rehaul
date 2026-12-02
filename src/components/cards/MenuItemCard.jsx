import PlaceholderArt from "../ui/PlaceholderArt";
import { formatPrice } from "../../utils/formatters";

export default function MenuItemCard({ item }) {
  return (
    <article className="card h-100 border-0 shadow-sm card-lift overflow-hidden">
      <PlaceholderArt kind={item.artKind} tone={item.tone} label={`${item.name} illustration`} />
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start gap-2">
          <h3 className="h5 card-title mb-1">{item.name}</h3>
          <span className="fw-semibold text-primary">{formatPrice(item.priceInPhp)}</span>
        </div>
        <p className="card-text text-body-secondary small flex-grow-1">{item.description}</p>
        <div className="d-flex flex-wrap gap-1">
          {item.isTopPick && <span className="badge text-bg-warning">Top pick</span>}
          {item.servingOptions.map((option) => (
            <span key={option} className="badge rounded-pill text-bg-light border">
              {option}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}