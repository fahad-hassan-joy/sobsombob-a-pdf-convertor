'use strict';
async function processMergePdf(files) {
  const { PDFDocument } = PDFLib;
  const mergedPdf = await PDFDocument.create();
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    setProgress(15 + Math.round(((i + 0.4) / files.length) * 70), `Merging ${file.name}...`);
    const bytes = await file.arrayBuffer();
    const donorPdf = await PDFDocument.load(bytes, { ignoreEncryption: true });
    const indices = donorPdf.getPageIndices();
    const copiedPages = await mergedPdf.copyPages(donorPdf, indices);
    copiedPages.forEach((page) => mergedPdf.addPage(page));
  }

  setProgress(92, 'Building merged PDF file...');
  const outBytes = await mergedPdf.save();
  return {
blob: new Blob([outBytes], { type: 'application/pdf' }),
    filename: 'sob-sombob-merged.pdf',
    meta: `Merged ${files.length} PDF(s) • ${mergedPdf.getPageCount()} pages`,
  };
}

async function processSplitPdf(files) {
  const { PDFDocument } = PDFLib;
  const sourceFile = files[0];
  setProgress(25, `Reading ${sourceFile.name}...`);
  const bytes = await sourceFile.arrayBuffer();
  const srcPdf = await PDFDocument.load(bytes, { ignoreEncryption: true });
  const totalPages = srcPdf.getPageCount();
const rangeInput = document.getElementById('splitRangeInput');
  const pageIndices = parsePageList(rangeInput ? rangeInput.value : '1-2', totalPages, false);

  setProgress(65, `Extracting ${pageIndices.length} page(s)...`);
  const outPdf = await PDFDocument.create();
  const copied = await outPdf.copyPages(srcPdf, pageIndices);
  copied.forEach((p) => outPdf.addPage(p));
const outBytes = await outPdf.save();
  return {
    blob: new Blob([outBytes], { type: 'application/pdf' }),
    filename: `sob-sombob-split-${sourceFile.name.replace(/\.pdf$/i, '')}.pdf`,
    meta: `Extracted ${pageIndices.length} of ${totalPages} page(s)`,
  };
}

async function processRotatePdf(files) {
  const { PDFDocument, degrees } = PDFLib;
  const sourceFile = files[0];
  const angleSelect = document.getElementById('rotateAngleSelect');
  const angle = parseInt(angleSelect ? angleSelect.value : '90', 10) || 90;

  setProgress(25, `Loading ${sourceFile.name}...`);
const bytes = await sourceFile.arrayBuffer();
  const pdfDoc = await PDFDocument.load(bytes, { ignoreEncryption: true });
  const pages = pdfDoc.getPages();

  setProgress(65, `Rotating ${pages.length} page(s) by ${angle}°...`);
  pages.forEach((page) => {
    const current = page.getRotation().angle || 0;
    page.setRotation(degrees((current + angle) % 360));
  });
const outBytes = await pdfDoc.save();
  return {
    blob: new Blob([outBytes], { type: 'application/pdf' }),
    filename: `sob-sombob-rotated-${angle}deg.pdf`,
    meta: `Rotated ${pages.length} page(s) by ${angle}°`,
  };
}

