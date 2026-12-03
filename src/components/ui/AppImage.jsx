import { useEffect, useRef, useState } from "react";
import PlaceholderArt from "./PlaceholderArt";
import { getImageUrl } from "../../utils/imageLookup";

// Shows a real photo (fading in once loaded) or falls back to the SVG placeholder.
export default function AppImage({ folder, id, kind, tone, label }) {
  const imageUrl = getImageUrl(folder, id);
  const imageRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (imageRef.current?.complete) {
      setIsLoaded(true);
    }
  }, [imageUrl]);

  if (!imageUrl) {
    return <PlaceholderArt kind={kind} tone={tone} label={label} />;
  }

  return (
    <div className={`ratio ratio-4x3 img-frame ${isLoaded ? "" : "is-loading"}`}>
      <img
        ref={imageRef}
        src={imageUrl}
        alt={label}
        className={`img-cover img-fade ${isLoaded ? "is-loaded" : ""}`}
        loading="lazy"
        onLoad={() => setIsLoaded(true)}
      />
    </div>
  );
}