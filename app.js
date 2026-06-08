/**
 * PINBOARD — Mood Board Generator
 * app.js
 */

/* ============================================================
   DATA
   ============================================================ */

const COLOR_PALETTES = {
  palette1: ['#F5EDE3', '#E8C9A0', '#C4956A', '#8B5E3C', '#4A2C17', '#1A0A05'],
  palette2: ['#E8F0E9', '#B5D5BB', '#7AB58A', '#4A8C5C', '#2D6040', '#0F2D1A'],
  palette3: ['#FFF0D4', '#FFD08A', '#FF9A3C', '#E05A1A', '#8B2500', '#3D0A00'],
  palette4: ['#EDE8F0', '#C4B5D5', '#8B7AAA', '#5C4A7A', '#2D1A4A', '#0F0520'],
};

const FONT_DATA = [
  { name: 'Playfair Display', sample: 'Aa', style: "font-family:'Playfair Display',serif", meta: 'Serif · Editorial' },
  { name: 'Syne',             sample: 'Aa', style: "font-family:'Syne',sans-serif",         meta: 'Sans · Geometric'  },
  { name: 'DM Mono',          sample: 'Aa', style: "font-family:'DM Mono',monospace",        meta: 'Mono · Technical'  },
  { name: 'Cormorant',        sample: 'Aa', style: "font-family:'Cormorant',serif",           meta: 'Serif · Refined'   },
  { name: 'Bodoni Moda',      sample: 'Aa', style: "font-family:'Bodoni Moda',serif",         meta: 'Serif · Luxury'    },
];

