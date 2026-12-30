'use strict';

const val = (id) => (document.getElementById(id)?.value || '').trim();
const baseName = (f) => f.name.replace(/\.[^.]+$/, '');

const pdfBlob = (b) => new Blob([b], { type: 'application/pdf' });
const textResult = (text, name) => ({ blob: new Blob([text], { type: 'text/plain;charset=utf-8' }), filename: name, meta: 'Text file ready' });

async function openPdf(f, password) {
  const lib = await loadPdfJs();
  return lib.getDocument({ data: await f.arrayBuffer(), password }).promise;
}

async function renderPage(page, scale = 2) {
  const viewport = page.getViewport({ scale });
  const canvas = Object.assign(document.createElement('canvas'), { width: viewport.width, height: viewport.height });
  await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
  return { canvas, viewport };
}

async function pageLines(page) {
  const rows = new Map();
  for (const it of (await page.getTextContent()).items) {
    if (!it.str.trim()) continue;
const y = Math.round(it.transform[5] / 4);
    if (!rows.has(y)) rows.set(y, []);
    rows.get(y).push(it);
  }
  return [...rows].sort((a, b) => b[0] - a[0]).map(([, r]) => r.sort((a, b) => a.transform[4] - b.transform[4]));
}

async function rasterPdf(pdf, extra = {}, paint) {
  let out;
  for (let i = 1; i <= pdf.numPages; i++) {
    setProgress(10 + (i / pdf.numPages) * 85, `Page ${i} / ${pdf.numPages}`);
    const page = await pdf.getPage(i);
const { canvas, viewport } = await renderPage(page);
    if (paint) await paint(page, canvas.getContext('2d'), viewport);
    const w = viewport.width / 2, h = viewport.height / 2, o = w > h ? 'l' : 'p';
    if (!out) out = new jspdf.jsPDF({ unit: 'pt', format: [w, h], orientation: o, ...extra });
    else out.addPage([w, h], o);
    out.addImage(canvas.toDataURL('image/jpeg', 0.9), 'JPEG', 0, 0, w, h);
  }
  return out.output('blob');
}
add html to pdf
async function htmlToPdf(html) {
  const frame = document.createElement('iframe');
  frame.sandbox = 'allow-same-origin';
frame.style.cssText = 'position:fixed;left:-9999px;width:794px;height:1123px';
  const loaded = new Promise((r) => (frame.onload = r));
  frame.srcdoc = html;
  document.body.appendChild(frame);
  try {
    await loaded;
    const canvas = await html2canvas(frame.contentDocument.body, { scale: 2, windowWidth: 794 });
    const out = new jspdf.jsPDF({ unit: 'pt', format: 'a4' });
    const h = (canvas.height * 595) / canvas.width;
    for (let y = 0; y < h - 1; y += 842) {
      if (y) out.addPage();
      out.addImage(canvas.toDataURL('image/jpeg', 0.9), 'JPEG', 0, -y, 595, h);
    }
return out.output('blob');
  } finally { frame.remove(); }
}