async function processJpgToPdf(files) {
  const { PDFDocument } = PDFLib;
  const pdfDoc = await PDFDocument.create();
  const fitSelect = document.getElementById('imgPageFitSelect');
  const mode = fitSelect ? fitSelect.value : 'fit';

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    setProgress(15 + Math.round(((i + 0.5) / files.length) * 70), `Embedding image ${i + 1} of ${files.length}...`);
    const bytes = await file.arrayBuffer();
    const embeddedImage = await embedAnyImage(pdfDoc, file, bytes);
const imgDims = embeddedImage.scale(1);
    if (mode === 'a4') {
      const page = pdfDoc.addPage([595.28, 841.89]);
      const margin = 36;
      const maxW = page.getWidth() - margin * 2;
      const maxH = page.getHeight() - margin * 2;
      const scale = Math.min(maxW / imgDims.width, maxH / imgDims.height);
      const drawW = imgDims.width * scale;
      const drawH = imgDims.height * scale;
      const x = (page.getWidth() - drawW) / 2;
const y = (page.getHeight() - drawH) / 2;
      page.drawImage(embeddedImage, { x, y, width: drawW, height: drawH });
    } else {
      const page = pdfDoc.addPage([imgDims.width, imgDims.height]);
      page.drawImage(embeddedImage, { x: 0, y: 0, width: imgDims.width, height: imgDims.height });
    }
  }

  setProgress(92, 'Generating PDF document...');
  const outBytes = await pdfDoc.save();
  return {
    blob: new Blob([outBytes], { type: 'application/pdf' }),
    filename: 'sob-sombob-images.pdf',
    meta: `Converted ${files.length} image(s) into PDF`,
  };
}

async function processWatermarkPdf(files) {
  const { PDFDocument, rgb, degrees, StandardFonts } = PDFLib;
  const sourceFile = files[0];
  const textInput = document.getElementById('watermarkTextInput');
  const opacitySelect = document.getElementById('watermarkOpacitySelect');

  const wmText = (textInput && textInput.value.trim()) ? textInput.value.trim() : 'SOB SOMBob';
  const opacity = opacitySelect ? parseFloat(opacitySelect.value) || 0.22 : 0.22;

  setProgress(25, `Reading ${sourceFile.name}...`);
  const bytes = await sourceFile.arrayBuffer();
const pdfDoc = await PDFDocument.load(bytes, { ignoreEncryption: true });
  const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const pages = pdfDoc.getPages();

  setProgress(65, `Stamping watermark on ${pages.length} page(s)...`);
  pages.forEach((page) => {
    const { width, height } = page.getSize();
    const fontSize = Math.min(48, width / 12, (width * 0.9) / font.widthOfTextAtSize(wmText, 1));
    const w = font.widthOfTextAtSize(wmText, fontSize);
    const rad = (32 * Math.PI) / 180;
    const off = fontSize * 0.35;
page.drawText(wmText, {
      x: width / 2 - (w / 2) * Math.cos(rad) + off * Math.sin(rad),
      y: height / 2 - (w / 2) * Math.sin(rad) - off * Math.cos(rad),
      size: fontSize,
      font,
      color: rgb(0.118, 0.227, 0.541),
      opacity,
      rotate: degrees(32),
    });
  });

  const outBytes = await pdfDoc.save();
  return {
    blob: new Blob([outBytes], { type: 'application/pdf' }),
    filename: `sob-sombob-watermarked-${sourceFile.name.replace(/\.pdf$/i, '')}.pdf`,
    meta: `Added watermark "${wmText}" to ${pages.length} page(s)`,
  };
}

async function processPageNumbersPdf(files) {
  const { PDFDocument, rgb, StandardFonts } = PDFLib;
  const sourceFile = files[0];
  const posSelect = document.getElementById('pageNumPosition');
  const startInput = document.getElementById('pageNumStart');

  const position = posSelect ? posSelect.value : 'bottom-center';
  const startNum = Math.max(1, parseInt(startInput ? startInput.value : '1', 10) || 1);

  setProgress(25, `Reading ${sourceFile.name}...`);
  const bytes = await sourceFile.arrayBuffer();
const pdfDoc = await PDFDocument.load(bytes, { ignoreEncryption: true });
  const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const pages = pdfDoc.getPages();

  setProgress(65, `Numbering ${pages.length} page(s)...`);
  pages.forEach((page, idx) => {
    const numLabel = `Page ${startNum + idx} of ${startNum + pages.length - 1}`;
    const { width, height } = page.getSize();
    const fontSize = 11;
    const textWidth = font.widthOfTextAtSize(numLabel, fontSize);
let x = (width - textWidth) / 2;
    let y = 24;

    if (position === 'bottom-right') {
      x = width - textWidth - 36;
      y = 24;
    } else if (position === 'top-right') {
      x = width - textWidth - 36;
      y = height - 32;
    }

    page.drawText(numLabel, {
      x,
      y,
      size: fontSize,
      font,
      color: rgb(0.85, 0.46, 0.02),
    });
  });
const outBytes = await pdfDoc.save();
  return {
    blob: new Blob([outBytes], { type: 'application/pdf' }),
    filename: `sob-sombob-numbered-${sourceFile.name.replace(/\.pdf$/i, '')}.pdf`,
    meta: `Added page numbers (${pages.length} pages)`,
  };
}

