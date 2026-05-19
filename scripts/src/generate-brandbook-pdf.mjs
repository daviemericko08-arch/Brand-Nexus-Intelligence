import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '../../');
const exportsDir = path.join(root, 'exports');
const outputDir = path.join(root, 'exports');

fs.mkdirSync(outputDir, { recursive: true });

const files = [
  { file: '01-nexus-logo.jpg',       label: 'Logotipo & Símbolo',   w: 1280, h: 900 },
  { file: '02-nexus-colors.jpg',     label: 'Paleta de Cores',       w: 1280, h: 900 },
  { file: '03-nexus-typography.jpg', label: 'Tipografia',            w: 1280, h: 900 },
  { file: '04-nexus-icons.jpg',      label: 'Ícones & Sistema',      w: 1280, h: 900 },
  { file: '05-nexus-brandbook.jpg',  label: 'Brand Guidelines',      w: 1280, h: 900 },
  { file: '06-ad-dor.jpg',           label: 'Ad: Dor',               w: 1080, h: 1080 },
  { file: '07-ad-resultado.jpg',     label: 'Ad: Resultado',         w: 1080, h: 1080 },
  { file: '08-ad-identidade.jpg',    label: 'Ad: Identidade',        w: 1080, h: 1080 },
];

const PAGE_W = 1280;
const PAGE_H = 900;

const doc = new PDFDocument({
  size: [PAGE_W, PAGE_H],
  margin: 0,
  autoFirstPage: false,
  info: {
    Title: 'Nexus Intelligence — Brand Guidelines',
    Author: 'Nexus Intelligence',
    Subject: 'Manual de Identidade Visual v1.0',
  }
});

const pdfPath = path.join(outputDir, 'nexus-intelligence-brandbook.pdf');
doc.pipe(fs.createWriteStream(pdfPath));

for (const { file, label, w, h } of files) {
  const imgPath = path.join(exportsDir, file);
  if (!fs.existsSync(imgPath)) {
    console.warn(`Missing: ${file} — skipping`);
    continue;
  }

  // Compute page dimensions keeping aspect ratio
  const aspect = w / h;
  let pageW = PAGE_W;
  let pageH = Math.round(PAGE_W / aspect);

  doc.addPage({ size: [pageW, pageH], margin: 0 });
  doc.image(imgPath, 0, 0, { width: pageW, height: pageH });
  console.log(`Added: ${label} (${pageW}x${pageH})`);
}

doc.end();
console.log(`\nPDF written to: ${pdfPath}`);
