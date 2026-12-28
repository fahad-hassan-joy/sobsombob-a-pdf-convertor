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
