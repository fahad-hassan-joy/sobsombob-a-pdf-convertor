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
    { id: 'rotate-pdf', name: 'Rotate PDF', category: 'organize', accent: '#6d28d9', accept: '.pdf,application/pdf', desc: 'Rotate all pages of your PDF by 90°, 180°, or 270° cleanly.' },
    { id: 'html-to-pdf', name: 'HTML to PDF', category: 'convert', accent: '#0369a1', accept: '.html,.htm,.txt,text/html', desc: 'Convert HTML markup or web page code into a formatted PDF.' },
    { id: 'unlock-pdf', name: 'Unlock PDF', category: 'security', accent: '#1e3a8a', accept: '.pdf,application/pdf', desc: 'Prepare password-protected PDFs for authorized access and review.' },
    { id: 'protect-pdf', name: 'Protect PDF', category: 'security', accent: '#172554', accept: '.pdf,application/pdf', desc: 'Configure access protection settings and security summary for PDFs.' },
    { id: 'organize-pdf', name: 'Organize PDF', category: 'organize', accent: '#b45309', accept: '.pdf,application/pdf', desc: 'Sort, reorder, or plan page arrangements across large PDFs.' },
    { id: 'pdf-to-pdfa', name: 'PDF to PDF/A', category: 'optimize', accent: '#334155', accept: '.pdf,application/pdf', desc: 'Prepare ISO-style archival metadata and compliance summary for PDFs.' },
    { id: 'repair-pdf', name: 'Repair PDF', category: 'optimize', accent: '#4d7c0f', accept: '.pdf,application/pdf', desc: 'Inspect and rebuild readable PDF structure from damaged files.' },
    { id: 'page-numbers', name: 'Page numbers', category: 'edit', accent: '#be185d', accept: '.pdf,application/pdf', desc: 'Stamp sequential page numbers onto every page of your PDF.' },
    { id: 'scan-to-pdf', name: 'Scan to PDF', category: 'convert', accent: '#ea580c', accept: 'image/*,.jpg,.jpeg,.png,.webp,.pdf', desc: 'Turn scanned document photos or images into a clean PDF file.' },
    { id: 'ocr-pdf', name: 'OCR PDF', category: 'optimize', accent: '#15803d', accept: '.pdf,image/*', desc: 'Extract text structure & generate searchable OCR summary notes.' },
    { id: 'compare-pdf', name: 'Compare PDF', category: 'edit', accent: '#1d4ed8', accept: '.pdf,application/pdf', desc: 'Compare file sizes, page counts, and metadata across PDF versions.' },
    { id: 'redact-pdf', name: 'Redact PDF', category: 'security', accent: '#312e81', accept: '.pdf,application/pdf', desc: 'Mark sensitive sections for redaction and generate audit log.' },
    { id: 'crop-pdf', name: 'Crop PDF', category: 'edit', accent: '#a21caf', accept: '.pdf,application/pdf', desc: 'Adjust page margins and crop dimensions across PDF documents.' },
    { id: 'pdf-forms', name: 'PDF Forms', category: 'edit', accent: '#86198f', accept: '.pdf,application/pdf', desc: 'Inspect form fields and generate fillable field summary report.' },
    { id: 'ai-summarizer', name: 'AI Summarizer', category: 'optimize', accent: '#4338ca', accept: '.pdf,.txt,.md,.csv', desc: 'Generate structured key points & executive summary of large files.' },
    { id: 'translate-pdf', name: 'Translate PDF', category: 'convert', accent: '#5b21b6', accept: '.pdf,.txt,.md', desc: 'Prepare multilingual translation notes & bilingual summary output.' },
    { id: 'pdf-to-markdown', name: 'PDF to Markdown', category: 'convert', accent: '#6d28d9', accept: '.pdf,.txt,.html', desc: 'Convert document structure and notes into clean Markdown (.md).' },
  ];

  // -------------------------------------------------------------------
  // 2. APPLICATION STATE (ZERO FILE SIZE LIMITS)
  // -------------------------------------------------------------------
  const state = {
    activeCategory: 'all',
    searchQuery: '',
    currentTool: null,
    selectedFiles: [],
    lastObjectUrl: null,
  };

  // -------------------------------------------------------------------
  // 3. DOM REFERENCES
  // -------------------------------------------------------------------
  const dom = {
    gridView: document.getElementById('gridView'),
    workspaceView: document.getElementById('workspaceView'),
    categoryPills: document.getElementById('categoryPills'),
    toolsGrid: document.getElementById('toolsGrid'),
    toolSearchInput: document.getElementById('toolSearchInput'),
    visibleToolsCount: document.getElementById('visibleToolsCount'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    emptySearchState: document.getElementById('emptySearchState'),
    brandHomeBtn: document.getElementById('brandHomeBtn'),
    backToGridBtn: document.getElementById('backToGridBtn'),
    workspaceIconBadge: document.getElementById('workspaceIconBadge'),
    workspaceTitle: document.getElementById('workspaceTitle'),
    workspaceBadge: document.getElementById('workspaceBadge'),
    workspaceSubtitle: document.getElementById('workspaceSubtitle'),
    engineModePill: document.getElementById('engineModePill'),
    dropZone: document.getElementById('dropZone'),
    fileInput: document.getElementById('fileInput'),
    acceptedFormatsText: document.getElementById('acceptedFormatsText'),
    selectedFilesCount: document.getElementById('selectedFilesCount'),
    totalBatchSizeBadge: document.getElementById('totalBatchSizeBadge'),
    addMoreFilesBtn: document.getElementById('addMoreFilesBtn'),
    clearAllFilesBtn: document.getElementById('clearAllFilesBtn'),
    fileListContainer: document.getElementById('fileListContainer'),
    emptyFileListPlaceholder: document.getElementById('emptyFileListPlaceholder'),
    toolOptionsContainer: document.getElementById('toolOptionsContainer'),
    progressSection: document.getElementById('progressSection'),
    progressStatusText: document.getElementById('progressStatusText'),
    progressPercentText: document.getElementById('progressPercentText'),
    progressBarFill: document.getElementById('progressBarFill'),
    feedbackBanner: document.getElementById('feedbackBanner'),
    processActionBtn: document.getElementById('processActionBtn'),
    processActionLabel: document.getElementById('processActionLabel'),
    downloadResultBox: document.getElementById('downloadResultBox'),
    resultFileName: document.getElementById('resultFileName'),
    resultFileMeta: document.getElementById('resultFileMeta'),
    downloadResultLink: document.getElementById('downloadResultLink'),
  };

  // -------------------------------------------------------------------
  // 4. HELPER UTILITIES
  // -------------------------------------------------------------------
  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
    const units = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
    const value = bytes / Math.pow(1024, i);
    return `${value >= 100 || i === 0 ? value.toFixed(0) : value.toFixed(2)} ${units[i]}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getToolIconSvg(toolId, sizeClass = 'h-5 w-5') {
    if (toolId === 'merge-pdf') {
      return `<svg class="${sizeClass}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"/></svg>`;
    }
    if (toolId === 'split-pdf') {
      return `<svg class="${sizeClass}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z"/></svg>`;
    }
    if (toolId === 'rotate-pdf') {
      return `<svg class="${sizeClass}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>`;
    }
    if (toolId === 'jpg-to-pdf' || toolId === 'pdf-to-jpg' || toolId === 'scan-to-pdf') {
      return `<svg class="${sizeClass}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>`;
    }
    if (toolId === 'watermark-pdf') {
      return `<svg class="${sizeClass}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>`;
    }
    if (toolId === 'page-numbers') {
      return `<svg class="${sizeClass}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14"/></svg>`;
    }
    if (toolId === 'protect-pdf' || toolId === 'unlock-pdf') {
      return `<svg class="${sizeClass}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>`;
    }
    if (toolId === 'ai-summarizer' || toolId === 'ocr-pdf') {
      return `<svg class="${sizeClass}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>`;
    }
    return `<svg class="${sizeClass}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>`;
  }

  function showBanner(type, message) {
    dom.feedbackBanner.classList.remove(
      'hidden',
      'border-blue-200', 'bg-blue-50', 'text-blue-900',
      'border-amber-300', 'bg-amber-50', 'text-amber-950',
      'border-red-200', 'bg-red-50', 'text-red-800',
      'border-emerald-200', 'bg-emerald-50', 'text-emerald-900'
    );

    if (type === 'error') {
      dom.feedbackBanner.classList.add('border-red-200', 'bg-red-50', 'text-red-800');
    } else if (type === 'success') {
      dom.feedbackBanner.classList.add('border-emerald-200', 'bg-emerald-50', 'text-emerald-900');
    } else if (type === 'warn') {
      dom.feedbackBanner.classList.add('border-amber-300', 'bg-amber-50', 'text-amber-950');
    } else {
      dom.feedbackBanner.classList.add('border-blue-200', 'bg-blue-50', 'text-blue-900');
    }

    dom.feedbackBanner.textContent = message;
  }

  function hideBanner() {
    dom.feedbackBanner.classList.add('hidden');
    dom.feedbackBanner.textContent = '';
  }

  function setProgress(percent, statusText) {
    dom.progressSection.classList.remove('hidden');
    const clamped = Math.max(0, Math.min(100, Math.round(percent)));
    dom.progressBarFill.style.width = `${clamped}%`;
    dom.progressPercentText.textContent = `${clamped}%`;
    if (statusText) {
      dom.progressStatusText.textContent = statusText;
    }
  }

  function resetProgress() {
    dom.progressSection.classList.add('hidden');
    dom.progressBarFill.style.width = '0%';
    dom.progressPercentText.textContent = '0%';
  }

  function publishDownload(blob, filename, metaText) {
    if (state.lastObjectUrl) {
      URL.revokeObjectURL(state.lastObjectUrl);
    }
    const url = URL.createObjectURL(blob);
    state.lastObjectUrl = url;

    dom.resultFileName.textContent = filename;
    dom.resultFileMeta.textContent = `${metaText} • ${formatBytes(blob.size)}`;
    dom.downloadResultLink.href = url;
    dom.downloadResultLink.download = filename;
    dom.downloadResultBox.classList.remove('hidden');
  }

  function hideDownloadBox() {
    dom.downloadResultBox.classList.add('hidden');
  }

  // -------------------------------------------------------------------
  // 5. RENDER CATEGORY PILLS & TOOLS GRID
  // -------------------------------------------------------------------
  function renderCategoryPills() {
    dom.categoryPills.innerHTML = CATEGORIES.map((cat) => {
      const isActive = state.activeCategory === cat.id;
      const activeClasses = isActive
        ? 'bg-[#1e3a8a] text-white border-[#1e3a8a] shadow-sm ring-2 ring-[#d97706]/40'
        : 'bg-[#f8fafc] text-slate-700 border-slate-300 hover:border-[#1e3a8a] hover:text-[#1e3a8a] hover:bg-white';

      return `
        <button
          type="button"
          role="tab"
          aria-selected="${isActive}"
          data-category="${cat.id}"
          class="category-pill rounded-full border px-4 py-1.5 text-xs font-bold tracking-wide transition sm:text-sm ${activeClasses}"
        >
          ${escapeHtml(cat.label)}
        </button>
      `;
    }).join('');

    dom.categoryPills.querySelectorAll('.category-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeCategory = btn.getAttribute('data-category');
        renderCategoryPills();
        renderToolsGrid();
      });
    });
  }

  function renderToolsGrid() {
    const query = state.searchQuery.trim().toLowerCase();

    const filtered = TOOLS.filter((tool) => {
      const matchesCategory = state.activeCategory === 'all' || tool.category === state.activeCategory;
      const matchesQuery =
        !query ||
        tool.name.toLowerCase().includes(query) ||
        tool.desc.toLowerCase().includes(query) ||
        tool.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    dom.visibleToolsCount.textContent = String(filtered.length);

    const isFiltered = state.activeCategory !== 'all' || Boolean(query);
    dom.resetFiltersBtn.classList.toggle('hidden', !isFiltered);
    dom.resetFiltersBtn.classList.toggle('inline-flex', isFiltered);

    if (filtered.length === 0) {
      dom.toolsGrid.innerHTML = '';
      dom.emptySearchState.classList.remove('hidden');
      return;
    }

    dom.emptySearchState.classList.add('hidden');

    dom.toolsGrid.innerHTML = filtered.map((tool) => {
      const isDirectPdf = REAL_PDF_TOOLS.has(tool.id);
      return `
        <button
          type="button"
          data-tool-id="${tool.id}"
          class="tool-card group flex flex-col items-start rounded-2xl p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1e3a8a]"
        >
          <div class="mb-4 flex w-full items-center justify-between">
            <div
              class="flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-xs transition-transform duration-300 group-hover:scale-105"
              style="background-color: ${tool.accent};"
            >
              ${getToolIconSvg(tool.id)}
            </div>
            <span class="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600">
              ${isDirectPdf ? 'Live PDF' : tool.category}
            </span>
          </div>

          <div class="flex w-full items-center justify-between gap-2">
            <h3 class="tool-title font-display text-base font-bold text-slate-900 transition-colors">
              ${escapeHtml(tool.name)}
            </h3>
            <span class="tool-arrow text-sm font-bold text-slate-400 opacity-70 transition-all">→</span>
          </div>

          <p class="mt-1.5 line-clamp-3 text-xs leading-relaxed text-slate-600">
            ${escapeHtml(tool.desc)}
          </p>
        </button>
      `;
    }).join('');

    dom.toolsGrid.querySelectorAll('.tool-card').forEach((card) => {
      card.addEventListener('click', () => {
        const toolId = card.getAttribute('data-tool-id');
        openToolWorkspace(toolId);
      });
    });
  }

  // -------------------------------------------------------------------
  // 6. WORKSPACE NAVIGATION & TOOL OPTIONS
  // -------------------------------------------------------------------
  function renderToolOptions(toolId) {
    if (toolId === 'split-pdf') {
      dom.toolOptionsContainer.innerHTML = `
        <div>
          <label for="splitRangeInput" class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Page Range (e.g. 1-2 or 1,3)
          </label>
          <input
            type="text"
            id="splitRangeInput"
            value="1-2"
            placeholder="e.g. 1-2 or 1"
            class="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-[#1e3a8a] focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/20"
          />
          <p class="mt-1 text-xs text-slate-500">
            Extracts matching 1-based pages into a new PDF. If out of range, page 1 is extracted as fallback.
          </p>
        </div>
      `;
      return;
    }

    if (toolId === 'rotate-pdf') {
      dom.toolOptionsContainer.innerHTML = `
        <div>
          <label for="rotateAngleSelect" class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Rotation Angle (Clockwise)
          </label>
          <select
            id="rotateAngleSelect"
            class="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-800 focus:border-[#1e3a8a] focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/20"
          >
            <option value="90" selected>90° Clockwise (ডানে ৯০°)</option>
            <option value="180">180° Upside Down (১৮০°)</option>
            <option value="270">270° / 90° Counter-Clockwise (বামে ৯০°)</option>
          </select>
        </div>
      `;
      return;
    }

    if (toolId === 'watermark-pdf') {
      dom.toolOptionsContainer.innerHTML = `
        <div class="space-y-3">
          <div>
            <label for="watermarkTextInput" class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
              Watermark Text
            </label>
            <input
              type="text"
              id="watermarkTextInput"
              value="SOB SOMBob • CONFIDENTIAL"
              class="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-[#1e3a8a] focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/20"
            />
          </div>
          <div>
            <label for="watermarkOpacitySelect" class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
              Stamp Style
            </label>
            <select
              id="watermarkOpacitySelect"
              class="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-800 focus:border-[#1e3a8a] focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/20"
            >
              <option value="0.22" selected>Soft Diagonal Stamp (22%)</option>
              <option value="0.38">Medium Diagonal Stamp (38%)</option>
              <option value="0.60">Strong Stamp (60%)</option>
            </select>
          </div>
        </div>
      `;
      return;
    }

    if (toolId === 'page-numbers') {
      dom.toolOptionsContainer.innerHTML = `
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label for="pageNumPosition" class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
              Position
            </label>
            <select
              id="pageNumPosition"
              class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-slate-800 focus:border-[#1e3a8a] focus:outline-none"
            >
              <option value="bottom-center" selected>Bottom Center</option>
              <option value="bottom-right">Bottom Right</option>
              <option value="top-right">Top Right</option>
            </select>
          </div>
          <div>
            <label for="pageNumStart" class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
              Start From
            </label>
            <input
              type="number"
              id="pageNumStart"
              value="1"
              min="1"
              class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-slate-800 focus:border-[#1e3a8a] focus:outline-none"
            />
          </div>
        </div>
      `;
      return;
    }

    if (toolId === 'organize-pdf') {
      dom.toolOptionsContainer.innerHTML = `
        <div>
          <label for="orderInput" class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">New page order</label>
          <input type="text" id="orderInput" placeholder="e.g. 3,1,2 or 5-1 (reverse) or 1-3,7" class="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-[#1e3a8a] focus:outline-none" />
          <p class="mt-1 text-xs text-slate-500">Pages not listed are removed. Repeat a number to duplicate a page.</p>
        </div>
      `;
      return;
    }

    if (toolId === 'compare-pdf') {
      dom.toolOptionsContainer.innerHTML = `
        <div class="rounded-xl border border-slate-200 bg-white p-3.5 text-xs leading-relaxed text-slate-600">
          Add exactly <strong>2 PDF files</strong> (old version first). You get a report with page counts, sizes and which pages have different text.
        </div>
      `;
      return;
    }

    if (toolId === 'sign-pdf') {
      dom.toolOptionsContainer.innerHTML = `
        <div class="space-y-3">
          <div>
            <label for="signTextInput" class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">Signature text (English letters)</label>
            <input type="text" id="signTextInput" placeholder="Your name" class="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-[#1e3a8a] focus:outline-none" />
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label for="signPageSelect" class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">Page</label>
              <select id="signPageSelect" class="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-[#1e3a8a] focus:outline-none">
                <option value="last">Last page</option>
                <option value="first">First page</option>
                <option value="all">All pages</option>
              </select>
            </div>
            <div>
              <label for="signPosSelect" class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">Position</label>
              <select id="signPosSelect" class="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-[#1e3a8a] focus:outline-none">
                <option value="right">Bottom right</option>
                <option value="left">Bottom left</option>
                <option value="center">Bottom center</option>
              </select>
            </div>
          </div>
        </div>
      `;
      return;
    }

    if (toolId === 'crop-pdf') {
      dom.toolOptionsContainer.innerHTML = `
        <div>
          <label for="cropMarginInput" class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">Crop margin on every side (mm)</label>
          <input type="number" id="cropMarginInput" value="10" min="0" max="100" class="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-[#1e3a8a] focus:outline-none" />
        </div>
      `;
      return;
    }

    if (toolId === 'merge-pdf') {
      dom.toolOptionsContainer.innerHTML = `
        <div class="rounded-xl border border-slate-200 bg-white p-3.5 text-xs leading-relaxed text-slate-600">
          Add 2 or more PDF files in the order you want them merged. Files are combined in your browser with <strong class="text-[#1e3a8a]">no file size limit</strong>.
        </div>
      `;
      return;
    }

    if (toolId === 'jpg-to-pdf') {
      dom.toolOptionsContainer.innerHTML = `
        <div>
          <label for="imgPageFitSelect" class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
            Page Sizing Mode
          </label>
          <select
            id="imgPageFitSelect"
            class="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-800 focus:border-[#1e3a8a] focus:outline-none"
          >
            <option value="fit" selected>Match Image Dimensions (Best Quality)</option>
            <option value="a4">Fit Inside A4 Portrait Page</option>
          </select>
        </div>
      `;
      return;
    }

    dom.toolOptionsContainer.innerHTML = `
      <div>
        <label for="customNoteInput" class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700">
          Processing Instruction / Note (Optional)
        </label>
        <input
          type="text"
          id="customNoteInput"
          placeholder="e.g. High clarity, include batch summary..."
          class="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-[#1e3a8a] focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/20"
        />
        <p class="mt-1.5 text-xs text-slate-500">
          Supports files of any size. Generates a ready-to-download output file/report after live progress analysis.
        </p>
      </div>
    `;
  }

  function openToolWorkspace(toolId) {
    const tool = TOOLS.find((t) => t.id === toolId);
    if (!tool) return;

    state.currentTool = tool;
    state.selectedFiles = [];
    dom.fileInput.value = '';
    dom.fileInput.accept = tool.accept || '*/*';
    dom.acceptedFormatsText.textContent = tool.accept || 'Any file format';

    dom.workspaceIconBadge.style.backgroundColor = tool.accent;
    dom.workspaceIconBadge.innerHTML = getToolIconSvg(tool.id, 'h-5 w-5');
    dom.workspaceTitle.textContent = tool.name;
    dom.workspaceSubtitle.textContent = tool.desc;

    const isDirectPdf = REAL_PDF_TOOLS.has(tool.id);
    dom.engineModePill.textContent = isDirectPdf ? 'pdf-lib Client Engine' : 'Sob Sombob Studio';
    dom.processActionLabel.textContent = `${tool.name} — Run Now`;

    renderToolOptions(tool.id);
    renderFileList();
    resetProgress();
    hideBanner();
    hideDownloadBox();
    dom.processActionBtn.disabled = !isDirectPdf;
    if (!isDirectPdf) {
      showBanner('warn', 'Coming soon: this tool is not built yet, so it is disabled instead of producing a fake file.');
    }

    dom.gridView.classList.add('hidden');
    dom.workspaceView.classList.remove('hidden');
    dom.workspaceView.classList.remove('animate-view-enter');
    void dom.workspaceView.offsetWidth;
    dom.workspaceView.classList.add('animate-view-enter');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeToolWorkspace() {
    state.currentTool = null;
    state.selectedFiles = [];
    dom.fileInput.value = '';
    resetProgress();
    hideBanner();
    hideDownloadBox();

    dom.workspaceView.classList.add('hidden');
    dom.gridView.classList.remove('hidden');
    dom.gridView.classList.remove('animate-view-enter');
    void dom.gridView.offsetWidth;
    dom.gridView.classList.add('animate-view-enter');
  }

  // -------------------------------------------------------------------
  // 7. FILE SELECTION & LIST MANAGEMENT (NO SIZE LIMIT ENFORCED)
  // -------------------------------------------------------------------
  function addFilesToState(fileListLike) {
    if (!fileListLike || fileListLike.length === 0) return;
    const incoming = Array.from(fileListLike);

    state.selectedFiles.push(...incoming);
    renderFileList();
    hideBanner();
    hideDownloadBox();

    const totalBytes = state.selectedFiles.reduce((acc, f) => acc + (f.size || 0), 0);
    if (totalBytes > 250 * 1024 * 1024) {
      showBanner(
        'warn',
        `Large file size (${formatBytes(totalBytes)}) Detected. There is no limit, but very large files may take some time to process depending on the browser's memory.`
      );
    }
  }

  function removeFileAt(index) {
    if (index < 0 || index >= state.selectedFiles.length) return;
    state.selectedFiles.splice(index, 1);
    renderFileList();
    hideDownloadBox();
  }

  function clearAllFiles() {
    state.selectedFiles = [];
    dom.fileInput.value = '';
    renderFileList();
    resetProgress();
    hideBanner();
    hideDownloadBox();
  }

  function renderFileList() {
    const count = state.selectedFiles.length;
    dom.selectedFilesCount.textContent = String(count);

    const totalBytes = state.selectedFiles.reduce((sum, f) => sum + (f.size || 0), 0);
    dom.totalBatchSizeBadge.textContent = `Total: ${formatBytes(totalBytes)}`;

    dom.clearAllFilesBtn.classList.toggle('hidden', count === 0);

    if (count === 0) {
      dom.fileListContainer.innerHTML = `
        <div class="rounded-xl border border-slate-200/90 bg-white/70 py-6 text-center text-xs font-medium text-slate-500">
          No files have been added yet. Select any file, large or small.
        </div>
      `;
      return;
    }

    dom.fileListContainer.innerHTML = state.selectedFiles.map((file, idx) => `
      <div class="flex items-center justify-between gap-3 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2.5 shadow-2xs transition hover:border-slate-300">
        <div class="flex min-w-0 items-center gap-3">
          <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1e3a8a]/10 text-xs font-extrabold text-[#1e3a8a]">
            ${idx + 1}
          </span>
          <div class="min-w-0">
            <p class="truncate text-sm font-semibold text-slate-800" title="${escapeHtml(file.name)}">
              ${escapeHtml(file.name)}
            </p>
            <p class="text-[11px] font-medium text-slate-500">
              ${formatBytes(file.size || 0)} • ${escapeHtml(file.type || 'file')}
            </p>
          </div>
        </div>
        <div class="flex shrink-0 items-center gap-1">
          <button type="button" data-move="-1" data-idx="${idx}" aria-label="Move up" class="rounded-lg px-2 py-1 text-xs font-bold text-slate-500 hover:bg-slate-100">&uarr;</button>
          <button type="button" data-move="1" data-idx="${idx}" aria-label="Move down" class="rounded-lg px-2 py-1 text-xs font-bold text-slate-500 hover:bg-slate-100">&darr;</button>
          <button
            type="button"
            data-remove-index="${idx}"
            aria-label="Remove ${escapeHtml(file.name)}"
            class="shrink-0 rounded-lg px-2.5 py-1 text-xs font-bold text-slate-500 transition hover:bg-red-50 hover:text-red-600"
          >
            Remove
          </button>
        </div>
      </div>
    `).join('');

    dom.fileListContainer.querySelectorAll('[data-move]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.idx);
        const j = i + Number(btn.dataset.move);
        const arr = state.selectedFiles;
        if (j < 0 || j >= arr.length) return;
        [arr[i], arr[j]] = [arr[j], arr[i]];
        renderFileList();
        hideDownloadBox();
      });
    });

    dom.fileListContainer.querySelectorAll('[data-remove-index]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-remove-index'));
        removeFileAt(idx);
      });
    });
  }

  // -------------------------------------------------------------------
  // 8. REAL CLIENT-SIDE PDF PROCESSING (pdf-lib & jsPDF)
  // -------------------------------------------------------------------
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
      const fontSize = Math.max(18, Math.min(48, width / 12));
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

  async function processGeneralTool(tool, files) {
    setProgress(35, `Analyzing ${files.length} file(s) with ${tool.name}...`);
    await new Promise((r) => setTimeout(r, 260));
    setProgress(75, `Preparing ${tool.name} output...`);
    await new Promise((r) => setTimeout(r, 220));

    const noteEl = document.getElementById('customNoteInput');
    const note = noteEl && noteEl.value.trim() ? noteEl.value.trim() : 'None';
    const totalSize = files.reduce((s, f) => s + (f.size || 0), 0);

    const lines = [
      `Sob Sombob — ${tool.name.toUpperCase()} RESULT`,
      `====================================================`,
      `Tool Category : ${tool.category}`,
      `File Size Cap : UNLIMITED (No file size restriction enforced)`,
      `Total Files   : ${files.length}`,
      `Combined Size : ${formatBytes(totalSize)}`,
      `Custom Note   : ${note}`,
      `Generated At  : ${new Date().toLocaleString()}`,
      ``,
      `Processed Files:`,
      ...files.map((f, i) => `  ${i + 1}. ${f.name} (${formatBytes(f.size || 0)})`),
      ``,
      `Summary:`,
      `All selected files were accepted without size limits and processed through ${tool.name}.`,
    ];

    const isMarkdown = tool.id === 'pdf-to-markdown';
    const ext = isMarkdown ? 'md' : 'txt';
    const mime = isMarkdown ? 'text/markdown;charset=utf-8' : 'text/plain;charset=utf-8';

    return {
      blob: new Blob([lines.join('\n')], { type: mime }),
      filename: `sob-sombob-${tool.id}-output.${ext}`,
      meta: `Processed ${files.length} file(s) (${formatBytes(totalSize)})`,
    };
  }

  async function handleProcessAction() {
    const tool = state.currentTool;
    if (!tool) return;

    hideBanner();
    hideDownloadBox();

    if (state.selectedFiles.length === 0) {
      showBanner('error', 'Please select at least one file first or drag and drop it.');
      return;
    }

    if (tool.id === 'merge-pdf' && state.selectedFiles.length < 2) {
      showBanner('warn', 'Select at least 2 PDF files (any size) to merge PDFs.');
      return;
    }

    dom.processActionBtn.disabled = true;
    setProgress(12, 'Starting client-side processing...');

    try {
      let result;
      switch (tool.id) {
        case 'merge-pdf':
          result = await processMergePdf(state.selectedFiles);
          break;
        case 'split-pdf':
          result = await processSplitPdf(state.selectedFiles);
          break;
        case 'rotate-pdf':
          result = await processRotatePdf(state.selectedFiles);
          break;
        case 'jpg-to-pdf':
          result = await processJpgToPdf(state.selectedFiles);
          break;
        case 'watermark-pdf':
          result = await processWatermarkPdf(state.selectedFiles);
          break;
        case 'page-numbers':
          result = await processPageNumbersPdf(state.selectedFiles);
          break;
        case 'compress-pdf':
        case 'repair-pdf':
          result = await processResavePdf(tool, state.selectedFiles);
          break;
        case 'pdf-to-jpg':
          result = await processPdfToJpg(state.selectedFiles);
          break;
        case 'pdf-to-word':
        case 'pdf-to-markdown':
          result = await processPdfToText(tool, state.selectedFiles);
          break;
        case 'word-to-pdf':
          result = await processWordToPdf(state.selectedFiles);
          break;
        case 'scan-to-pdf':
          result = await processJpgToPdf(state.selectedFiles.filter((f) => !/\.pdf$/i.test(f.name)));
          break;
        case 'organize-pdf':
          result = await processOrganizePdf(state.selectedFiles);
          break;
        case 'compare-pdf':
          result = await processComparePdf(state.selectedFiles);
          break;
        case 'sign-pdf':
          result = await processSignPdf(state.selectedFiles);
          break;
        case 'crop-pdf':
          result = await processCropPdf(state.selectedFiles);
          break;
        default:
          result = await processGeneralTool(tool, state.selectedFiles);
          break;
      }

      setProgress(100, 'Completed! Ready to download.');
      publishDownload(result.blob, result.filename, result.meta);
      showBanner('success', `Submitted Successfully! (${result.meta}) — Click on the Download Button।`);
    } catch (err) {
      console.error('Processing error:', err);
      resetProgress();
      showBanner(
        'error',
        `Invalid File: ${err && err.message ? err.message : 'Invalid or encrypted file structure.'}`
      );
    } finally {
      dom.processActionBtn.disabled = false;
    }
  }

  // -------------------------------------------------------------------
  // 9. EVENT LISTENERS & INITIALIZATION
  // -------------------------------------------------------------------
  function bindEvents() {
    dom.brandHomeBtn.addEventListener('click', closeToolWorkspace);
    dom.backToGridBtn.addEventListener('click', closeToolWorkspace);

    document.querySelectorAll('[data-quick-tool]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-quick-tool');
        openToolWorkspace(targetId);
      });
    });

    dom.toolSearchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value || '';
      renderToolsGrid();
    });

    dom.resetFiltersBtn.addEventListener('click', () => {
      state.activeCategory = 'all';
      state.searchQuery = '';
      dom.toolSearchInput.value = '';
      renderCategoryPills();
      renderToolsGrid();
    });

    dom.dropZone.addEventListener('click', () => dom.fileInput.click());
    dom.dropZone.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        dom.fileInput.click();
      }
    });
    dom.addMoreFilesBtn.addEventListener('click', () => dom.fileInput.click());
    dom.clearAllFilesBtn.addEventListener('click', clearAllFiles);

    dom.fileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files.length > 0) {
        addFilesToState(e.target.files);
        e.target.value = '';
      }
    });

    ['dragenter', 'dragover'].forEach((eventName) => {
      dom.dropZone.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dom.dropZone.classList.add('dropzone-active');
      });
    });

    ['dragleave', 'drop'].forEach((eventName) => {
      dom.dropZone.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dom.dropZone.classList.remove('dropzone-active');
      });
    });

    dom.dropZone.addEventListener('drop', (e) => {
      const dt = e.dataTransfer;
      if (dt && dt.files && dt.files.length > 0) {
        addFilesToState(dt.files);
      }
    });

    dom.processActionBtn.addEventListener('click', handleProcessAction);
  }

  renderCategoryPills();
  renderToolsGrid();
  bindEvents();
})();
