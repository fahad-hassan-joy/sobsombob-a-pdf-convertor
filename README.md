# 📄 Sob Sombob
🔗 **Live demo:** (https://fahad-hassan-joy.github.io/sobsombob-a-pdf-convertor/)
A collection of PDF and document tools that runs in the browser. There is no backend: files are processed on your own device. 🔒

## ✨ Features

- 🗂️ **Organize:** merge, split, organize, rotate, crop, compare, repair and compress PDF
- 📥 **Convert to PDF:** JPG, scan images, Word, Excel and HTML
- 📤 **Convert from PDF:** Word, Excel, PowerPoint, JPG and Markdown
- ✏️ **Edit:** add text, watermark, page numbers, signature and form filling
- 🛡️ **Security:** protect, unlock and redact PDF
- 🔍 **Extras:** OCR (English and Bangla) and text summarizer

## 🚀 Getting started

```bash
git clone https://github.com/USERNAME/sob-sombob.git
cd sob-sombob
```

Open `index.html` in your browser. 🌐 An internet connection is needed to load the libraries from CDN.

## 📁 Project structure

```
sob-sombob/
├── index.html
├── css/
│   └── style.css
└── js/
    ├── catalog.js      # tool list and app state
    ├── utils.js        # helper functions
    ├── ui.js           # tool grid, workspace and file list
    ├── pdf-tools.js    # core PDF tools
    ├── extra-tools.js  # Office, OCR and security tools
    └── app.js          # run button and events
```

## 🧰 Built with

HTML, CSS, JavaScript, Tailwind CSS, pdf-lib, jsPDF, PDF.js, SheetJS, PptxGenJS, Tesseract.js, docx-preview, html2canvas and JSZip.

## ⚠️ Limitations

- Watermark, signature and add-text tools support English text only.
- Unlock, protect and redact turn pages into images, so text can no longer be selected.
- The password protection is weak. Do not rely on it for sensitive files.
- Always check redacted files before sharing. Redaction does not work on scanned pages.
- The summarizer picks important sentences. It is not an AI model.
- PowerPoint to PDF, translation and PDF/A are not available yet.
