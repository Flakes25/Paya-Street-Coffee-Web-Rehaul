import PlaceholderArt from "./PlaceholderArt";
import { getImageUrl } from "../../utils/imageLookup";

// Shows a real photo when one exists, otherwise the SVG placeholder.
export default function AppImage({ folder, id, kind, tone, label }) {
  const imageUrl = getImageUrl(folder, id);

  if (!imageUrl) {
    return <PlaceholderArt kind={kind} tone={tone} label={label} />;
  }

  return (
    <div className="ratio ratio-4x3">
      <img src={imageUrl} alt={label} className="img-cover" loading="lazy" />
    </div>
  );
}