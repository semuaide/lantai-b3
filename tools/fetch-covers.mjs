
import fs from "node:fs";
import path from "node:path";

const BOOKS = [
  { id: "01", title: "Coma", author: "Robin Cook", isbns: ["9780451207395", "0451159535", "0316155101"] },
  { id: "02", title: "The Silence of the Lambs", author: "Thomas Harris", isbns: ["9780312924584", "0312022824", "9780099532927"] },
  { id: "03", title: "Red Dragon", author: "Thomas Harris", isbns: ["9780425228227", "0440206154", "039912442X"] },
  { id: "04", title: "Misery", author: "Stephen King", isbns: ["9781501143106", "0451169522", "0670813648"] },
  { id: "05", title: "The Shining", author: "Stephen King", isbns: ["9780307743657", "0385121679", "0451193881"] },
  { id: "06", title: "Doctor Sleep", author: "Stephen King", isbns: ["9781476727653", "1476727651", "9781501192265"] },
  { id: "07", title: "It", author: "Stephen King", isbns: ["9781501142970", "0451169514", "0670813028"] },
  { id: "08", title: "Carrie", author: "Stephen King", isbns: ["9780307743664", "0385086954", "0451157443"] },
  { id: "09", title: "The Green Mile", author: "Stephen King", isbns: ["9781501160462", "0671032658", "0451190491"] },
  { id: "10", title: "11/22/63", author: "Stephen King", isbns: ["9781451627282", "1451627289", "9781451627299"] },
  { id: "11", title: "One Flew Over the Cuckoo's Nest", author: "Ken Kesey", isbns: ["9780451163967", "0140043128", "0451163966"] },
  { id: "12", title: "The Bell Jar", author: "Sylvia Plath", isbns: ["9780060837020", "0060930187", "0571226167"] },
  { id: "13", title: "The Collector", author: "John Fowles", isbns: ["9780316290234", "0440113458", "0099470470"] },
  { id: "14", title: "Perfume", author: "Patrick Suskind", isbns: ["9780375725845", "0140120831", "0394550846"] },
  { id: "15", title: "The Talented Mr. Ripley", author: "Patricia Highsmith", isbns: ["9780393332148", "0679742298", "0099282879"] },
  { id: "16", title: "Psycho", author: "Robert Bloch", isbns: ["9781590203354", "0812581083", "0449131424"] },
  { id: "17", title: "The Stepford Wives", author: "Ira Levin", isbns: ["9780060080846", "0060080841", "0394481992"] },
  { id: "18", title: "No Country for Old Men", author: "Cormac McCarthy", isbns: ["9780307387134", "0375406778", "0307277038"] },
];

function getJpegDimensions(buf) {
  if (buf.length < 4 || buf[0] !== 0xFF || buf[1] !== 0xD8) return null;
  let i = 2;
  while (i < buf.length - 9) {
    if (buf[i] !== 0xFF) { i++; continue; }
    const marker = buf[i + 1];
    if (marker === 0xC0 || marker === 0xC1 || marker === 0xC2) {
      const height = buf.readUInt16BE(i + 5);
      const width = buf.readUInt16BE(i + 7);
      return { width, height };
    }
    if (marker === 0xD8 || marker === 0xD9 || marker === 0x01 || (marker >= 0xD0 && marker <= 0xD7)) {
      i += 2;
    } else {
      const len = buf.readUInt16BE(i + 2);
      if (len < 2) break;
      i += 2 + len;
    }
  }
  return null;
}

async function tryUrl(url) {
  try {
    const res = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(12000) });
    if (!res.ok) return null;
    const arr = new Uint8Array(await res.arrayBuffer());
    const buf = Buffer.from(arr);
    if (buf.length < 5120) return null;
    const dims = getJpegDimensions(buf);
    if (!dims || dims.width < 150) return null;
    return { buf, dims, url };
  } catch {
    return null;
  }
}

async function fetchCover(book) {
  // 1) Try known ISBNs directly
  for (const isbn of book.isbns) {
    const hit = await tryUrl(`https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg?default=false`);
    if (hit) return hit;
  }
  // 2) Fallback: Open Library search API
  try {
    const q = encodeURIComponent(`${book.title} ${book.author}`);
    const res = await fetch(`https://openlibrary.org/search.json?q=${q}&limit=8`, { signal: AbortSignal.timeout(12000) });
    if (res.ok) {
      const data = await res.json();
      for (const doc of (data.docs || [])) {
        if (doc.cover_i) {
          const hit = await tryUrl(`https://covers.openlibrary.org/b/id/${doc.cover_i}-L.jpg?default=false`);
          if (hit) return hit;
        }
      }
    }
  } catch {}
  return null;
}

const outDir = path.resolve("public/covers");
const results = await Promise.all(BOOKS.map(async (b) => {
  const hit = await fetchCover(b);
  if (hit) {
    const outPath = path.join(outDir, `${b.id}.jpg`);
    fs.writeFileSync(outPath, hit.buf);
    return { id: b.id, title: b.title, ok: true, bytes: hit.buf.length, w: hit.dims.width, h: hit.dims.height };
  }
  return { id: b.id, title: b.title, ok: false };
}));

console.log(JSON.stringify(results, null, 2));
const failed = results.filter(r => !r.ok);
console.log(`OK: ${results.length - failed.length}/${results.length}`);
if (failed.length > 0) process.exit(1);
