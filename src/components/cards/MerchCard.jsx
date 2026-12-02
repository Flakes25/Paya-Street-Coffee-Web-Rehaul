import PlaceholderArt from "../ui/PlaceholderArt";
import AppButton from "../ui/AppButton";
import { formatPrice } from "../../utils/formatters";

export default function MerchCard({ product }) {
  return (
    <article className="card h-100 border-0 shadow-sm card-lift overflow-hidden">
      <PlaceholderArt kind={product.artKind} tone={product.tone} label={`${product.name} illustration`} />
      <div className="card-body d-flex flex-column">
        <h3 className="h6 card-title">{product.name}</h3>
        <p className="text-body-secondary small flex-grow-1">{product.description}</p>
        <div className="d-flex justify-content-between align-items-center">
          <span className="fw-semibold text-primary">{formatPrice(product.priceInPhp)}</span>
          <AppButton to="/contact?topic=merch" size="sm" isOutline>
            Ask about this
          </AppButton>
        </div>
      </div>
    </article>
  );
}