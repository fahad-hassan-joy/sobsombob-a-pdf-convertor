'use strict';

const val = (id) => (document.getElementById(id)?.value || '').trim();

const baseName = (f) => f.name.replace(/\.[^.]+$/, '');

const pdfBlob = (b) => new Blob([b], { type: 'application/pdf' });
