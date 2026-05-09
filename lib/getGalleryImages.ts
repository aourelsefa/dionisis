import fs from "fs";
import path from "path";

const IMAGE_EXT = /\.(jpe?g|png|webp|gif)$/i;

function isHeroFile(name: string): boolean {
  return /^hero\./i.test(name);
}

/**
 * Greek labels for gallery cards (plumbing services) — cycled by image index.
 */
export const GALLERY_SERVICE_CAPTIONS = [
  "Άμεση αποκατάσταση υδραυλικών βλαβών",
  "Εγκαταστάσεις & επισκευές μπάνιου",
  "Συνδέσεις και αποχετεύσεις",
  "Ηλιακοί θερμοσίφωνες – τοποθέτηση",
  "Αλλαγή βρυσών και εξαρτημάτων",
  "Εντοπισμός διαρροών",
  "Σύνδεση με δίκτυο ύδρευσης",
  "Ανακαινίσεις λουτρού",
  "Συνδέσεις πλυντηρίων",
  "Κουζίνα – υδραυλικές παρεμβάσεις",
];

export function galleryCaptionAt(index: number): string {
  return GALLERY_SERVICE_CAPTIONS[index % GALLERY_SERVICE_CAPTIONS.length];
}

/**
 * Returns public URLs for gallery images (every image in /public except hero.*).
 */
export function getGalleryImagePaths(): string[] {
  const publicDir = path.join(process.cwd(), "public");
  if (!fs.existsSync(publicDir)) {
    return [];
  }

  return fs
    .readdirSync(publicDir)
    .filter((name) => !name.startsWith("."))
    .filter((name) => IMAGE_EXT.test(name))
    .filter((name) => !isHeroFile(name))
    .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }))
    .map((name) => `/${name.replace(/\\/g, "/")}`);
}

/**
 * Returns public URLs for images inside /public/fp.
 */
export function getFrontPageImagePaths(): string[] {
  const fpDir = path.join(process.cwd(), "public", "fp");
  if (!fs.existsSync(fpDir)) {
    return [];
  }

  return fs
    .readdirSync(fpDir)
    .filter((name) => !name.startsWith("."))
    .filter((name) => IMAGE_EXT.test(name))
    .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }))
    .map((name) => `/fp/${name.replace(/\\/g, "/")}`);
}