// Default image library (fallback + initial grid)
const DEFAULT_IMAGES = [
  { url: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=400&q=80', alt: 'roses' },
  { url: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=400&q=80', alt: 'wildflowers' },
  { url: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400&q=80', alt: 'mountains' },
  { url: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=400&q=80', alt: 'fog forest' },
  { url: 'https://images.unsplash.com/photo-1494500764479-0c8f2919a3d8?w=400&q=80', alt: 'starry night' },
  { url: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=400&q=80', alt: 'autumn leaves' },
  { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80', alt: 'cosmetics' },
  { url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80', alt: 'portrait' },
  { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80', alt: 'alpine peaks' },
  { url: 'https://images.unsplash.com/photo-1491555103944-7c647fd857e6?w=400&q=80', alt: 'minimal interior' },
  { url: 'https://images.unsplash.com/photo-1460317442991-0ec209397118?w=400&q=80', alt: 'candles' },
  { url: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&q=80', alt: 'dogs running' },
];

// Keyword → curated image sets
const SEARCH_MAP = {
  minimal: [
    { url: 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=400&q=80', alt: 'minimal desk' },
    { url: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400&q=80', alt: 'minimal kitchen' },
    { url: 'https://images.unsplash.com/photo-1491555103944-7c647fd857e6?w=400&q=80', alt: 'minimal space' },
    { url: 'https://images.unsplash.com/photo-1502005097973-6a7082348e28?w=400&q=80', alt: 'white room' },
  ],
  fashion: [
    { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80', alt: 'lipstick' },
    { url: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&q=80', alt: 'fashion' },
    { url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80', alt: 'model' },
    { url: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&q=80', alt: 'shopping' },
  ],
  nature: [
    { url: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=400&q=80', alt: 'wildflowers' },
    { url: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400&q=80', alt: 'mountains' },
    { url: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=400&q=80', alt: 'autumn' },
    { url: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=400&q=80', alt: 'roses' },
  ],
  dark: [
    { url: 'https://images.unsplash.com/photo-1494500764479-0c8f2919a3d8?w=400&q=80', alt: 'stars' },
    { url: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=400&q=80', alt: 'dark forest' },
    { url: 'https://images.unsplash.com/photo-1505506874110-6a7a69069a08?w=400&q=80', alt: 'night' },
    { url: 'https://images.unsplash.com/photo-1416339442236-8ceb164046f8?w=400&q=80', alt: 'dark mood' },
  ],
  vintage: [
    { url: 'https://images.unsplash.com/photo-1460317442991-0ec209397118?w=400&q=80', alt: 'candles' },
    { url: 'https://images.unsplash.com/photo-1477233534935-f5e6fe7c1159?w=400&q=80', alt: 'vintage' },
    { url: 'https://images.unsplash.com/photo-1481487196290-c152efe083f5?w=400&q=80', alt: 'retro' },
    { url: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=400&q=80', alt: 'italy' },
  ],
  architecture: [
    { url: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400&q=80', alt: 'building' },
    { url: 'https://images.unsplash.com/photo-1460574283810-2aab119d8511?w=400&q=80', alt: 'architecture' },
    { url: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=400&q=80', alt: 'city' },
    { url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&q=80', alt: 'night architecture' },
  ],
  ocean: [
    { url: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=400&q=80', alt: 'waves' },
    { url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=80', alt: 'beach' },
    { url: 'https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=400&q=80', alt: 'sea sunset' },
    { url: 'https://images.unsplash.com/photo-1439405326854-014607f694d7?w=400&q=80', alt: 'ocean' },
  ],
};

/* ============================================================
   STATE
   ============================================================ */

let boardItems = [];
let itemIdCounter = 1;

/* ============================================================
   INIT
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initPalettes();
  initFonts();
  fetchImages(); // load default grid
  createToast();
});

/* ============================================================
   TABS
   ============================================================ */

function switchTab(tabName, btn) {
  // Update button states
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');

  // Show correct panel
  document.querySelectorAll('.sidebar-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('panel-' + tabName).classList.add('active');
}

/* ============================================================
   PALETTE INIT
   ============================================================ */

function initPalettes() {
  Object.entries(COLOR_PALETTES).forEach(([id, colors]) => {
    const container = document.getElementById(id);
    if (!container) return;
    container.innerHTML = '';
    colors.forEach(hex => {
      const swatch = document.createElement('div');
      swatch.className = 'swatch';
      swatch.style.background = hex;
      swatch.setAttribute('data-hex', hex.toUpperCase());
      swatch.title = hex.toUpperCase();
      swatch.setAttribute('aria-label', 'Add color ' + hex);
      swatch.addEventListener('click', () => addColorToBoard(hex));
      container.appendChild(swatch);
    });
  });
}

/* ============================================================
   FONT INIT
   ============================================================ */

function initFonts() {
  const list = document.getElementById('fontList');
  if (!list) return;
  list.innerHTML = '';
  FONT_DATA.forEach(font => {
    const item = document.createElement('div');
    item.className = 'font-item';
    item.setAttribute('role', 'button');
    item.setAttribute('tabindex', '0');
    item.setAttribute('aria-label', 'Add font ' + font.name);
    item.innerHTML = `
      <div class="fname" style="${font.style}">${font.sample} ${font.name}</div>
      <div class="fmeta">${font.meta}</div>
    `;
    item.addEventListener('click', () => addFontToBoard(font));
    item.addEventListener('keydown', e => { if (e.key === 'Enter') addFontToBoard(font); });
    list.appendChild(item);
  });
}

/* ============================================================
   IMAGE SEARCH
   ============================================================ */

function fetchImages() {
  const query = (document.getElementById('searchInput').value || '').toLowerCase().trim();
  const grid = document.getElementById('imageGrid');

  let images;
  if (query && SEARCH_MAP[query]) {
    images = SEARCH_MAP[query];
  } else if (query) {
    // Fuzzy: pick partial key match
    const key = Object.keys(SEARCH_MAP).find(k => k.includes(query) || query.includes(k));
    images = key ? SEARCH_MAP[key] : DEFAULT_IMAGES.slice(0, 8);
  } else {
    images = DEFAULT_IMAGES;
  }

  // Animate out
  grid.style.opacity = '0';
  grid.style.transition = 'opacity 0.15s';

  setTimeout(() => {
    grid.innerHTML = '';
    images.forEach(img => {
      const url  = typeof img === 'string' ? img : img.url;
      const alt  = typeof img === 'string' ? 'photo' : img.alt;
      const div  = document.createElement('div');
      div.className = 'img-thumb';
      div.setAttribute('role', 'button');
      div.setAttribute('tabindex', '0');
      div.setAttribute('aria-label', 'Pin image: ' + alt);
      div.innerHTML = `
        <img src="${url}" alt="${alt}" loading="lazy" />
        <div class="img-overlay" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
        </div>
      `;
      div.addEventListener('click', () => addImageToBoard(url, alt));
      div.addEventListener('keydown', e => { if (e.key === 'Enter') addImageToBoard(url, alt); });
      grid.appendChild(div);
    });

    grid.style.opacity = '1';
  }, 150);
}

/* ============================================================
   ADD ITEMS TO BOARD
   ============================================================ */

function addImageToBoard(url, alt) {
  boardItems.push({ type: 'image', url, alt, id: itemIdCounter++ });
  renderBoard();
  showToast('Image pinned!');
}

function addColorToBoard(hex) {
  boardItems.push({ type: 'color', hex, id: itemIdCounter++ });
  renderBoard();
  showToast('Color added — ' + hex.toUpperCase());
}

function addCustomColor() {
  const hex = document.getElementById('customColor').value;
  addColorToBoard(hex);
}

function addFontToBoard(font) {
  boardItems.push({ type: 'font', ...font, id: itemIdCounter++ });
  renderBoard();
  showToast('Font pinned — ' + font.name);
}

/* ============================================================
   REMOVE ITEM
   ============================================================ */

function removeItem(id) {
  boardItems = boardItems.filter(item => item.id !== id);
  renderBoard();
}

/* ============================================================
   RENDER BOARD
   ============================================================ */

function renderBoard() {
  const container  = document.getElementById('boardItems');
  const emptyState = document.getElementById('boardEmpty');
  const countEl    = document.getElementById('itemCount');

  container.innerHTML = '';
  emptyState.style.display = boardItems.length ? 'none' : 'flex';
  countEl.textContent = boardItems.length + ' item' + (boardItems.length !== 1 ? 's' : '');

  boardItems.forEach(item => {
    const card = document.createElement('div');
    card.className = 'board-item';
    card.setAttribute('data-id', item.id);

    // Remove button
    const removeBtn = `
      <button class="remove-btn" onclick="removeItem(${item.id})" aria-label="Remove item" title="Remove">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
          <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>
    `;

    if (item.type === 'image') {
      card.innerHTML = `
        ${removeBtn}
        <div class="item-image">
          <img src="${item.url}" alt="${item.alt}" loading="lazy" />
        </div>
        <div class="item-footer"><span class="tag">image</span></div>
      `;

    } else if (item.type === 'color') {
      card.innerHTML = `
        ${removeBtn}
        <div class="item-color" style="background:${item.hex}">
          <span class="hex">${item.hex.toUpperCase()}</span>
        </div>
        <div class="item-footer"><span class="tag">color</span></div>
      `;

    } else if (item.type === 'font') {
      card.innerHTML = `
        ${removeBtn}
        <div class="item-font">
          <div class="sample" style="${item.style}">${item.sample} Aa Bb 123</div>
          <div class="font-name">${item.name}</div>
        </div>
        <div class="item-footer"><span class="tag">font</span></div>
      `;
    }

    container.appendChild(card);
  });
}

/* ============================================================
   BOARD ACTIONS
   ============================================================ */

function clearBoard() {
  if (boardItems.length === 0) return;
  if (!confirm('Clear all items from the board?')) return;
  boardItems = [];
  renderBoard();
  showToast('Board cleared');
}

function exportBoard() {
  const name   = document.getElementById('boardName').value || 'My Mood Board';
  const colors = boardItems.filter(i => i.type === 'color').map(i => i.hex.toUpperCase());
  const fonts  = boardItems.filter(i => i.type === 'font').map(i => i.name);
  const images = boardItems.filter(i => i.type === 'image');

  const lines = [
    '╔══════════════════════════════╗',
    '║   PINBOARD — Mood Board      ║',
    '╚══════════════════════════════╝',
    '',
    'Board Name : ' + name,
    'Exported   : ' + new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
    '',
    '── COLORS (' + colors.length + ') ──────────────────',
    colors.length ? colors.join('  ·  ') : '(none)',
    '',
    '── FONTS (' + fonts.length + ') ───────────────────',
    fonts.length ? fonts.join('\n') : '(none)',
    '',
    '── IMAGES (' + images.length + ') ──────────────────',
    ...images.map((img, i) => `[${i + 1}] ${img.alt} — ${img.url}`),
    images.length ? '' : '(none)',
    '',
    '────────────────────────────────',
    'Created with Pinboard',
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
  const a    = document.createElement('a');
  a.href     = URL.createObjectURL(blob);
  a.download = name.replace(/\s+/g, '-').toLowerCase() + '-moodboard.txt';
  a.click();
  URL.revokeObjectURL(a.href);
  showToast('Board exported!');
}

/* ============================================================
   TOAST NOTIFICATION
   ============================================================ */

let toastTimeout = null;

function createToast() {
  if (document.getElementById('toast')) return;
  const toast = document.createElement('div');
  toast.id = 'toast';
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  document.body.appendChild(toast);
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2200);
}

/* ============================================================
   KEYBOARD SHORTCUT — Escape closes nothing but prevents zoom
   ============================================================ */

document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target === document.getElementById('searchInput')) {
    fetchImages();
  }
});
