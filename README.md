# 📄 Sob Sombob — All-in-One PDF & File Utility

> **Simple solution to all tasks — No file size limit enforced**  
> Client-side PDF & document studio split into clean modular files (`index.html`, `style.css`, and `app.js`).

---

## ✨ Highlights

* ♾️ **Unlimited File Size:** Add large or small files via drag-and-drop or file picker without size rejections (with a memory warning above 250 MB).
* 🧩 **31 Tools Catalog:** Filterable by `All`, `Organize`, `Optimize`, `Convert`, `Edit`, and `Security`, plus instant search.
* ⚙️ **Live Client-Side PDF Engine:** Uses `pdf-lib`, `jsPDF`, `pdf.js`, `JSZip`, `docx-preview`, `html2canvas`, and `mammoth` directly in the browser.
* 🗂️ **Reorderable Queue:** Move files up/down (`↑` / `↓`), add more, remove individual files, or clear the batch.
* 🎨 **Silver, Cobalt & Gold UI:** Built with Tailwind CSS and custom animations.

---

## 🛠️ Tools Included

### Live Client-Side Tools
* 📎 **Merge PDF** — Combine 2+ PDFs in custom order
* ✂️ **Split PDF** — Extract 1-based page ranges or single pages
* 🗜️ **Compress PDF** & 🔧 **Repair PDF** — Rebuild/optimize PDF object streams
* 🔄 **Rotate PDF** — Rotate pages by `90°`, `180°`, or `270°`
* 💧 **Watermark** — Stamp diagonal text watermarks with adjustable opacity
* 🔢 **Page numbers** — Add sequential labels (`bottom-center`, `bottom-right`, `top-right`)
* 🖼️ **JPG to PDF** & 📷 **Scan to PDF** — Embed images matching dimensions or fit to A4
* 📄 **PDF to JPG** — Render pages to JPG or download a `.zip` bundle
* 📝 **PDF to Word** & 🗒️ **PDF to Markdown** — Extract selectable PDF text to `.doc` or `.md`
* 📘 **Word to PDF** — Convert `.docx` (layout preserved) or `.txt`/`.rtf` (including Bangla support)
* 🗃️ **Organize PDF** — Reorder, reverse, duplicate, or filter pages
* 🔍 **Compare PDF** — Compare 2 PDFs and export a text diff report
* ✍️ **Sign PDF** — Stamp signature text on first, last, or all pages
* 📐 **Crop PDF** — Trim margins in millimeters

### Catalog / Disabled Placeholders
`PDF to PowerPoint`, `PDF to Excel`, `PowerPoint to PDF`, `Excel to PDF`, `Edit PDF`, `HTML to PDF`, `Unlock PDF`, `Protect PDF`, `PDF to PDF/A`, `OCR PDF`, `Redact PDF`, `PDF Forms`, `AI Summarizer`, and `Translate PDF` appear in the grid and are disabled in the workspace until implemented.

---

## 📁 Project Structure

```text
.
├── index.html   # Layout, CDN libraries, Tailwind config, header/grid/workspace views
├── style.css    # Silver/cobalt/gold theme, animations, dropzone pulse, scrollbar
└── app.js       # 31-tool catalog, file queue, PDF/DOCX processing, download manager
