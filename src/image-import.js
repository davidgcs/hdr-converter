function isUnknownFileType(type) {
  return !type || type === "application/octet-stream";
}

export function hasImageDrag(transfer) {
  const items = Array.from(transfer?.items || []).filter((item) => item.kind === "file");
  if (items.length) {
    return items.some((item) => item.type.startsWith("image/") || isUnknownFileType(item.type));
  }
  // Some browsers expose only "Files" until the drop.
  return Array.from(transfer?.types || []).includes("Files");
}

export function readImportImages(transfer) {
  const files = Array.from(transfer?.files || []);
  if (!files.length) {
    for (const item of transfer?.items || []) {
      if (item.kind === "file") files.push(item.getAsFile());
    }
  }
  return files.filter((file) => file?.size > 0 && (
    file.type.startsWith("image/") ||
    (isUnknownFileType(file.type) && /\.(avif|heic|heif|jpe?g|png|webp)$/i.test(file.name))
  ));
}
