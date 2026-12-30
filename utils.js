'use strict';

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
