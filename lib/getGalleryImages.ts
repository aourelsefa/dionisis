import fs from "fs";
import path from "path";

const IMAGE_EXT = /\.(jpe?g|png|webp|gif)$/i;

/** Preferred gallery order — strongest work photos first. */
const GALLERY_ORDER = [
  "ydravlikos-anakainisi-mpaniou.webp",
  "ydravlikos-egkatastasi-iliakou-thermosifona-athina.webp",
  "ydravlikos-xrysi-mpataria-ntous-athina.webp",
  "ydravlikos-apoxeteush.jpg",
  "ydravlikos-skapsimata-solinoseis.jpg",
  "ydravlikos-solinoseis-ktiriou.jpg",
  "ydravlikos-iliakos-thermosifonas.jpg",
  "ydravlikos-allagh-neroxiti.jpg",
  "ydravlikos-allagh-niptiras.jpg",
  "ydravlikos-meraklhs-omada.jpg",
  "ydravlikos-meraklhs-athina.jpg",
  "ydravlikos-pinakas-ydrolypsias-syllektis-athina.webp",
];

/** Filename → descriptive Greek alt for image SEO. */
export const GALLERY_ALT_BY_FILE: Record<string, string> = {
  "anakainisi-mpaniou-ydravlikos.jpg": "Ανακαίνιση μπάνιου από υδραυλικό στην Αθήνα",
  "ydravlikos-allagh-neroxiti.jpg": "Αντικατάσταση νεροχύτη κουζίνας – υδραυλικές εργασίες Αθήνα",
  "ydravlikos-allagh-niptiras.jpg": "Αλλαγή νιπτήρα μπάνιου από υδραυλικό στην Αθήνα",
  "ydravlikos-anakainisi-mpaniou.webp": "Ανακαίνιση μπάνιου με νέες υδραυλικές εγκαταστάσεις",
  "ydravlikos-anakainisi-mpaniou-epaggelmatias.jpg": "Επαγγελματική ανακαίνιση μπάνιου – υδραυλικός Αθήνα",
  "ydravlikos-anakainisi-mpaniou-ergasia.jpg": "Εργασίες ανακαίνισης μπάνιου σε εξέλιξη",
  "ydravlikos-anakainisi-mpaniou-oliki.jpg": "Ολική ανακαίνιση μπάνιου με υδραυλική υποδομή",
  "ydravlikos-antlies-thermotitas.jpg": "Αντλίες και σύστημα θερμότητας – υδραυλική εγκατάσταση",
  "ydravlikos-apoxeteush.jpg": "Εργασίες αποχέτευσης από υδραυλικό στην Αθήνα",
  "ydravlikos-egkatastasi-iliakou-thermosifona-athina.webp": "Εγκατάσταση ηλιακού θερμοσίφωνα στην Αθήνα",
  "ydravlikos-entixizomeno-systima-ntous-xryso-athina.webp": "Εντοιχισμένο σύστημα ντους χρυσής απόχρωσης – Αθήνα",
  "ydravlikos-ergasia-solinoseis-1.jpg": "Εργασίες σωληνώσεων από υδραυλικό στην Αθήνα",
  "ydravlikos-ergasia-solinoseis-2.jpg": "Τοποθέτηση σωληνώσεων σε υδραυλική εγκατάσταση",
  "ydravlikos-ergasia-solinoseis-3.jpg": "Υδραυλικές σωληνώσεις και εξαρτήματα σε έργο Αθήνας",
  "ydravlikos-hydrobox.jpg": "Υδραυλικό κουτί / hydrobox εγκατάστασης",
  "ydravlikos-iliakos-keramoskepi-athina.webp": "Ηλιακός θερμοσίφωνας σε κεραμοσκεπή στην Αθήνα",
  "ydravlikos-iliakos-thermosifonas.jpg": "Ηλιακός θερμοσίφωνας – τοποθέτηση και σύνδεση",
  "ydravlikos-meraklhs-athina.jpg": "ΜΕΡΑΚΛΗΣ ΥΔΡΑΥΛΙΚΟΣ – επαγγελματίας υδραυλικός Αθήνα",
  "ydravlikos-meraklhs-omada.jpg": "Ομάδα ΜΕΡΑΚΛΗΣ ΥΔΡΑΥΛΙΚΟΣ σε έργο στην Αθήνα",
  "ydravlikos-meraklis.jpg": "ΜΕΡΑΚΛΗΣ ΥΔΡΑΥΛΙΚΟΣ – υδραυλικές εργασίες",
  "ydravlikos-monterni-stili-ntous-inox-athina.webp": "Μοντέρνο ντους inox – υδραυλική εγκατάσταση Αθήνα",
  "ydravlikos-oliki-anakainisi.jpg": "Ολική ανακαίνιση χώρου με υδραυλικές εργασίες",
  "ydravlikos-omada-levitostasio-athina.webp": "Εργασίες σε λεβητοστάσιο – υδραυλικός Αθήνα",
  "ydravlikos-pinakas-ydrolypsias-syllektis-athina.webp": "Πίνακας υδροληψίας και συλλέκτης – εγκατάσταση Αθήνα",
  "ydravlikos-rologia.jpg": "Υδραυλικό ρολόι / σύνδεση δικτύου ύδρευσης",
  "ydravlikos-skapsimata-solinoseis.jpg": "Σκαψίματα και σωληνώσεις για εντοπισμό διαρροής",
  "ydravlikos-skapsimata-solinoseis-epaggelmatikou-ktiriou.jpg": "Σωληνώσεις σε επαγγελματικό κτίριο – Αθήνα",
  "ydravlikos-solinoseis-ktiriou.jpg": "Σωληνώσεις κτιρίου από υδραυλικό στην Αθήνα",
  "ydravlikos-syndeseis-valvides-iliakou-athina.webp": "Συνδέσεις και βαλβίδες ηλιακού θερμοσίφωνα",
  "ydravlikos-xrysi-mpataria-ntous-athina.webp": "Χρυσή μπαταρία ντους – αλλαγή μπαταρίας Αθήνα",
};

function altForFile(name: string): string {
  return GALLERY_ALT_BY_FILE[name] || `Υδραυλικές εργασίες στην Αθήνα – ${name.replace(/\.[^.]+$/, "").replace(/-/g, " ")}`;
}

/**
 * Gallery images from /public/fp with descriptive alts, ordered for SEO/UX.
 */
export function getGalleryImages(): Array<{ src: string; alt: string }> {
  const fpDir = path.join(process.cwd(), "public", "fp");
  if (!fs.existsSync(fpDir)) return [];

  const files = fs
    .readdirSync(fpDir)
    .filter((name) => !name.startsWith("."))
    .filter((name) => IMAGE_EXT.test(name));

  const orderIndex = new Map(GALLERY_ORDER.map((name, i) => [name, i]));

  files.sort((a, b) => {
    const ai = orderIndex.has(a) ? orderIndex.get(a)! : 1000;
    const bi = orderIndex.has(b) ? orderIndex.get(b)! : 1000;
    if (ai !== bi) return ai - bi;
    return a.localeCompare(b, undefined, { sensitivity: "base" });
  });

  return files.map((name) => ({
    src: `/fp/${name.replace(/\\/g, "/")}`,
    alt: altForFile(name),
  }));
}