async function embedAnyImage(pdfDoc, file, bytes) {
  const name = file.name.toLowerCase();
  const mime = (file.type || '').toLowerCase();
  try {
    if (mime.includes('png') || name.endsWith('.png')) return await pdfDoc.embedPng(bytes);
    if (mime.includes('jpeg') || mime.includes('jpg') || /\.jpe?g$/.test(name)) return await pdfDoc.embedJpg(bytes);
  } catch (e) {}
  const bmp = await createImageBitmap(file);
  const canvas = document.createElement('canvas');
  canvas.width = bmp.width;
  canvas.height = bmp.height;
  const ctx = canvas.getContext('2d');
ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bmp, 0, 0);
  const jpgBlob = await new Promise((res) => canvas.toBlob(res, 'image/jpeg', 0.92));
  return await pdfDoc.embedJpg(await jpgBlob.arrayBuffer());
}

async function processResavePdf(tool, files) {
  const { PDFDocument } = PDFLib;
  const f = files[0];
  setProgress(30, `Reading ${f.name}...`);
  const bytes = await f.arrayBuffer();
  const pdfDoc = await PDFDocument.load(bytes, { ignoreEncryption: true });
  setProgress(70, 'Rebuilding PDF structure...');
  const out = await pdfDoc.save({ useObjectStreams: true });
  const isCompress = tool.id === 'compress-pdf';
if (isCompress && out.length >= f.size) {
    return { blob: new Blob([bytes], { type: 'application/pdf' }), filename: f.name, meta: 'Already optimized, no size reduction possible' };
  }
  return {
    blob: new Blob([out], { type: 'application/pdf' }),
    filename: `sob-sombob-${isCompress ? 'compressed' : 'repaired'}-${f.name}`,
    meta: isCompress ? `${formatBytes(f.size)} → ${formatBytes(out.length)}` : `Rebuilt ${pdfDoc.getPageCount()} page(s)`,
  };
}

async function processCropPdf(files) {
  const { PDFDocument } = PDFLib;
  const f = files[0];
  const mm = Math.max(0, parseFloat((document.getElementById('cropMarginInput') || {}).value) || 0);
  const m = mm * 2.8346;
  setProgress(30, `Reading ${f.name}...`);
  const pdfDoc = await PDFDocument.load(await f.arrayBuffer(), { ignoreEncryption: true });
  const pages = pdfDoc.getPages();
  pages.forEach((p) => {
    const box = p.getMediaBox();
if (box.width > 2 * m + 10 && box.height > 2 * m + 10) {
      p.setCropBox(box.x + m, box.y + m, box.width - 2 * m, box.height - 2 * m);
    }
  });
  const out = await pdfDoc.save();
  return {
    blob: new Blob([out], { type: 'application/pdf' }),
    filename: `sob-sombob-cropped-${f.name}`,
    meta: `Cropped ${mm}mm from ${pages.length} page(s)`,
  };
}

async function loadPdfJs() {
  if (!window._pdfjsReady) {
    const url = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    const code = await (await fetch(url)).text();
    pdfjsLib.GlobalWorkerOptions.workerSrc = URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
    window._pdfjsReady = true;
  }
  return pdfjsLib;
}

