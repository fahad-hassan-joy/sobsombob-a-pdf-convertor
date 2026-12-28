(function () {
  'use strict';

  // -------------------------------------------------------------------
  // 1. CATALOG OF ALL 31 TOOLS
  // -------------------------------------------------------------------
  const CATEGORIES = [
    { id: 'all', label: 'All' },
    { id: 'organize', label: 'Organize' },
    { id: 'optimize', label: 'Optimize' },
    { id: 'convert', label: 'Convert' },
    { id: 'edit', label: 'Edit' },
    { id: 'security', label: 'Security' },
  ];
  // Real client-side PDF-lib / jsPDF tool IDs
  const REAL_PDF_TOOLS = new Set([
    'merge-pdf',
    'split-pdf',
    'jpg-to-pdf',
    'rotate-pdf',
    'watermark-pdf',
    'page-numbers',
    'compress-pdf',
    'repair-pdf',
    'crop-pdf',
    'pdf-to-jpg',
    'pdf-to-word',
    'pdf-to-markdown',
    'word-to-pdf',
    'scan-to-pdf',
    'organize-pdf',
    'compare-pdf',
    'sign-pdf',
  ]);
const TOOLS = [
    { id: 'merge-pdf', name: 'Merge PDF', category: 'organize', accent: '#1e3a8a', accept: '.pdf,application/pdf', desc: 'Combine multiple PDFs in the order you want with unlimited file sizes.' },
    { id: 'split-pdf', name: 'Split PDF', category: 'organize', accent: '#2563eb', accept: '.pdf,application/pdf', desc: 'Extract a page range (e.g. 1-2) or single pages into a clean PDF.' },
    { id: 'compress-pdf', name: 'Compress PDF', category: 'optimize', accent: '#0f766e', accept: '.pdf,application/pdf', desc: 'Optimize large PDF files while keeping readability crisp and clear.' },
    { id: 'pdf-to-word', name: 'PDF to Word', category: 'convert', accent: '#1d4ed8', accept: '.pdf,application/pdf', desc: 'Convert PDF documents into editable DOC/DOCX structure with report.' },
    { id: 'pdf-to-powerpoint', name: 'PDF to PowerPoint', category: 'convert', accent: '#d97706', accept: '.pdf,application/pdf', desc: 'Turn PDF slides and pages into presentation-ready outlines.' },
    { id: 'pdf-to-excel', name: 'PDF to Excel', category: 'convert', accent: '#15803d', accept: '.pdf,application/pdf', desc: 'Extract tabular data and structure from PDFs into spreadsheet format.' },
    { id: 'word-to-pdf', name: 'Word to PDF', category: 'convert', accent: '#1e40af', accept: '.doc,.docx,.txt,.rtf,.pdf', desc: 'Make DOC, DOCX, and text documents easy to share as PDFs.' },
    { id: 'powerpoint-to-pdf', name: 'PowerPoint to PDF', category: 'convert', accent: '#c2410c', accept: '.ppt,.pptx,.pdf', desc: 'Convert slide decks into portable PDF documents in seconds.' },
    { id: 'excel-to-pdf', name: 'Excel to PDF', category: 'convert', accent: '#166534', accept: '.xls,.xlsx,.csv,.pdf', desc: 'Convert spreadsheets and CSV tables into clean PDF pages.' },
    { id: 'edit-pdf', name: 'Edit PDF', category: 'edit', accent: '#7e22ce', accept: '.pdf,application/pdf', desc: 'Annotate, add notes, and prepare edits on PDF documents of any size.' },
    { id: 'pdf-to-jpg', name: 'PDF to JPG', category: 'convert', accent: '#b45309', accept: '.pdf,application/pdf', desc: 'Export PDF page details and render image conversion bundles.' },
    { id: 'jpg-to-pdf', name: 'JPG to PDF', category: 'convert', accent: '#d97706', accept: 'image/*,.jpg,.jpeg,.png,.webp', desc: 'Convert one or more JPG, PNG, or WebP images into a single PDF.' },
    { id: 'sign-pdf', name: 'Sign PDF', category: 'security', accent: '#1e3a8a', accept: '.pdf,application/pdf', desc: 'Add your signature stamp or e-sign workflow note onto PDFs.' },
    { id: 'watermark-pdf', name: 'Watermark', category: 'edit', accent: '#9d174d', accept: '.pdf,application/pdf', desc: 'Stamp a custom text watermark across PDF pages with full control.' },
