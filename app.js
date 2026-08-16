// Texas Mentor Workshop 2026 - Main Application Logic

let currentSlideIndex = 0;
const slides = WORKSHOP_DATA.slides;

// DOM Elements
const elements = {
  // Tabs & Views
  tabSlideView: document.getElementById('tabSlideView'),
  tabGuideView: document.getElementById('tabGuideView'),
  tabToolsView: document.getElementById('tabToolsView'),
  tabResourcesView: document.getElementById('tabResourcesView'),
  viewSlide: document.getElementById('viewSlide'),
  viewGuide: document.getElementById('viewGuide'),
  viewTools: document.getElementById('viewTools'),
  viewResources: document.getElementById('viewResources'),
  
  // Slide view
  slideStageCard: document.getElementById('slideStageCard'),
  slideHeader: document.getElementById('slideHeader'),
  slideCategory: document.getElementById('slideCategory'),
  slideTitle: document.getElementById('slideTitle'),
  slideCounter: document.getElementById('slideCounter'),
  slideContentBody: document.getElementById('slideContentBody'),
  slideProgressBar: document.getElementById('slideProgressBar'),
  slideNotesBody: document.getElementById('slideNotesBody'),
  prevSlideBtn: document.getElementById('prevSlideBtn'),
  nextSlideBtn: document.getElementById('nextSlideBtn'),
  slideSelectDropdown: document.getElementById('slideSelectDropdown'),
  fullscreenToggleBtn: document.getElementById('fullscreenToggleBtn'),
  
  // Grid modal
  gridModalOpenBtn: document.getElementById('gridModalOpenBtn'),
  gridModal: document.getElementById('gridModal'),
  gridModalCloseBtn: document.getElementById('gridModalCloseBtn'),
  slideGridContainer: document.getElementById('slideGridContainer'),
  
  // Guide view
  guideChaptersList: document.getElementById('guideChaptersList'),
  guideSidebarNav: document.getElementById('guideSidebarNav'),
  guideSearchInput: document.getElementById('guideSearchInput'),
  
  // Resources view
  resourceCategoryGrid: document.getElementById('resourceCategoryGrid'),
  
  // Theme toggle
  themeToggleBtn: document.getElementById('themeToggleBtn'),
  themeIcon: document.getElementById('themeIcon'),
  brandHomeBtn: document.getElementById('brandHomeBtn')
};

// Initialize Application
function initApp() {
  initTheme();
  setupNavigationTabs();
  populateSlideDropdown();
  renderSlide(currentSlideIndex);
  renderGuideMode();
  renderResourcesMode();
  populateGridModal();
  setupEventListeners();
}

