// Finds a photo in src/assets/images/<folder>/<id>.<ext>.
// Returns null when the file does not exist, so components can fall back to SVG art.
const imageFiles = import.meta.glob("/src/assets/images/**/*.{webp,jpg,jpeg,png}", {
  eager: true,
  query: "?url",
  import: "default",
});

const supportedExtensions = ["webp", "jpg", "jpeg", "png"];

export function getImageUrl(folder, id) {
  for (const extension of supportedExtensions) {
    const imageKey = `/src/assets/images/${folder}/${id}.${extension}`;
    if (imageFiles[imageKey]) {
      return imageFiles[imageKey];
    }
  }
  return null;
}