const EXTRA = {
  // commit: feat(extra-tools): add excel to pdf tool
  async 'excel-to-pdf'([f]) {
    const wb = XLSX.read(await f.arrayBuffer());
    const body = wb.SheetNames.map((n) => `<h3>${escapeHtml(n)}</h3>${XLSX.utils.sheet_to_html(wb.Sheets[n])}`).join('');
    const css = '<meta charset="utf-8"><style>body{font:12px sans-serif;padding:24px}table{border-collapse:collapse}td{border:1px solid #999;padding:3px 6px}</style>';
    return { blob: await htmlToPdf(css + body), filename: baseName(f) + '.pdf', meta: `${wb.SheetNames.length} sheet(s)` };
  },

  async 'html-to-pdf'([f]) {
    return { blob: await htmlToPdf(await f.text()), filename: baseName(f) + '.pdf', meta: 'HTML converted' };
  },

  async 'pdf-to-excel'([f]) {
    const pdf = await openPdf(f), wb = XLSX.utils.book_new();
    for (let i = 1; i <= pdf.numPages; i++) {
      const rows = (await pageLines(await pdf.getPage(i))).map((line) => {
        const cells = []; let end = -Infinity;
        for (const it of line) {
if (it.transform[4] - end > 8) cells.push(it.str);
          else cells[cells.length - 1] += ' ' + it.str;
          end = it.transform[4] + it.width;
        }
        return cells;
      });
      XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(rows), `Page ${i}`);
    }
    return { blob: new Blob([XLSX.write(wb, { type: 'array', bookType: 'xlsx' })]), filename: baseName(f) + '.xlsx', meta: `${pdf.numPages} sheet(s)` };
  },

  async 'pdf-to-powerpoint'([f]) {
    const pdf = await openPdf(f), deck = new PptxGenJS();
    for (let i = 1; i <= pdf.numPages; i++) {
      setProgress((i / pdf.numPages) * 90, `Slide ${i}`);
      const { canvas } = await renderPage(await pdf.getPage(i));
      if (i === 1) {
deck.defineLayout({ name: 'PDF', width: 10, height: (10 * canvas.height) / canvas.width });
        deck.layout = 'PDF';
      }
      deck.addSlide().addImage({ data: canvas.toDataURL('image/jpeg', 0.9), x: 0, y: 0, w: '100%', h: '100%' });
    }
    return { blob: await deck.write({ outputType: 'blob' }), filename: baseName(f) + '.pptx', meta: `${pdf.numPages} slide(s), as images` };
  },

  async 'ocr-pdf'([f]) {
    const images = [];
    if (/\.pdf$/i.test(f.name)) {
      const pdf = await openPdf(f);
      for (let i = 1; i <= pdf.numPages; i++) images.push((await renderPage(await pdf.getPage(i))).canvas);
    } else images.push(f);
    const worker = await Tesseract.createWorker(['eng', 'ben']);
    let text = '';
try {
      for (let i = 0; i < images.length; i++) {
        setProgress(20 + (i / images.length) * 75, `Reading page ${i + 1}`);
        text += (await worker.recognize(images[i])).data.text + '\n';
      }
    } finally { await worker.terminate(); }
    return textResult(text, baseName(f) + '-ocr.txt');
  },

  async 'unlock-pdf'([f]) {
    const pdf = await openPdf(f, val('passInput'));
    return { blob: await rasterPdf(pdf), filename: 'unlocked-' + f.name, meta: 'Password removed (pages are now images)' };
  },

  async 'protect-pdf'([f]) {
    const p = val('passInput');
    if (!p) throw new Error('Type a password.');
    const blob = await rasterPdf(await openPdf(f), { encryption: { userPassword: p, ownerPassword: p, userPermissions: ['print'] } });
    return { blob, filename: 'protected-' + f.name, meta: 'Basic password lock, not for highly sensitive files' };
  },

  async 'redact-pdf'([f]) {
    const words = val('redactInput').toLowerCase().split(',').map((w) => w.trim()).filter(Boolean);
    if (!words.length) throw new Error('Type the words to hide.');
    let hits = 0;
    const blob = await rasterPdf(await openPdf(f), {}, async (page, ctx, vp) => {
      for (const it of (await page.getTextContent()).items) {
        if (!words.some((w) => it.str.toLowerCase().includes(w))) continue;
        const [, , , , x, y] = it.transform, h = it.height || 12;
const [x1, y1, x2, y2] = vp.convertToViewportRectangle([x, y - h * 0.3, x + it.width, y + h]);
        ctx.fillRect(Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1));
        hits++;
      }
    });
    if (!hits) throw new Error('No matching text found. Nothing was redacted.');
    return { blob, filename: 'redacted-' + f.name, meta: `${hits} text block(s) hidden; check every page` };
  },

  async 'edit-pdf'([f]) {
    const text = val('editTextInput');
    if (!text) throw new Error('Type the text to add (English letters only).');
    const doc = await PDFLib.PDFDocument.load(await f.arrayBuffer());
    const page = doc.getPages()[(Number(val('editPageInput')) || 1) - 1];
    if (!page) throw new Error('That page does not exist.');
    page.drawText(text, { x: 40, y: page.getHeight() - 40, size: 14 });
    return { blob: pdfBlob(await doc.save()), filename: 'edited-' + f.name, meta: 'Text added at top left' };
  },

  async 'pdf-forms'([f]) {
    const doc = await PDFLib.PDFDocument.load(await f.arrayBuffer());
    const form = doc.getForm(), input = val('formInput');
    if (!input) return textResult(form.getFields().map((x) => x.getName() + '=').join('\n') || 'No form fields found.', 'form-fields.txt');
    for (const line of input.split('\n')) {
      const [key, ...rest] = line.split('=');
      if (key.trim()) form.getTextField(key.trim()).setText(rest.join('='));
    }
    return { blob: pdfBlob(await doc.save()), filename: 'filled-' + f.name, meta: 'Form filled' };
  },

  async 'ai-summarizer'([f]) {
    let text = '';
    if (/\.pdf$/i.test(f.name)) {
      const pdf = await openPdf(f);
      for (let i = 1; i <= pdf.numPages; i++) text += (await (await pdf.getPage(i)).getTextContent()).items.map((x) => x.str).join(' ') + ' ';
    } else text = await f.text();
    const words = (s) => s.toLowerCase().match(/[\p{L}\p{M}]{4,}/gu) || [];
    const freq = {};
 words(text).forEach((w) => (freq[w] = (freq[w] || 0) + 1));
    const sentences = text.split(/(?<=[.!?।])\s+/).filter((s) => s.length > 30);
    if (!sentences.length) throw new Error('No readable text. Try OCR PDF first.');
    const score = (s) => words(s).reduce((n, w) => n + freq[w], 0) / (words(s).length + 5);
    const top = new Set([...sentences].sort((a, b) => score(b) - score(a)).slice(0, 8));
    return textResult(sentences.filter((s) => top.has(s)).map((s) => '• ' + s).join('\n'), baseName(f) + '-summary.txt');
  },
};
Object.keys(EXTRA).forEach((id) => REAL_PDF_TOOLS.add(id));
TOOLS.find((t) => t.id === 'ai-summarizer').name = 'Summarizer';

async function processGeneralTool(tool, files) {
  if (!EXTRA[tool.id]) throw new Error('This tool is not available yet.');
  setProgress(20, 'Working...');
  return EXTRA[tool.id](files);
}
const field = (id, label, type = 'text') => `<label class="mb-3 block text-sm font-semibold">${label}${type === 'area'
  ? `<textarea id="${id}" rows="4" class="input"></textarea>` : `<input id="${id}" type="${type}" class="input">`}</label>`;

const EXTRA_OPTIONS = {
  'unlock-pdf': field('passInput', 'Current password', 'password'),
  'protect-pdf': field('passInput', 'New password', 'password'),
  'redact-pdf': field('redactInput', 'Words to hide (comma separated)'),
  'edit-pdf': field('editTextInput', 'Text to add') + field('editPageInput', 'Page number', 'number'),
  'pdf-forms': field('formInput', 'name=value, one per line (leave empty to list fields)', 'area'),
};

const originalOptions = renderToolOptions;
renderToolOptions = (id) => {
  if (EXTRA_OPTIONS[id] || EXTRA[id]) dom.toolOptionsContainer.innerHTML = EXTRA_OPTIONS[id] || '';
  else originalOptions(id);
};
