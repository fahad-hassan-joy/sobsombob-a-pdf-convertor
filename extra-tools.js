'use strict';

const val = (id) => (document.getElementById(id)?.value || '').trim();

const baseName = (f) => f.name.replace(/\.[^.]+$/, '');

const pdfBlob = (b) => new Blob([b], { type: 'application/pdf' });

const textResult = (text, name) => ({ blob: new Blob([text], { type: 'text/plain;charset=utf-8' }), filename: name, meta: 'Text file ready' });
