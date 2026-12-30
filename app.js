'use strict';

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
    if (tool.id !== 'unlock-pdf') {
      for (const f of state.selectedFiles.filter((x) => /\.pdf$/i.test(x.name))) {
        try { await PDFLib.PDFDocument.load(await f.arrayBuffer()); }
        catch (e) { if (/encrypt/i.test(e.message)) throw new Error(`${f.name} is password protected. Use Unlock PDF first.`); }
      }
    }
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
    if (/WinAnsi/.test(err.message)) err = new Error('This tool can only write English letters and numbers. Bangla text is not supported here.');
    resetProgress();
    showBanner(
      'error',
      `Invalid File: ${err && err.message ? err.message : 'Invalid or encrypted file structure.'}`
    );
  } finally {
    dom.processActionBtn.disabled = false;
  }
}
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
