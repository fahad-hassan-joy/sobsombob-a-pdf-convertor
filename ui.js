'use strict';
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
