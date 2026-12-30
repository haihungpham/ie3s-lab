/* Photos are made smaller in the browser before they are sent: 1,920 pixels at most, saved as WebP. This also takes out hidden data such as the place where a photo was taken.
   Safari cannot write WebP, so it sends a JPG, or a PNG if the picture was one. */
export async function shrink(file) {
  const b = await createImageBitmap(file), k = Math.min(1, 1920 / Math.max(b.width, b.height)), c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(b.width * k)); c.height = Math.max(1, Math.round(b.height * k));
  const g = c.getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(b, 0, 0, c.width, c.height);
  const webp = c.toDataURL("image/webp", .84), url = webp.startsWith("data:image/webp") ? webp : c.toDataURL(file.type === "image/png" ? "image/png" : "image/jpeg", .84);
  return { url, data: url.split(",")[1] };
}