// Theme handling (dark/light)
function initTheme() {
  const savedTheme = localStorage.getItem('tx_workshop_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('tx_workshop_theme', newTheme);
  updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
  if (elements.themeIcon) {
    elements.themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
  }
}

// Navigation Tabs Switcher
function setupNavigationTabs() {
  const tabs = [
    { btn: elements.tabSlideView, view: elements.viewSlide },
    { btn: elements.tabGuideView, view: elements.viewGuide },
    { btn: elements.tabToolsView, view: elements.viewTools },
    { btn: elements.tabResourcesView, view: elements.viewResources }
  ];

  tabs.forEach(tab => {
    tab.btn.addEventListener('click', () => {
      tabs.forEach(t => {
        t.btn.classList.remove('active');
        t.view.style.display = 'none';
      });
      tab.btn.classList.add('active');
      tab.view.style.display = 'block';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  elements.brandHomeBtn.addEventListener('click', (e) => {
    e.preventDefault();
    elements.tabSlideView.click();
    goToSlide(0);
  });
}

// Populate Slide Jump Dropdown
function populateSlideDropdown() {
  elements.slideSelectDropdown.innerHTML = '';
  slides.forEach((slide, index) => {
    const opt = document.createElement('option');
    opt.value = index;
    opt.textContent = `${index + 1}. [${slide.category}] ${slide.title}`;
    elements.slideSelectDropdown.appendChild(opt);
  });
}

// Helper to render bullet lists recursively
function renderBulletList(items) {
  if (!items || !items.length) return '';
  let html = '<ul class="slide-bullet-list">';
  
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (typeof item === 'string') {
      // Check if next item is an array (sub-bullets)
      if (i + 1 < items.length && Array.isArray(items[i + 1])) {
        html += `<li>${item}${renderSubList(items[i + 1])}</li>`;
        i++; // skip next item
      } else {
        html += `<li>${item}</li>`;
      }
    }
  }
  
  html += '</ul>';
  return html;
}

function renderSubList(items) {
  let html = '<ul class="slide-sub-list">';
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (typeof item === 'string') {
      if (i + 1 < items.length && Array.isArray(items[i + 1])) {
        html += `<li>${item}${renderSubSubList(items[i + 1])}</li>`;
        i++;
      } else {
        html += `<li>${item}</li>`;
      }
    }
  }
  html += '</ul>';
  return html;
}

function renderSubSubList(items) {
  let html = '<ul class="slide-sub-sub-list">';
  items.forEach(item => {
    html += `<li>${item}</li>`;
  });
  html += '</ul>';
  return html;
}

// Render Current Slide
function renderSlide(index) {
  if (index < 0 || index >= slides.length) return;
  currentSlideIndex = index;
  const slide = slides[index];

  // Update counter & progress bar
  elements.slideCounter.textContent = `${index + 1} / ${slides.length}`;
  elements.slideSelectDropdown.value = index;
  const progressPercent = ((index + 1) / slides.length) * 100;
  elements.slideProgressBar.style.width = `${progressPercent}%`;

  // Update button states
  elements.prevSlideBtn.disabled = index === 0;
  elements.nextSlideBtn.disabled = index === slides.length - 1;

  // Reset classes on slideStageCard
  elements.slideStageCard.className = 'slide-stage-card';

  // Render by slide type
  if (slide.type === 'title') {
    elements.slideStageCard.classList.add('is-title-slide');
    elements.slideHeader.style.display = 'none';
    elements.slideContentBody.innerHTML = `
      <div class="title-slide-content">
        <h1 class="title-main">${slide.title}</h1>
        <div class="title-year">2026 EDITION</div>
        <p style="font-size: 1.25rem; color: var(--text-muted); font-weight: 500;">
          ${slide.presenters}
        </p>
        <div class="title-teams-grid">
          <div class="team-card" style="border-top: 3px solid var(--pear-green);">
            <h4 style="color: var(--pear-green)">Pearadox</h4>
            <div class="team-num">Team 5414</div>
            <p style="font-size: 0.8rem; color: var(--text-muted);">Pearland, TX</p>
          </div>
          <div class="team-card" style="border-top: 3px solid var(--spectrum-cyan);">
            <h4 style="color: var(--spectrum-cyan)">Spectrum</h4>
            <div class="team-num">Team 3847</div>
            <p style="font-size: 0.8rem; color: var(--text-muted);">Houston, TX</p>
          </div>
          <div class="team-card" style="border-top: 3px solid var(--torque-orange);">
            <h4 style="color: var(--torque-orange)">Texas Torque & Turbo</h4>
            <div class="team-num">Teams 1477 & 7492</div>
            <p style="font-size: 0.8rem; color: var(--text-muted);">The Woodlands, TX</p>
          </div>
        </div>
      </div>
    `;
  } else if (slide.type === 'section') {
    elements.slideStageCard.classList.add('is-section-slide');
    elements.slideHeader.style.display = 'none';
    elements.slideContentBody.innerHTML = `
      <div class="section-slide-content">
        <div class="section-number">Section ${slide.sectionNumber}</div>
        <h2 class="section-title">${slide.title}</h2>
      </div>
    `;
  } else {
    elements.slideHeader.style.display = 'flex';
    elements.slideCategory.textContent = slide.category;
    elements.slideTitle.textContent = slide.title;

    let bodyHtml = '';
    if (slide.subtitle) {
      bodyHtml += `<p style="font-size: 0.95rem; color: var(--text-muted); font-style: italic; margin-bottom: 0.75rem;">${slide.subtitle}</p>`;
    }
    bodyHtml += renderBulletList(slide.bullets);
    elements.slideContentBody.innerHTML = bodyHtml;
  }

  // Speaker notes
  elements.slideNotesBody.textContent = slide.notes || "No additional speaker notes for this slide.";
}

function nextSlide() {
  if (currentSlideIndex < slides.length - 1) {
    renderSlide(currentSlideIndex + 1);
  }
}

function prevSlide() {
  if (currentSlideIndex > 0) {
    renderSlide(currentSlideIndex - 1);
  }
}

function goToSlide(index) {
  renderSlide(index);
}

// Render Comprehensive Handbook Mode
function renderGuideMode() {
  let chaptersHtml = '';
  let navHtml = '';

  let currentCategory = '';
  let chapterIndex = 1;

  slides.forEach((slide, idx) => {
    if (slide.type === 'title') return;

    if (slide.category !== currentCategory) {
      currentCategory = slide.category;
      navHtml += `
        <li class="sidebar-nav-item">
          <a href="#section-${idx}">${currentCategory}</a>
        </li>
      `;
    }

    chaptersHtml += `
      <article class="guide-chapter-card" id="section-${idx}">
        <div class="guide-chapter-header">
          <h3 class="guide-chapter-title">
            <span class="chapter-badge">${slide.category}</span>
            ${slide.title}
          </h3>
          ${slide.subtitle ? `<p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 0.35rem;">${slide.subtitle}</p>` : ''}
        </div>
        <div class="guide-chapter-body">
          ${slide.bullets ? renderBulletList(slide.bullets) : ''}
        </div>
        ${slide.notes ? `
          <div class="callout-box">
            <div class="callout-box-title">💡 Mentor Deep Dive:</div>
            <div>${slide.notes}</div>
          </div>
        ` : ''}
      </article>
    `;
  });

  elements.guideChaptersList.innerHTML = chaptersHtml;
  elements.guideSidebarNav.innerHTML = navHtml;

  // Setup Guide Search
  elements.guideSearchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    const cards = elements.guideChaptersList.querySelectorAll('.guide-chapter-card');
    
    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      if (text.includes(query)) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  });
}

// Render Resources Directory Mode
function renderResourcesMode() {
  let html = '';
  WORKSHOP_DATA.resources.forEach(group => {
    html += `
      <div class="resource-group-card">
        <div class="resource-group-header">
          <span>📁</span> ${group.category}
        </div>
        <ul class="resource-link-list">
    `;

    group.items.forEach(item => {
      html += `
        <li class="resource-link-item">
          <div class="resource-link-title">
            <a href="${item.url}" target="_blank" rel="noopener noreferrer">${item.name} ↗</a>
          </div>
          <div class="resource-link-desc">${item.desc}</div>
        </li>
      `;
    });

    html += `
        </ul>
      </div>
    `;
  });

  elements.resourceCategoryGrid.innerHTML = html;
}

// Populate Grid Overview Modal
function populateGridModal() {
  let gridHtml = '';
  slides.forEach((slide, index) => {
    gridHtml += `
      <div class="slide-thumb-card" data-slide-index="${index}">
        <span class="thumb-num">#${index + 1} • ${slide.category}</span>
        <span class="thumb-title">${slide.title}</span>
      </div>
    `;
  });

  elements.slideGridContainer.innerHTML = gridHtml;

  elements.slideGridContainer.querySelectorAll('.slide-thumb-card').forEach(card => {
    card.addEventListener('click', () => {
      const targetIndex = parseInt(card.getAttribute('data-slide-index'), 10);
      goToSlide(targetIndex);
      elements.gridModal.classList.remove('open');
      elements.tabSlideView.click();
    });
  });
}

// Toggle Fullscreen
function toggleFullscreen() {
  if (!document.fullscreenElement) {
    elements.slideStageCard.requestFullscreen().catch(err => {
      console.warn(`Fullscreen error: ${err.message}`);
    });
  } else {
    document.exitFullscreen();
  }
}

// Event Listeners
function setupEventListeners() {
  elements.prevSlideBtn.addEventListener('click', prevSlide);
  elements.nextSlideBtn.addEventListener('click', nextSlide);

  elements.slideSelectDropdown.addEventListener('change', (e) => {
    goToSlide(parseInt(e.target.value, 10));
  });

  elements.fullscreenToggleBtn.addEventListener('click', toggleFullscreen);

  elements.gridModalOpenBtn.addEventListener('click', () => {
    elements.gridModal.classList.add('open');
  });

  elements.gridModalCloseBtn.addEventListener('click', () => {
    elements.gridModal.classList.remove('open');
  });

  elements.gridModal.addEventListener('click', (e) => {
    if (e.target === elements.gridModal) {
      elements.gridModal.classList.remove('open');
    }
  });

  elements.themeToggleBtn.addEventListener('click', toggleTheme);

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    // Only handle if not typing in an input
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;

    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      e.preventDefault();
      nextSlide();
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      prevSlide();
    } else if (e.key === 'f' || e.key === 'F') {
      toggleFullscreen();
    } else if (e.key === 'g' || e.key === 'G') {
      elements.gridModal.classList.toggle('open');
    } else if (e.key === 'Escape') {
      elements.gridModal.classList.remove('open');
    }
  });
}

// Start application
document.addEventListener('DOMContentLoaded', initApp);