async function processPdfToJpg(files) {
  const lib = await loadPdfJs();
  const f = files[0];
  const base = f.name.replace(/\.pdf$/i, '');
  const pdf = await lib.getDocument({ data: await f.arrayBuffer() }).promise;
  const blobs = [];
  for (let i = 1; i <= pdf.numPages; i++) {
    setProgress(10 + Math.round((i / pdf.numPages) * 80), `Rendering page ${i} of ${pdf.numPages}...`);
    const page = await pdf.getPage(i);
    const vp = page.getViewport({ scale: 2 });
    const canvas = document.createElement('canvas');
    canvas.width = vp.width;
    canvas.height = vp.height;
const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport: vp }).promise;
    blobs.push(await new Promise((res) => canvas.toBlob(res, 'image/jpeg', 0.92)));
  }
  if (blobs.length === 1) {
    return { blob: blobs[0], filename: `${base}-page-1.jpg`, meta: '1 page exported' };
  }
  const zip = new JSZip();
  blobs.forEach((b, i) => zip.file(`${base}-page-${i + 1}.jpg`, b));
  return { blob: await zip.generateAsync({ type: 'blob' }), filename: `${base}-jpg.zip`, meta: `${blobs.length} pages exported (ZIP)` };
}

async function processPdfToText(tool, files) {
  const lib = await loadPdfJs();
  const f = files[0];
  const base = f.name.replace(/\.pdf$/i, '');
  const pdf = await lib.getDocument({ data: await f.arrayBuffer() }).promise;
  const pages = [];
  for (let i = 1; i <= pdf.numPages; i++) {
    setProgress(10 + Math.round((i / pdf.numPages) * 80), `Reading page ${i} of ${pdf.numPages}...`);
    const tc = await (await pdf.getPage(i)).getTextContent();
    pages.push(tc.items.map((it) => it.str + (it.hasEOL ? '\n' : ' ')).join('').trim());
  }
  if (!pages.join('').trim()) throw new Error('No selectable text found (scanned PDF? OCR is not available yet).');
  if (tool.id === 'pdf-to-markdown') {
    const md = pages.map((p, i) => `## Page ${i + 1}\n\n${p}`).join('\n\n---\n\n');
    return { blob: new Blob([md], { type: 'text/markdown;charset=utf-8' }), filename: `${base}.md`, meta: `${pages.length} page(s) to Markdown` };
  }
  const html = '<html xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"></head><body>' +
    pages.map((p) => p.split('\n').map((l) => `<p>${escapeHtml(l)}</p>`).join('')).join('<br style="page-break-before:always">') +
    '</body></html>';
  return { blob: new Blob(['\ufeff', html], { type: 'application/msword' }), filename: `${base}.doc`, meta: `${pages.length} page(s) to Word (text only)` };
} 

async function renderDocxToPdf(f) {
  const host = document.createElement('div');
  host.style.cssText = 'position:absolute;left:-99999px;top:0;';
  document.body.appendChild(host);
  try {
    setProgress(15, 'Rendering Word layout...');
    await docx.renderAsync(await f.arrayBuffer(), host, null, {
      className: 'docx', inWrapper: false, breakPages: true, useBase64URL: true,
      renderHeaders: true, renderFooters: true, renderFootnotes: true, renderEndnotes: true,
    });
try { await document.fonts.ready; } catch (e) {}
    const pages = [...host.querySelectorAll('section.docx')];
    if (!pages.length) throw new Error('Could not read this Word file.');
    let pdf;
    for (let i = 0; i < pages.length; i++) {
      setProgress(20 + Math.round(((i + 1) / pages.length) * 70), `Page ${i + 1} of ${pages.length}...`);
      const el = pages[i];
      const w = el.offsetWidth, h = el.offsetHeight;
      const canvas = await html2canvas(el, { scale: 2, backgroundColor: '#ffffff', useCORS: true });
      const o = w > h ? 'l' : 'p';
      if (!pdf) pdf = new window.jspdf.jsPDF({ unit: 'px', format: [w, h], orientation: o, hotfixes: ['px_scaling'] });
      else pdf.addPage([w, h], o);
      pdf.addImage(canvas.toDataURL('image/jpeg', 0.95), 'JPEG', 0, 0, w, h);
    }
    return { blob: pdf.output('blob'), filename: f.name.replace(/\.[^.]+$/, '') + '.pdf', meta: `${pages.length} page(s), original layout kept` };
  } finally {
    host.remove();
  }
}

