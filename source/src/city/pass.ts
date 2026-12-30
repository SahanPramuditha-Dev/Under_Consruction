/** The QR code for https://sahanpramuditha.com. Each word is one row of 29 squares, written as a number. */
const QR = '8tkv3z 4ifn0h 6hdqhp 6gv78d 6h8zml 4j7o01 8tz2pr os8w 6lirng 5arpip cls34 5g1h3u 1crz0s 2xdwmp 34omn0 8mkltu 4enxn0 7ysmlx 4to62c 6amqj6 59plh3 s00v 8toqxo 4ja2oh 6h3zzr 6h5v64 6h3uv2 4ix9re 8u1jbw'.split(' ').map((row) => parseInt(row, 36).toString(2).padStart(29, '0'));

/** Draws the code with its quiet edge, so any phone can read it. */
export function drawCode(c: CanvasRenderingContext2D, x: number, y: number, size: number, ink: string) {
  const one = size / (QR.length + 6);
  c.fillStyle = '#ffffff';
  c.beginPath();
  c.roundRect(x, y, size, size, one * 1.5);
  c.fill();
  c.fillStyle = ink;
  // A hair wider than a square, so no light shows between them
  QR.forEach((row, j) => [...row].forEach((on, i) => on === '1' && c.fillRect(x + (i + 3) * one, y + (j + 3) * one, one + 0.4, one + 0.4)));
}

/** A PDF with one page for each picture, where a click opens the site. */
export function asPdf(pictures: HTMLCanvasElement | HTMLCanvasElement[], title = 'Boarding pass') {
  const all = Array.isArray(pictures) ? pictures : [pictures];
  // The numbers of the parts: four for each page, after the catalogue, the list of pages and the title
  const first = (i: number) => 4 + i * 4;
  const parts = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    `<< /Type /Pages /Kids [${all.map((_, i) => `${first(i)} 0 R`).join(' ')}] /Count ${all.length} >>`,
    `<< /Title (${title}) >>`,
  ];
  all.forEach((picture, i) => {
    const { width, height } = picture;
    // The rounded corners are clear, and a photo has no clear parts
    const flat = Object.assign(document.createElement('canvas'), { width, height });
    const c = flat.getContext('2d')!;
    c.fillStyle = '#ffffff';
    c.fillRect(0, 0, width, height);
    c.drawImage(picture, 0, 0);
    const photo = atob(flat.toDataURL('image/jpeg', all.length > 1 ? 0.88 : 0.95).split(',')[1]!);
    // One picture is 200 mm wide, so it prints on a sheet of A4. A file of many has A4 on its side.
    const w = all.length > 1 ? 842 : 567;
    const h = Math.round((w * height) / width);
    const draw = `q ${w} 0 0 ${h} 0 0 cm /Pass Do Q`;
    const at = first(i);
    parts.push(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${w} ${h}] /Resources << /XObject << /Pass ${at + 1} 0 R >> >> /Contents ${at + 2} 0 R /Annots [${at + 3} 0 R] >>`,
      `<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${photo.length} >>\nstream\n${photo}\nendstream`,
      `<< /Length ${draw.length} >>\nstream\n${draw}\nendstream`,
      `<< /Type /Annot /Subtype /Link /Rect [0 0 ${w} ${h}] /Border [0 0 0] /A << /S /URI /URI (https://sahanpramuditha.com) >> >>`,
    );
  });
  let file = '%PDF-1.4\n';
  const at = parts.map((part, i) => {
    const start = file.length;
    file += `${i + 1} 0 obj\n${part}\nendobj\n`;
    return start;
  });
  const table = file.length;
  file += `xref\n0 ${parts.length + 1}\n0000000000 65535 f \n${at.map((n) => `${String(n).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size ${parts.length + 1} /Root 1 0 R /Info 3 0 R >>\nstartxref\n${table}\n%%EOF`;
  return new Blob([Uint8Array.from(file, (s) => s.charCodeAt(0))], { type: 'application/pdf' });
}
