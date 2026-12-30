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