async function processWordToPdf(files) {
  const f = files[0];
  if (/\.docx$/i.test(f.name)) return await renderDocxToPdf(f);
  setProgress(25, `Reading ${f.name}...`);
  let text;
  if (/\.(txt|rtf)$/i.test(f.name)) {
    text = await f.text();
  } else {
    throw new Error('Only .docx and .txt are supported (old .doc is not).');
  }
  setProgress(60, 'Building PDF...');
  if (/[^\u0000-\u00ff\u2010-\u2022]/.test(text)) {
    try { await document.fonts.load('16px "Noto Sans Bengali"'); } catch (e) {}
    const W = 1190, H = 1684, pad = 100, lh = 40;
    const font = '24px "Noto Sans Bengali", "Noto Sans", sans-serif';
    const wrap = document.createElement('canvas').getContext('2d');
    wrap.font = font;
    const rows = [];
text.split('\n').forEach((para) => {
      let line = '';
      para.split(' ').forEach((word) => {
        const t = line ? line + ' ' + word : word;
        if (wrap.measureText(t).width > W - pad * 2 && line) { rows.push(line); line = word; } else { line = t; }
      });
      rows.push(line);
    });
    const perPage = Math.floor((H - pad * 2) / lh);
    const pdfImg = new window.jspdf.jsPDF({ unit: 'pt', format: 'a4' });
    for (let p = 0; p * perPage < rows.length; p++) {
      const c = document.createElement('canvas');
      c.width = W; c.height = H;
      const g = c.getContext('2d');
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#000'; g.font = font; g.textBaseline = 'top';
      rows.slice(p * perPage, (p + 1) * perPage).forEach((r, i) => g.fillText(r, pad, pad + i * lh));
      if (p > 0) pdfImg.addPage();
      pdfImg.addImage(c.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, 595.28, 841.89);
    }
    return { blob: pdfImg.output('blob'), filename: f.name.replace(/\.[^.]+$/, '') + '.pdf', meta: 'Converted with Bangla support (text is not selectable)' };
  }
const doc = new window.jspdf.jsPDF({ unit: 'pt', format: 'a4' });
  doc.setFontSize(11);
  const lines = doc.splitTextToSize(text, 495);
  let y = 56;
  lines.forEach((line) => {
    if (y > 790) { doc.addPage(); y = 56; }
    doc.text(line, 50, y);
    y += 16;
  });
  return { blob: doc.output('blob'), filename: f.name.replace(/\.[^.]+$/, '') + '.pdf', meta: 'Text converted to PDF (images/formatting not kept)' };
}

function parsePageList(str, total, allowDescending) {
  const out = [];
  const tokens = (str || '').split(',').map((t) => t.trim()).filter(Boolean);
  if (!tokens.length) throw new Error('Please enter page numbers, e.g. 1-3 or 2,5.');
  tokens.forEach((tok) => {
    const m = tok.match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    if (!m) throw new Error(`"${tok}" is not a valid page number or range.`);
    const a = parseInt(m[1], 10);
    const b = m[2] ? parseInt(m[2], 10) : a;
    if (a < 1 || b < 1 || a > total || b > total) throw new Error(`"${tok}" is out of range. This PDF has ${total} page(s).`);
    if (a > b && !allowDescending) throw new Error(`"${tok}" is backwards. Use ${b}-${a}.`);
    const step = a <= b ? 1 : -1;
    for (let p = a; p !== b + step; p += step) out.push(p - 1);
  });
  return out;
}

