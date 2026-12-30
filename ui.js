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
