// Every image in src/assests/images, bundled by Vite.
// img("tesla.png") or img("events/YC.jpg") returns the image's URL.
const images = import.meta.glob(
  "./assests/images/**/*.{png,jpg,jpeg,gif,webp,svg,PNG,JPG,JPEG}",
  { eager: true, import: "default" }
);

export function img(path) {
  if (!path) return "";
  const url = images["./assests/images/" + path];
  if (!url) console.warn("[images] not found:", path);
  return url || "";
}