async function processOrganizePdf(files) {
  const { PDFDocument } = PDFLib;
  const f = files[0];
  const src = await PDFDocument.load(await f.arrayBuffer(), { ignoreEncryption: true });
  const idx = parsePageList((document.getElementById('orderInput') || {}).value, src.getPageCount(), true);
  setProgress(60, 'Reordering pages...');
  const out = await PDFDocument.create();
  (await out.copyPages(src, idx)).forEach((p) => out.addPage(p));
  return { blob: new Blob([await out.save()], { type: 'application/pdf' }), filename: `sob-sombob-organized-${f.name}`, meta: `${idx.length} page(s) in new order` };
}

async function processComparePdf(files) {
  if (files.length !== 2) throw new Error('Please add exactly 2 PDF files to compare.');
  const lib = await loadPdfJs();
  const docs = [];
  for (let i = 0; i < 2; i++) {
    setProgress(20 + i * 30, `Reading ${files[i].name}...`);
    const pdf = await lib.getDocument({ data: await files[i].arrayBuffer() }).promise;
    const texts = [];
    for (let p = 1; p <= pdf.numPages; p++) {
      const tc = await (await pdf.getPage(p)).getTextContent();
      texts.push(tc.items.map((it) => it.str).join(' ').replace(/\s+/g, ' ').trim());
    }
    docs.push({ f: files[i], texts });
  }
const [a, b] = docs;
  const lines = ['Sob Sombob - PDF COMPARE REPORT', '==============================', '',
    `A: ${a.f.name} | ${a.texts.length} page(s) | ${formatBytes(a.f.size)}`,
    `B: ${b.f.name} | ${b.texts.length} page(s) | ${formatBytes(b.f.size)}`, ''];
  const diff = [];
  for (let i = 0; i < Math.max(a.texts.length, b.texts.length); i++) {
    if (a.texts[i] === undefined) diff.push(`Page ${i + 1}: only in B`);
    else if (b.texts[i] === undefined) diff.push(`Page ${i + 1}: only in A`);
    else if (a.texts[i] !== b.texts[i]) diff.push(`Page ${i + 1}: text is different`);
  }
  lines.push(diff.length ? 'Differences:' : 'No text differences found.', ...diff.map((d) => '  - ' + d));
  return { blob: new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' }), filename: 'sob-sombob-compare-report.txt', meta: diff.length ? `${diff.length} page(s) differ` : 'Identical text' };
}

async function processSignPdf(files) {
  const { PDFDocument, rgb, StandardFonts } = PDFLib;
  const f = files[0];
  const name = ((document.getElementById('signTextInput') || {}).value || '').trim();
  if (!name) throw new Error('Please type your signature text.');
  const which = (document.getElementById('signPageSelect') || {}).value || 'last';
  const pos = (document.getElementById('signPosSelect') || {}).value || 'right';
  const pdfDoc = await PDFDocument.load(await f.arrayBuffer(), { ignoreEncryption: true });
  const font = await pdfDoc.embedFont(StandardFonts.TimesRomanItalic);
  const pages = pdfDoc.getPages();
  const targets = which === 'all' ? pages : [which === 'first' ? pages[0] : pages[pages.length - 1]];
  targets.forEach((page) => {
const { width } = page.getSize();
    const size = 26;
    const w = font.widthOfTextAtSize(name, size);
    const x = pos === 'left' ? 48 : pos === 'center' ? (width - w) / 2 : width - w - 48;
    page.drawText(name, { x, y: 56, size, font, color: rgb(0.1, 0.15, 0.5) });
    page.drawLine({ start: { x: x - 4, y: 50 }, end: { x: x + w + 4, y: 50 }, thickness: 0.8, color: rgb(0.4, 0.4, 0.4) });
  });
  return { blob: new Blob([await pdfDoc.save()], { type: 'application/pdf' }), filename: `sob-sombob-signed-${f.name}`, meta: `Signed ${targets.length} page(s)` };
}
