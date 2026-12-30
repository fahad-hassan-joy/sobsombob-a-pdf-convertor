'use strict';

const val = (id) => (document.getElementById(id)?.value || '').trim();

const baseName = (f) => f.name.replace(/\.[^.]+$/, '');
