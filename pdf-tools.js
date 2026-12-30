'use strict';
async function processMergePdf(files) {
  const { PDFDocument } = PDFLib;
  const mergedPdf = await PDFDocument.create();
