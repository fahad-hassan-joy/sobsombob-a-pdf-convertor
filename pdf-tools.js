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
